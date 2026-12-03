import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const CloudresourcemanagerGoogleCloudResourcemanagerV2alpha1FolderOperationSchema =
  Type.Object(
    {
      destinationParent: Type.Optional(
        Type.String({
          description:
            'The resource name of the folder or organization we are either creating the folder under or moving the folder to.',
        }),
      ),
      displayName: Type.Optional(Type.String({ description: 'The display name of the folder.' })),
      operationType: Type.Optional(
        Type.Union(
          [
            Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
            Type.Literal('CREATE'),
            Type.Literal('MOVE'),
          ],
          { description: 'The type of this operation.' },
        ),
      ),
      sourceParent: Type.Optional(
        Type.String({
          description:
            "The resource name of the folder's parent. Only applicable when the operation_type is MOVE.",
        }),
      ),
    },
    {
      ref: 'CloudresourcemanagerGoogleCloudResourcemanagerV2alpha1FolderOperation',
      description: 'Metadata describing a long running folder operation',
    },
  )

export type CloudresourcemanagerGoogleCloudResourcemanagerV2alpha1FolderOperation = Static<
  typeof CloudresourcemanagerGoogleCloudResourcemanagerV2alpha1FolderOperationSchema
>

export const CloudresourcemanagerGoogleCloudResourcemanagerV2beta1FolderOperationSchema =
  Type.Object(
    {
      destinationParent: Type.Optional(
        Type.String({
          description:
            'The resource name of the folder or organization we are either creating the folder under or moving the folder to.',
        }),
      ),
      displayName: Type.Optional(Type.String({ description: 'The display name of the folder.' })),
      operationType: Type.Optional(
        Type.Union(
          [
            Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
            Type.Literal('CREATE'),
            Type.Literal('MOVE'),
          ],
          { description: 'The type of this operation.' },
        ),
      ),
      sourceParent: Type.Optional(
        Type.String({
          description:
            "The resource name of the folder's parent. Only applicable when the operation_type is MOVE.",
        }),
      ),
    },
    {
      ref: 'CloudresourcemanagerGoogleCloudResourcemanagerV2beta1FolderOperation',
      description: 'Metadata describing a long running folder operation',
    },
  )

export type CloudresourcemanagerGoogleCloudResourcemanagerV2beta1FolderOperation = Static<
  typeof CloudresourcemanagerGoogleCloudResourcemanagerV2beta1FolderOperationSchema
>

export const CreateFolderMetadataSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the folder.' })),
    parent: Type.Optional(
      Type.String({
        description:
          'The resource name of the folder or organization we are creating the folder under.',
      }),
    ),
  },
  {
    ref: 'CreateFolderMetadata',
    description: 'Metadata pertaining to the Folder creation process.',
  },
)

export type CreateFolderMetadata = Static<typeof CreateFolderMetadataSchema>

export const CreateProjectMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Creation time of the project creation workflow.' }),
    ),
    gettable: Type.Optional(
      Type.Boolean({
        description:
          'True if the project can be retrieved using `GetProject`. No other operations on the project are guaranteed to work until the project creation is complete.',
      }),
    ),
    ready: Type.Optional(
      Type.Boolean({ description: 'True if the project creation process is complete.' }),
    ),
  },
  {
    ref: 'CreateProjectMetadata',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by CreateProject. It provides insight for when significant phases of Project creation have completed.',
  },
)

export type CreateProjectMetadata = Static<typeof CreateProjectMetadataSchema>

export const CreateTagBindingMetadataSchema = Type.Object(
  {},
  {
    ref: 'CreateTagBindingMetadata',
    description: 'Runtime operation information for creating a TagValue.',
  },
)

export type CreateTagBindingMetadata = Static<typeof CreateTagBindingMetadataSchema>

export const CreateTagKeyMetadataSchema = Type.Object(
  {},
  {
    ref: 'CreateTagKeyMetadata',
    description: 'Runtime operation information for creating a TagKey.',
  },
)

export type CreateTagKeyMetadata = Static<typeof CreateTagKeyMetadataSchema>

export const CreateTagValueMetadataSchema = Type.Object(
  {},
  {
    ref: 'CreateTagValueMetadata',
    description: 'Runtime operation information for creating a TagValue.',
  },
)

export type CreateTagValueMetadata = Static<typeof CreateTagValueMetadataSchema>

export const DeleteFolderMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteFolderMetadata',
    description:
      'A status object which is used as the `metadata` field for the `Operation` returned by `DeleteFolder`.',
  },
)

export type DeleteFolderMetadata = Static<typeof DeleteFolderMetadataSchema>

export const DeleteOrganizationMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteOrganizationMetadata',
    description:
      'A status object which is used as the `metadata` field for the operation returned by DeleteOrganization.',
  },
)

export type DeleteOrganizationMetadata = Static<typeof DeleteOrganizationMetadataSchema>

export const DeleteProjectMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteProjectMetadata',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by `DeleteProject`.',
  },
)

export type DeleteProjectMetadata = Static<typeof DeleteProjectMetadataSchema>

export const DeleteTagBindingMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteTagBindingMetadata',
    description: 'Runtime operation information for deleting a TagBinding.',
  },
)

export type DeleteTagBindingMetadata = Static<typeof DeleteTagBindingMetadataSchema>

export const DeleteTagKeyMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteTagKeyMetadata',
    description: 'Runtime operation information for deleting a TagKey.',
  },
)

export type DeleteTagKeyMetadata = Static<typeof DeleteTagKeyMetadataSchema>

export const DeleteTagValueMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteTagValueMetadata',
    description: 'Runtime operation information for deleting a TagValue.',
  },
)

export type DeleteTagValueMetadata = Static<typeof DeleteTagValueMetadataSchema>

export const EffectiveTagSchema = Type.Object(
  {
    inherited: Type.Optional(
      Type.Boolean({
        description:
          "Indicates the inheritance status of a tag value attached to the given resource. If the tag value is inherited from one of the resource's ancestors, inherited will be true. If false, then the tag value is directly attached to the resource, inherited will be false.",
      }),
    ),
    namespacedTagKey: Type.Optional(
      Type.String({
        description:
          'The namespaced name of the TagKey. Can be in the form `{organization_id}/{tag_key_short_name}` or `{project_id}/{tag_key_short_name}` or `{project_number}/{tag_key_short_name}`.',
      }),
    ),
    namespacedTagValue: Type.Optional(
      Type.String({
        description:
          'The namespaced name of the TagValue. Can be in the form `{organization_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_number}/{tag_key_short_name}/{tag_value_short_name}`.',
      }),
    ),
    tagKey: Type.Optional(
      Type.String({
        description: 'The name of the TagKey, in the format `tagKeys/{id}`, such as `tagKeys/123`.',
      }),
    ),
    tagKeyParentName: Type.Optional(
      Type.String({
        description:
          'The parent name of the tag key. Must be in the format `organizations/{organization_id}` or `projects/{project_number}`',
      }),
    ),
    tagValue: Type.Optional(
      Type.String({ description: 'Resource name for TagValue in the format `tagValues/456`.' }),
    ),
  },
  {
    ref: 'EffectiveTag',
    description:
      'An EffectiveTag represents a tag that applies to a resource during policy evaluation. Tags can be either directly bound to a resource or inherited from its ancestor. EffectiveTag contains the name and namespaced_name of the tag value and tag key, with additional fields of `inherited` to indicate the inheritance status of the effective tag.',
  },
)

export type EffectiveTag = Static<typeof EffectiveTagSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FolderSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the folder was created.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the folder was requested to be deleted.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          "The folder's display name. A folder's display name must be unique amongst its siblings. For example, no two folders with the same parent can share the same display name. The display name must start and end with a letter or digit, may contain letters, digits, spaces, hyphens and underscores and can be no longer than 30 characters. This is captured by the regular expression: `[\\p{L}\\p{N}]([\\p{L}\\p{N}_- ]{0,28}[\\p{L}\\p{N}])?`.",
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A checksum computed by the server based on the current value of the folder resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the folder. Its format is `folders/{folder_id}`, for example: "folders/1234".',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          "Required. The folder's parent's resource name. Updates to the folder's parent must be performed using MoveFolder.",
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETE_REQUESTED'),
        ],
        {
          description:
            'Output only. The lifecycle state of the folder. Updates to the state must be performed using DeleteFolder and UndeleteFolder.',
          readOnly: true,
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the folder was last modified.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Folder',
    description:
      "A folder in an organization's resource hierarchy, used to organize that organization's resources.",
  },
)

export type Folder = Static<typeof FolderSchema>

export const FolderOperationSchema = Type.Object(
  {
    destinationParent: Type.Optional(
      Type.String({
        description:
          'The resource name of the folder or organization we are either creating the folder under or moving the folder to.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the folder.' })),
    operationType: Type.Optional(
      Type.Union(
        [Type.Literal('OPERATION_TYPE_UNSPECIFIED'), Type.Literal('CREATE'), Type.Literal('MOVE')],
        { description: 'The type of this operation.' },
      ),
    ),
    sourceParent: Type.Optional(
      Type.String({
        description:
          "The resource name of the folder's parent. Only applicable when the operation_type is MOVE.",
      }),
    ),
  },
  { ref: 'FolderOperation', description: 'Metadata describing a long running folder operation' },
)

export type FolderOperation = Static<typeof FolderOperationSchema>

export const FolderOperationErrorSchema = Type.Object(
  {
    errorMessageId: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('ACTIVE_FOLDER_HEIGHT_VIOLATION'),
          Type.Literal('MAX_CHILD_FOLDERS_VIOLATION'),
          Type.Literal('FOLDER_NAME_UNIQUENESS_VIOLATION'),
          Type.Literal('RESOURCE_DELETED_VIOLATION'),
          Type.Literal('PARENT_DELETED_VIOLATION'),
          Type.Literal('CYCLE_INTRODUCED_VIOLATION'),
          Type.Literal('FOLDER_BEING_MOVED_VIOLATION'),
          Type.Literal('FOLDER_TO_DELETE_NON_EMPTY_VIOLATION'),
          Type.Literal('DELETED_FOLDER_HEIGHT_VIOLATION'),
        ],
        { description: 'The type of operation error experienced.' },
      ),
    ),
  },
  { ref: 'FolderOperationError', description: 'A classification of the Folder Operation error.' },
)

export type FolderOperationError = Static<typeof FolderOperationErrorSchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for `GetIamPolicy` method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const LienSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of this Lien.' })),
    name: Type.Optional(
      Type.String({
        description:
          'A system-generated unique identifier for this Lien. Example: `liens/1234abcd`',
      }),
    ),
    origin: Type.Optional(
      Type.String({
        description:
          "A stable, user-visible/meaningful string identifying the origin of the Lien, intended to be inspected programmatically. Maximum length of 200 characters. Example: 'compute.googleapis.com'",
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'A reference to the resource this Lien is attached to. The server will validate the parent against those for which Liens are supported. Example: `projects/1234`',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "Concise user-visible strings indicating why an action cannot be performed on a resource. Maximum length of 200 characters. Example: 'Holds production API key'",
      }),
    ),
    restrictions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The types of operations which should be blocked as a result of this Lien. Each value should correspond to an IAM permission. The server will validate the permissions against those for which Liens are supported. An empty list is meaningless and will be rejected. Example: ['resourcemanager.projects.delete']",
      }),
    ),
  },
  {
    ref: 'Lien',
    description:
      'A Lien represents an encumbrance on the actions that can be performed on a resource.',
  },
)

export type Lien = Static<typeof LienSchema>

export const ListEffectiveTagsResponseSchema = Type.Object(
  {
    effectiveTags: Type.Optional(
      Type.Array(EffectiveTagSchema, {
        description: 'A possibly paginated list of effective tags for the specified resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
      }),
    ),
  },
  { ref: 'ListEffectiveTagsResponse', description: 'The response of ListEffectiveTags.' },
)

export type ListEffectiveTagsResponse = Static<typeof ListEffectiveTagsResponseSchema>

export const ListFoldersResponseSchema = Type.Object(
  {
    folders: Type.Optional(
      Type.Array(FolderSchema, {
        description:
          'A possibly paginated list of folders that are direct descendants of the specified parent resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to `ListFolders` that indicates from where listing should continue.',
      }),
    ),
  },
  { ref: 'ListFoldersResponse', description: 'The ListFolders response message.' },
)

export type ListFoldersResponse = Static<typeof ListFoldersResponseSchema>

export const ListLiensResponseSchema = Type.Object(
  {
    liens: Type.Optional(Type.Array(LienSchema, { description: 'A list of Liens.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListLiensResponse', description: 'The response message for Liens.ListLiens.' },
)

export type ListLiensResponse = Static<typeof ListLiensResponseSchema>

export const ProjectSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation time.', readOnly: true }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this resource was requested for deletion.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Optional. A user-assigned display name of the project. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My Project`',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A checksum computed by the server based on the current value of the Project resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels associated with this project. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: \\[a-z\\](\\[-a-z0-9\\]*\\[a-z0-9\\])?. Label values must be between 0 and 63 characters long and must conform to the regular expression (\\[a-z\\](\\[-a-z0-9\\]*\\[a-z0-9\\])?)?. No more than 64 labels can be associated with a given resource. Clients should store labels in a representation such as JSON that does not depend on specific characters being disallowed. Example: `"myBusinessDimension" : "businessValue"`',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The unique resource name of the project. It is an int64 generated number prefixed by "projects/". Example: `projects/415104041262`',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Optional. A reference to a parent Resource. eg., `organizations/123` or `folders/876`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Immutable. The unique, user-assigned id of the project. It must be 6 to 30 lowercase ASCII letters, digits, or hyphens. It must start with a letter. Trailing hyphens are prohibited. Example: `tokyo-rain-123`',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETE_REQUESTED'),
        ],
        { description: 'Output only. The project lifecycle state.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time this resource was modified.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Project',
    description:
      'A project is a high-level Google Cloud entity. It is a container for ACLs, APIs, App Engine Apps, VMs, and other Google Cloud Platform resources.',
  },
)

export type Project = Static<typeof ProjectSchema>

export const ListProjectsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectSchema, {
        description: 'The list of Projects under the parent. This list can be paginated.',
      }),
    ),
  },
  {
    ref: 'ListProjectsResponse',
    description:
      'A page of the response received from the ListProjects method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page. NOTE: A response may contain fewer elements than the request `page_size` and still have a `next_page_token`.',
  },
)

export type ListProjectsResponse = Static<typeof ListProjectsResponseSchema>

export const TagBindingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the TagBinding. This is a String of the form: `tagBindings/{full-resource-name}/{tag-value-name}` (e.g. `tagBindings/%2F%2Fcloudresourcemanager.googleapis.com%2Fprojects%2F123/tagValues/456`).',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'The full resource name of the resource the TagValue is bound to. E.g. `//cloudresourcemanager.googleapis.com/projects/123`',
      }),
    ),
    tagValue: Type.Optional(
      Type.String({
        description: 'The TagValue of the TagBinding. Must be of the form `tagValues/456`.',
      }),
    ),
    tagValueNamespacedName: Type.Optional(
      Type.String({
        description:
          'The namespaced name for the TagValue of the TagBinding. Must be in the format `{parent_id}/{tag_key_short_name}/{short_name}`. For methods that support TagValue namespaced name, only one of tag_value_namespaced_name or tag_value may be filled. Requests with both fields will be rejected.',
      }),
    ),
  },
  {
    ref: 'TagBinding',
    description:
      'A TagBinding represents a connection between a TagValue and a cloud resource Once a TagBinding is created, the TagValue is applied to all the descendants of the Google Cloud resource.',
  },
)

export type TagBinding = Static<typeof TagBindingSchema>

export const ListTagBindingsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
      }),
    ),
    tagBindings: Type.Optional(
      Type.Array(TagBindingSchema, {
        description: 'A possibly paginated list of TagBindings for the specified resource.',
      }),
    ),
  },
  { ref: 'ListTagBindingsResponse', description: 'The ListTagBindings response.' },
)

export type ListTagBindingsResponse = Static<typeof ListTagBindingsResponseSchema>

export const TagHoldSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time this TagHold was created.',
        readOnly: true,
      }),
    ),
    helpLink: Type.Optional(
      Type.String({
        description:
          'Optional. A URL where an end user can learn more about removing this hold. E.g. `https://cloud.google.com/resource-manager/docs/tags/tags-creating-and-managing`',
      }),
    ),
    holder: Type.Optional(
      Type.String({
        description:
          'Required. The name of the resource where the TagValue is being used. Must be less than 200 characters. E.g. `//compute.googleapis.com/compute/projects/myproject/regions/us-east-1/instanceGroupManagers/instance-group`',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of a TagHold. This is a String of the form: `tagValues/{tag-value-id}/tagHolds/{tag-hold-id}` (e.g. `tagValues/123/tagHolds/456`). This resource name is generated by the server.',
        readOnly: true,
      }),
    ),
    origin: Type.Optional(
      Type.String({
        description:
          'Optional. An optional string representing the origin of this request. This field should include human-understandable information to distinguish origins from each other. Must be less than 200 characters. E.g. `migs-35678234`',
      }),
    ),
  },
  {
    ref: 'TagHold',
    description:
      'A TagHold represents the use of a TagValue that is not captured by TagBindings. If a TagValue has any TagHolds, deletion will be blocked. This resource is intended to be created in the same cloud location as the `holder`.',
  },
)

export type TagHold = Static<typeof TagHoldSchema>

export const ListTagHoldsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
      }),
    ),
    tagHolds: Type.Optional(
      Type.Array(TagHoldSchema, { description: 'A possibly paginated list of TagHolds.' }),
    ),
  },
  { ref: 'ListTagHoldsResponse', description: 'The ListTagHolds response.' },
)

export type ListTagHoldsResponse = Static<typeof ListTagHoldsResponseSchema>

export const TagKeySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation time.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-assigned description of the TagKey. Must not exceed 256 characters. Read-write.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. Entity tag which users can pass to prevent race conditions. This field is always set in server responses. See UpdateTagKeyRequest for details.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name for a TagKey. Must be in the format `tagKeys/{tag_key_id}`, where `tag_key_id` is the generated numeric id for the TagKey.',
      }),
    ),
    namespacedName: Type.Optional(
      Type.String({
        description: 'Output only. Immutable. Namespaced name of the TagKey.',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          "Immutable. The resource name of the TagKey's parent. A TagKey can be parented by an Organization or a Project. For a TagKey parented by an Organization, its parent must be in the form `organizations/{org_id}`. For a TagKey parented by a Project, its parent can be in the form `projects/{project_id}` or `projects/{project_number}`.",
      }),
    ),
    purpose: Type.Optional(
      Type.Union(
        [
          Type.Literal('PURPOSE_UNSPECIFIED'),
          Type.Literal('GCE_FIREWALL'),
          Type.Literal('DATA_GOVERNANCE'),
        ],
        {
          description:
            'Optional. A purpose denotes that this Tag is intended for use in policies of a specific policy engine, and will involve that policy engine in management operations involving this Tag. A purpose does not grant a policy engine exclusive rights to the Tag, and it may be referenced by other policy engines. A purpose cannot be changed once set.',
        },
      ),
    ),
    purposeData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Purpose data corresponds to the policy system that the tag is intended for. See documentation for `Purpose` for formatting of this field. Purpose data cannot be changed once set.',
      }),
    ),
    shortName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The user friendly name for a TagKey. The short name should be unique for TagKeys within the same tag namespace. The short name must be 1-63 characters, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update time.', readOnly: true }),
    ),
  },
  { ref: 'TagKey', description: 'A TagKey, used to group a set of TagValues.' },
)

export type TagKey = Static<typeof TagKeySchema>

export const ListTagKeysResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to `ListTagKeys` that indicates from where listing should continue.',
      }),
    ),
    tagKeys: Type.Optional(
      Type.Array(TagKeySchema, {
        description: 'List of TagKeys that live under the specified parent in the request.',
      }),
    ),
  },
  { ref: 'ListTagKeysResponse', description: 'The ListTagKeys response message.' },
)

export type ListTagKeysResponse = Static<typeof ListTagKeysResponseSchema>

export const TagValueSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation time.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-assigned description of the TagValue. Must not exceed 256 characters. Read-write.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. Entity tag which users can pass to prevent race conditions. This field is always set in server responses. See UpdateTagValueRequest for details.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Immutable. Resource name for TagValue in the format `tagValues/456`.',
      }),
    ),
    namespacedName: Type.Optional(
      Type.String({
        description:
          'Output only. The namespaced name of the TagValue. Can be in the form `{organization_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_number}/{tag_key_short_name}/{tag_value_short_name}`.',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          "Immutable. The resource name of the new TagValue's parent TagKey. Must be of the form `tagKeys/{tag_key_id}`.",
      }),
    ),
    shortName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. User-assigned short name for TagValue. The short name should be unique for TagValues within the same parent TagKey. The short name must be 63 characters or less, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), underscores (_), dots (.), and alphanumerics between.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update time.', readOnly: true }),
    ),
  },
  {
    ref: 'TagValue',
    description:
      'A TagValue is a child of a particular TagKey. This is used to group cloud resources for the purpose of controlling them using policies.',
  },
)

export type TagValue = Static<typeof TagValueSchema>

export const ListTagValuesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to `ListTagValues` that indicates from where listing should continue. This is currently not used, but the server may at any point start supplying a valid token.',
      }),
    ),
    tagValues: Type.Optional(
      Type.Array(TagValueSchema, {
        description:
          'A possibly paginated list of TagValues that are direct descendants of the specified parent TagKey.',
      }),
    ),
  },
  { ref: 'ListTagValuesResponse', description: 'The ListTagValues response.' },
)

export type ListTagValuesResponse = Static<typeof ListTagValuesResponseSchema>

export const MoveFolderMetadataSchema = Type.Object(
  {
    destinationParent: Type.Optional(
      Type.String({
        description: 'The resource name of the folder or organization to move the folder to.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the folder.' })),
    sourceParent: Type.Optional(
      Type.String({ description: "The resource name of the folder's parent." }),
    ),
  },
  { ref: 'MoveFolderMetadata', description: 'Metadata pertaining to the folder move process.' },
)

export type MoveFolderMetadata = Static<typeof MoveFolderMetadataSchema>

export const MoveFolderRequestSchema = Type.Object(
  {
    destinationParent: Type.Optional(
      Type.String({
        description:
          "Required. The resource name of the folder or organization which should be the folder's new parent. Must be of the form `folders/{folder_id}` or `organizations/{org_id}`.",
      }),
    ),
  },
  { ref: 'MoveFolderRequest', description: 'The MoveFolder request message.' },
)

export type MoveFolderRequest = Static<typeof MoveFolderRequestSchema>

export const MoveProjectMetadataSchema = Type.Object(
  {},
  {
    ref: 'MoveProjectMetadata',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by MoveProject.',
  },
)

export type MoveProjectMetadata = Static<typeof MoveProjectMetadataSchema>

export const MoveProjectRequestSchema = Type.Object(
  {
    destinationParent: Type.Optional(
      Type.String({ description: 'Required. The new parent to move the Project under.' }),
    ),
  },
  { ref: 'MoveProjectRequest', description: 'The request sent to MoveProject method.' },
)

export type MoveProjectRequest = Static<typeof MoveProjectRequestSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const OrganizationSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the Organization was created.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the Organization was requested for deletion.',
        readOnly: true,
      }),
    ),
    directoryCustomerId: Type.Optional(
      Type.String({
        description: 'Immutable. The G Suite / Workspace customer id used in the Directory API.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. A human-readable string that refers to the organization in the Google Cloud Console. This string is set by the server and cannot be changed. The string will be set to the primary domain (for example, "google.com") of the Google Workspace customer that owns the organization.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A checksum computed by the server based on the current value of the Organization resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the organization. This is the organization\'s relative path in the API. Its format is "organizations/[organization_id]". For example, "organizations/1234".',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETE_REQUESTED'),
        ],
        { description: "Output only. The organization's current lifecycle state.", readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the Organization was last modified.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Organization',
    description:
      "The root node in the resource hierarchy to which a particular entity's (a company, for example) resources belong.",
  },
)

export type Organization = Static<typeof OrganizationSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const ProjectCreationStatusSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Creation time of the project creation workflow.' }),
    ),
    gettable: Type.Optional(
      Type.Boolean({
        description:
          'True if the project can be retrieved using GetProject. No other operations on the project are guaranteed to work until the project creation is complete.',
      }),
    ),
    ready: Type.Optional(
      Type.Boolean({ description: 'True if the project creation process is complete.' }),
    ),
  },
  {
    ref: 'ProjectCreationStatus',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by CreateProject. It provides insight for when significant phases of Project creation have completed.',
  },
)

export type ProjectCreationStatus = Static<typeof ProjectCreationStatusSchema>

export const SearchFoldersResponseSchema = Type.Object(
  {
    folders: Type.Optional(
      Type.Array(FolderSchema, {
        description: 'A possibly paginated folder search results. the specified parent resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to `SearchFolders` that indicates from where searching should continue.',
      }),
    ),
  },
  { ref: 'SearchFoldersResponse', description: 'The response message for searching folders.' },
)

export type SearchFoldersResponse = Static<typeof SearchFoldersResponseSchema>

export const SearchOrganizationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token to be used to retrieve the next page of results. If the result is too large to fit within the page size specified in the request, this field will be set with a token that can be used to fetch the next page of results. If this field is empty, it indicates that this response contains the last page of results.',
      }),
    ),
    organizations: Type.Optional(
      Type.Array(OrganizationSchema, {
        description: 'The list of Organizations that matched the search query, possibly paginated.',
      }),
    ),
  },
  {
    ref: 'SearchOrganizationsResponse',
    description: 'The response returned from the `SearchOrganizations` method.',
  },
)

export type SearchOrganizationsResponse = Static<typeof SearchOrganizationsResponseSchema>

export const SearchProjectsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectSchema, {
        description:
          'The list of Projects that matched the list filter query. This list can be paginated.',
      }),
    ),
  },
  {
    ref: 'SearchProjectsResponse',
    description:
      'A page of the response received from the SearchProjects method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  },
)

export type SearchProjectsResponse = Static<typeof SearchProjectsResponseSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const UndeleteFolderMetadataSchema = Type.Object(
  {},
  {
    ref: 'UndeleteFolderMetadata',
    description:
      'A status object which is used as the `metadata` field for the `Operation` returned by `UndeleteFolder`.',
  },
)

export type UndeleteFolderMetadata = Static<typeof UndeleteFolderMetadataSchema>

export const UndeleteFolderRequestSchema = Type.Object(
  {},
  { ref: 'UndeleteFolderRequest', description: 'The UndeleteFolder request message.' },
)

export type UndeleteFolderRequest = Static<typeof UndeleteFolderRequestSchema>

export const UndeleteOrganizationMetadataSchema = Type.Object(
  {},
  {
    ref: 'UndeleteOrganizationMetadata',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by UndeleteOrganization.',
  },
)

export type UndeleteOrganizationMetadata = Static<typeof UndeleteOrganizationMetadataSchema>

export const UndeleteProjectMetadataSchema = Type.Object(
  {},
  {
    ref: 'UndeleteProjectMetadata',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by `UndeleteProject`.',
  },
)

export type UndeleteProjectMetadata = Static<typeof UndeleteProjectMetadataSchema>

export const UndeleteProjectRequestSchema = Type.Object(
  {},
  { ref: 'UndeleteProjectRequest', description: 'The request sent to the UndeleteProject method.' },
)

export type UndeleteProjectRequest = Static<typeof UndeleteProjectRequestSchema>

export const UpdateFolderMetadataSchema = Type.Object(
  {},
  {
    ref: 'UpdateFolderMetadata',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by UpdateFolder.',
  },
)

export type UpdateFolderMetadata = Static<typeof UpdateFolderMetadataSchema>

export const UpdateProjectMetadataSchema = Type.Object(
  {},
  {
    ref: 'UpdateProjectMetadata',
    description:
      'A status object which is used as the `metadata` field for the Operation returned by UpdateProject.',
  },
)

export type UpdateProjectMetadata = Static<typeof UpdateProjectMetadataSchema>

export const UpdateTagKeyMetadataSchema = Type.Object(
  {},
  {
    ref: 'UpdateTagKeyMetadata',
    description: 'Runtime operation information for updating a TagKey.',
  },
)

export type UpdateTagKeyMetadata = Static<typeof UpdateTagKeyMetadataSchema>

export const UpdateTagValueMetadataSchema = Type.Object(
  {},
  {
    ref: 'UpdateTagValueMetadata',
    description: 'Runtime operation information for updating a TagValue.',
  },
)

export type UpdateTagValueMetadata = Static<typeof UpdateTagValueMetadataSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
