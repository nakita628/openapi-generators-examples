import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const CloudresourcemanagerGoogleCloudResourcemanagerV2alpha1FolderOperationSchema = v.pipe(
  v.partial(
    v.object({
      destinationParent: v.pipe(
        v.string(),
        v.description(
          'The resource name of the folder or organization we are either creating the folder under or moving the folder to.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the folder.')),
      operationType: v.pipe(
        v.picklist(['OPERATION_TYPE_UNSPECIFIED', 'CREATE', 'MOVE']),
        v.description('The type of this operation.'),
      ),
      sourceParent: v.pipe(
        v.string(),
        v.description(
          "The resource name of the folder's parent. Only applicable when the operation_type is MOVE.",
        ),
      ),
    }),
  ),
  v.description('Metadata describing a long running folder operation'),
)

export type CloudresourcemanagerGoogleCloudResourcemanagerV2alpha1FolderOperation = v.InferOutput<
  typeof CloudresourcemanagerGoogleCloudResourcemanagerV2alpha1FolderOperationSchema
>

export const CloudresourcemanagerGoogleCloudResourcemanagerV2beta1FolderOperationSchema = v.pipe(
  v.partial(
    v.object({
      destinationParent: v.pipe(
        v.string(),
        v.description(
          'The resource name of the folder or organization we are either creating the folder under or moving the folder to.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the folder.')),
      operationType: v.pipe(
        v.picklist(['OPERATION_TYPE_UNSPECIFIED', 'CREATE', 'MOVE']),
        v.description('The type of this operation.'),
      ),
      sourceParent: v.pipe(
        v.string(),
        v.description(
          "The resource name of the folder's parent. Only applicable when the operation_type is MOVE.",
        ),
      ),
    }),
  ),
  v.description('Metadata describing a long running folder operation'),
)

export type CloudresourcemanagerGoogleCloudResourcemanagerV2beta1FolderOperation = v.InferOutput<
  typeof CloudresourcemanagerGoogleCloudResourcemanagerV2beta1FolderOperationSchema
>

export const CreateFolderMetadataSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the folder.')),
      parent: v.pipe(
        v.string(),
        v.description(
          'The resource name of the folder or organization we are creating the folder under.',
        ),
      ),
    }),
  ),
  v.description('Metadata pertaining to the Folder creation process.'),
)

export type CreateFolderMetadata = v.InferOutput<typeof CreateFolderMetadataSchema>

export const CreateProjectMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Creation time of the project creation workflow.'),
      ),
      gettable: v.pipe(
        v.boolean(),
        v.description(
          'True if the project can be retrieved using `GetProject`. No other operations on the project are guaranteed to work until the project creation is complete.',
        ),
      ),
      ready: v.pipe(
        v.boolean(),
        v.description('True if the project creation process is complete.'),
      ),
    }),
  ),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by CreateProject. It provides insight for when significant phases of Project creation have completed.',
  ),
)

export type CreateProjectMetadata = v.InferOutput<typeof CreateProjectMetadataSchema>

export const CreateTagBindingMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for creating a TagValue.'),
)

export type CreateTagBindingMetadata = v.InferOutput<typeof CreateTagBindingMetadataSchema>

export const CreateTagKeyMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for creating a TagKey.'),
)

export type CreateTagKeyMetadata = v.InferOutput<typeof CreateTagKeyMetadataSchema>

export const CreateTagValueMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for creating a TagValue.'),
)

export type CreateTagValueMetadata = v.InferOutput<typeof CreateTagValueMetadataSchema>

export const DeleteFolderMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the `Operation` returned by `DeleteFolder`.',
  ),
)

export type DeleteFolderMetadata = v.InferOutput<typeof DeleteFolderMetadataSchema>

export const DeleteOrganizationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the operation returned by DeleteOrganization.',
  ),
)

export type DeleteOrganizationMetadata = v.InferOutput<typeof DeleteOrganizationMetadataSchema>

export const DeleteProjectMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by `DeleteProject`.',
  ),
)

export type DeleteProjectMetadata = v.InferOutput<typeof DeleteProjectMetadataSchema>

export const DeleteTagBindingMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for deleting a TagBinding.'),
)

export type DeleteTagBindingMetadata = v.InferOutput<typeof DeleteTagBindingMetadataSchema>

export const DeleteTagKeyMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for deleting a TagKey.'),
)

export type DeleteTagKeyMetadata = v.InferOutput<typeof DeleteTagKeyMetadataSchema>

export const DeleteTagValueMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for deleting a TagValue.'),
)

export type DeleteTagValueMetadata = v.InferOutput<typeof DeleteTagValueMetadataSchema>

export const EffectiveTagSchema = v.pipe(
  v.partial(
    v.object({
      inherited: v.pipe(
        v.boolean(),
        v.description(
          "Indicates the inheritance status of a tag value attached to the given resource. If the tag value is inherited from one of the resource's ancestors, inherited will be true. If false, then the tag value is directly attached to the resource, inherited will be false.",
        ),
      ),
      namespacedTagKey: v.pipe(
        v.string(),
        v.description(
          'The namespaced name of the TagKey. Can be in the form `{organization_id}/{tag_key_short_name}` or `{project_id}/{tag_key_short_name}` or `{project_number}/{tag_key_short_name}`.',
        ),
      ),
      namespacedTagValue: v.pipe(
        v.string(),
        v.description(
          'The namespaced name of the TagValue. Can be in the form `{organization_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_number}/{tag_key_short_name}/{tag_value_short_name}`.',
        ),
      ),
      tagKey: v.pipe(
        v.string(),
        v.description(
          'The name of the TagKey, in the format `tagKeys/{id}`, such as `tagKeys/123`.',
        ),
      ),
      tagKeyParentName: v.pipe(
        v.string(),
        v.description(
          'The parent name of the tag key. Must be in the format `organizations/{organization_id}` or `projects/{project_number}`',
        ),
      ),
      tagValue: v.pipe(
        v.string(),
        v.description('Resource name for TagValue in the format `tagValues/456`.'),
      ),
    }),
  ),
  v.description(
    'An EffectiveTag represents a tag that applies to a resource during policy evaluation. Tags can be either directly bound to a resource or inherited from its ancestor. EffectiveTag contains the name and namespaced_name of the tag value and tag key, with additional fields of `inherited` to indicate the inheritance status of the effective tag.',
  ),
)

export type EffectiveTag = v.InferOutput<typeof EffectiveTagSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FolderSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the folder was created.'),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the folder was requested to be deleted.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          "The folder's display name. A folder's display name must be unique amongst its siblings. For example, no two folders with the same parent can share the same display name. The display name must start and end with a letter or digit, may contain letters, digits, spaces, hyphens and underscores and can be no longer than 30 characters. This is captured by the regular expression: `[\\p{L}\\p{N}]([\\p{L}\\p{N}_- ]{0,28}[\\p{L}\\p{N}])?`.",
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Output only. A checksum computed by the server based on the current value of the folder resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the folder. Its format is `folders/{folder_id}`, for example: "folders/1234".',
        ),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          "Required. The folder's parent's resource name. Updates to the folder's parent must be performed using MoveFolder.",
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETE_REQUESTED']),
        v.description(
          'Output only. The lifecycle state of the folder. Updates to the state must be performed using DeleteFolder and UndeleteFolder.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the folder was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "A folder in an organization's resource hierarchy, used to organize that organization's resources.",
  ),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const FolderOperationSchema = v.pipe(
  v.partial(
    v.object({
      destinationParent: v.pipe(
        v.string(),
        v.description(
          'The resource name of the folder or organization we are either creating the folder under or moving the folder to.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the folder.')),
      operationType: v.pipe(
        v.picklist(['OPERATION_TYPE_UNSPECIFIED', 'CREATE', 'MOVE']),
        v.description('The type of this operation.'),
      ),
      sourceParent: v.pipe(
        v.string(),
        v.description(
          "The resource name of the folder's parent. Only applicable when the operation_type is MOVE.",
        ),
      ),
    }),
  ),
  v.description('Metadata describing a long running folder operation'),
)

export type FolderOperation = v.InferOutput<typeof FolderOperationSchema>

export const FolderOperationErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorMessageId: v.pipe(
        v.picklist([
          'ERROR_TYPE_UNSPECIFIED',
          'ACTIVE_FOLDER_HEIGHT_VIOLATION',
          'MAX_CHILD_FOLDERS_VIOLATION',
          'FOLDER_NAME_UNIQUENESS_VIOLATION',
          'RESOURCE_DELETED_VIOLATION',
          'PARENT_DELETED_VIOLATION',
          'CYCLE_INTRODUCED_VIOLATION',
          'FOLDER_BEING_MOVED_VIOLATION',
          'FOLDER_TO_DELETE_NON_EMPTY_VIOLATION',
          'DELETED_FOLDER_HEIGHT_VIOLATION',
        ]),
        v.description('The type of operation error experienced.'),
      ),
    }),
  ),
  v.description('A classification of the Folder Operation error.'),
)

export type FolderOperationError = v.InferOutput<typeof FolderOperationErrorSchema>

export const GetPolicyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      requestedPolicyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description('Encapsulates settings provided to GetIamPolicy.'),
)

export type GetPolicyOptions = v.InferOutput<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        GetPolicyOptionsSchema,
        v.description(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      ),
    }),
  ),
  v.description('Request message for `GetIamPolicy` method.'),
)

export type GetIamPolicyRequest = v.InferOutput<typeof GetIamPolicyRequestSchema>

export const LienSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('The creation time of this Lien.')),
      name: v.pipe(
        v.string(),
        v.description(
          'A system-generated unique identifier for this Lien. Example: `liens/1234abcd`',
        ),
      ),
      origin: v.pipe(
        v.string(),
        v.description(
          "A stable, user-visible/meaningful string identifying the origin of the Lien, intended to be inspected programmatically. Maximum length of 200 characters. Example: 'compute.googleapis.com'",
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'A reference to the resource this Lien is attached to. The server will validate the parent against those for which Liens are supported. Example: `projects/1234`',
        ),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          "Concise user-visible strings indicating why an action cannot be performed on a resource. Maximum length of 200 characters. Example: 'Holds production API key'",
        ),
      ),
      restrictions: v.pipe(
        v.array(v.string()),
        v.description(
          "The types of operations which should be blocked as a result of this Lien. Each value should correspond to an IAM permission. The server will validate the permissions against those for which Liens are supported. An empty list is meaningless and will be rejected. Example: ['resourcemanager.projects.delete']",
        ),
      ),
    }),
  ),
  v.description(
    'A Lien represents an encumbrance on the actions that can be performed on a resource.',
  ),
)

export type Lien = v.InferOutput<typeof LienSchema>

export const ListEffectiveTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      effectiveTags: v.pipe(
        v.array(EffectiveTagSchema),
        v.description('A possibly paginated list of effective tags for the specified resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
        ),
      ),
    }),
  ),
  v.description('The response of ListEffectiveTags.'),
)

export type ListEffectiveTagsResponse = v.InferOutput<typeof ListEffectiveTagsResponseSchema>

export const ListFoldersResponseSchema = v.pipe(
  v.partial(
    v.object({
      folders: v.pipe(
        v.array(FolderSchema),
        v.description(
          'A possibly paginated list of folders that are direct descendants of the specified parent resource.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to `ListFolders` that indicates from where listing should continue.',
        ),
      ),
    }),
  ),
  v.description('The ListFolders response message.'),
)

export type ListFoldersResponse = v.InferOutput<typeof ListFoldersResponseSchema>

export const ListLiensResponseSchema = v.pipe(
  v.partial(
    v.object({
      liens: v.pipe(v.array(LienSchema), v.description('A list of Liens.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('The response message for Liens.ListLiens.'),
)

export type ListLiensResponse = v.InferOutput<typeof ListLiensResponseSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Creation time.'),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which this resource was requested for deletion.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Optional. A user-assigned display name of the project. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My Project`',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Output only. A checksum computed by the server based on the current value of the Project resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The labels associated with this project. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: \\[a-z\\](\\[-a-z0-9\\]*\\[a-z0-9\\])?. Label values must be between 0 and 63 characters long and must conform to the regular expression (\\[a-z\\](\\[-a-z0-9\\]*\\[a-z0-9\\])?)?. No more than 64 labels can be associated with a given resource. Clients should store labels in a representation such as JSON that does not depend on specific characters being disallowed. Example: `"myBusinessDimension" : "businessValue"`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique resource name of the project. It is an int64 generated number prefixed by "projects/". Example: `projects/415104041262`',
        ),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Optional. A reference to a parent Resource. eg., `organizations/123` or `folders/876`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unique, user-assigned id of the project. It must be 6 to 30 lowercase ASCII letters, digits, or hyphens. It must start with a letter. Trailing hyphens are prohibited. Example: `tokyo-rain-123`',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETE_REQUESTED']),
        v.description('Output only. The project lifecycle state.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The most recent time this resource was modified.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A project is a high-level Google Cloud entity. It is a container for ACLs, APIs, App Engine Apps, VMs, and other Google Cloud Platform resources.',
  ),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ListProjectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
        ),
      ),
      projects: v.pipe(
        v.array(ProjectSchema),
        v.description('The list of Projects under the parent. This list can be paginated.'),
      ),
    }),
  ),
  v.description(
    'A page of the response received from the ListProjects method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page. NOTE: A response may contain fewer elements than the request `page_size` and still have a `next_page_token`.',
  ),
)

export type ListProjectsResponse = v.InferOutput<typeof ListProjectsResponseSchema>

export const TagBindingSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the TagBinding. This is a String of the form: `tagBindings/{full-resource-name}/{tag-value-name}` (e.g. `tagBindings/%2F%2Fcloudresourcemanager.googleapis.com%2Fprojects%2F123/tagValues/456`).',
        ),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'The full resource name of the resource the TagValue is bound to. E.g. `//cloudresourcemanager.googleapis.com/projects/123`',
        ),
      ),
      tagValue: v.pipe(
        v.string(),
        v.description('The TagValue of the TagBinding. Must be of the form `tagValues/456`.'),
      ),
      tagValueNamespacedName: v.pipe(
        v.string(),
        v.description(
          'The namespaced name for the TagValue of the TagBinding. Must be in the format `{parent_id}/{tag_key_short_name}/{short_name}`. For methods that support TagValue namespaced name, only one of tag_value_namespaced_name or tag_value may be filled. Requests with both fields will be rejected.',
        ),
      ),
    }),
  ),
  v.description(
    'A TagBinding represents a connection between a TagValue and a cloud resource Once a TagBinding is created, the TagValue is applied to all the descendants of the Google Cloud resource.',
  ),
)

export type TagBinding = v.InferOutput<typeof TagBindingSchema>

export const ListTagBindingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
        ),
      ),
      tagBindings: v.pipe(
        v.array(TagBindingSchema),
        v.description('A possibly paginated list of TagBindings for the specified resource.'),
      ),
    }),
  ),
  v.description('The ListTagBindings response.'),
)

export type ListTagBindingsResponse = v.InferOutput<typeof ListTagBindingsResponseSchema>

export const TagHoldSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this TagHold was created.'),
        v.metadata({ readOnly: true }),
      ),
      helpLink: v.pipe(
        v.string(),
        v.description(
          'Optional. A URL where an end user can learn more about removing this hold. E.g. `https://cloud.google.com/resource-manager/docs/tags/tags-creating-and-managing`',
        ),
      ),
      holder: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the resource where the TagValue is being used. Must be less than 200 characters. E.g. `//compute.googleapis.com/compute/projects/myproject/regions/us-east-1/instanceGroupManagers/instance-group`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of a TagHold. This is a String of the form: `tagValues/{tag-value-id}/tagHolds/{tag-hold-id}` (e.g. `tagValues/123/tagHolds/456`). This resource name is generated by the server.',
        ),
        v.metadata({ readOnly: true }),
      ),
      origin: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional string representing the origin of this request. This field should include human-understandable information to distinguish origins from each other. Must be less than 200 characters. E.g. `migs-35678234`',
        ),
      ),
    }),
  ),
  v.description(
    'A TagHold represents the use of a TagValue that is not captured by TagBindings. If a TagValue has any TagHolds, deletion will be blocked. This resource is intended to be created in the same cloud location as the `holder`.',
  ),
)

export type TagHold = v.InferOutput<typeof TagHoldSchema>

export const ListTagHoldsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
        ),
      ),
      tagHolds: v.pipe(
        v.array(TagHoldSchema),
        v.description('A possibly paginated list of TagHolds.'),
      ),
    }),
  ),
  v.description('The ListTagHolds response.'),
)

export type ListTagHoldsResponse = v.InferOutput<typeof ListTagHoldsResponseSchema>

export const TagKeySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Creation time.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. User-assigned description of the TagKey. Must not exceed 256 characters. Read-write.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. Entity tag which users can pass to prevent race conditions. This field is always set in server responses. See UpdateTagKeyRequest for details.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name for a TagKey. Must be in the format `tagKeys/{tag_key_id}`, where `tag_key_id` is the generated numeric id for the TagKey.',
        ),
      ),
      namespacedName: v.pipe(
        v.string(),
        v.description('Output only. Immutable. Namespaced name of the TagKey.'),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          "Immutable. The resource name of the TagKey's parent. A TagKey can be parented by an Organization or a Project. For a TagKey parented by an Organization, its parent must be in the form `organizations/{org_id}`. For a TagKey parented by a Project, its parent can be in the form `projects/{project_id}` or `projects/{project_number}`.",
        ),
      ),
      purpose: v.pipe(
        v.picklist(['PURPOSE_UNSPECIFIED', 'GCE_FIREWALL', 'DATA_GOVERNANCE']),
        v.description(
          'Optional. A purpose denotes that this Tag is intended for use in policies of a specific policy engine, and will involve that policy engine in management operations involving this Tag. A purpose does not grant a policy engine exclusive rights to the Tag, and it may be referenced by other policy engines. A purpose cannot be changed once set.',
        ),
      ),
      purposeData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Purpose data corresponds to the policy system that the tag is intended for. See documentation for `Purpose` for formatting of this field. Purpose data cannot be changed once set.',
        ),
      ),
      shortName: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The user friendly name for a TagKey. The short name should be unique for TagKeys within the same tag namespace. The short name must be 1-63 characters, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), underscores (_), dots (.), and alphanumerics between.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Update time.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A TagKey, used to group a set of TagValues.'),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const ListTagKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to `ListTagKeys` that indicates from where listing should continue.',
        ),
      ),
      tagKeys: v.pipe(
        v.array(TagKeySchema),
        v.description('List of TagKeys that live under the specified parent in the request.'),
      ),
    }),
  ),
  v.description('The ListTagKeys response message.'),
)

export type ListTagKeysResponse = v.InferOutput<typeof ListTagKeysResponseSchema>

export const TagValueSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Creation time.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. User-assigned description of the TagValue. Must not exceed 256 characters. Read-write.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. Entity tag which users can pass to prevent race conditions. This field is always set in server responses. See UpdateTagValueRequest for details.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Immutable. Resource name for TagValue in the format `tagValues/456`.'),
      ),
      namespacedName: v.pipe(
        v.string(),
        v.description(
          'Output only. The namespaced name of the TagValue. Can be in the form `{organization_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_id}/{tag_key_short_name}/{tag_value_short_name}` or `{project_number}/{tag_key_short_name}/{tag_value_short_name}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          "Immutable. The resource name of the new TagValue's parent TagKey. Must be of the form `tagKeys/{tag_key_id}`.",
        ),
      ),
      shortName: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. User-assigned short name for TagValue. The short name should be unique for TagValues within the same parent TagKey. The short name must be 63 characters or less, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), underscores (_), dots (.), and alphanumerics between.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Update time.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A TagValue is a child of a particular TagKey. This is used to group cloud resources for the purpose of controlling them using policies.',
  ),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ListTagValuesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to `ListTagValues` that indicates from where listing should continue. This is currently not used, but the server may at any point start supplying a valid token.',
        ),
      ),
      tagValues: v.pipe(
        v.array(TagValueSchema),
        v.description(
          'A possibly paginated list of TagValues that are direct descendants of the specified parent TagKey.',
        ),
      ),
    }),
  ),
  v.description('The ListTagValues response.'),
)

export type ListTagValuesResponse = v.InferOutput<typeof ListTagValuesResponseSchema>

export const MoveFolderMetadataSchema = v.pipe(
  v.partial(
    v.object({
      destinationParent: v.pipe(
        v.string(),
        v.description('The resource name of the folder or organization to move the folder to.'),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the folder.')),
      sourceParent: v.pipe(v.string(), v.description("The resource name of the folder's parent.")),
    }),
  ),
  v.description('Metadata pertaining to the folder move process.'),
)

export type MoveFolderMetadata = v.InferOutput<typeof MoveFolderMetadataSchema>

export const MoveFolderRequestSchema = v.pipe(
  v.partial(
    v.object({
      destinationParent: v.pipe(
        v.string(),
        v.description(
          "Required. The resource name of the folder or organization which should be the folder's new parent. Must be of the form `folders/{folder_id}` or `organizations/{org_id}`.",
        ),
      ),
    }),
  ),
  v.description('The MoveFolder request message.'),
)

export type MoveFolderRequest = v.InferOutput<typeof MoveFolderRequestSchema>

export const MoveProjectMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by MoveProject.',
  ),
)

export type MoveProjectMetadata = v.InferOutput<typeof MoveProjectMetadataSchema>

export const MoveProjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      destinationParent: v.pipe(
        v.string(),
        v.description('Required. The new parent to move the Project under.'),
      ),
    }),
  ),
  v.description('The request sent to MoveProject method.'),
)

export type MoveProjectRequest = v.InferOutput<typeof MoveProjectRequestSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the Organization was created.'),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the Organization was requested for deletion.'),
        v.metadata({ readOnly: true }),
      ),
      directoryCustomerId: v.pipe(
        v.string(),
        v.description('Immutable. The G Suite / Workspace customer id used in the Directory API.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. A human-readable string that refers to the organization in the Google Cloud Console. This string is set by the server and cannot be changed. The string will be set to the primary domain (for example, "google.com") of the Google Workspace customer that owns the organization.',
        ),
        v.metadata({ readOnly: true }),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Output only. A checksum computed by the server based on the current value of the Organization resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the organization. This is the organization\'s relative path in the API. Its format is "organizations/[organization_id]". For example, "organizations/1234".',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETE_REQUESTED']),
        v.description("Output only. The organization's current lifecycle state."),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the Organization was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "The root node in the resource hierarchy to which a particular entity's (a company, for example) resources belong.",
  ),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const ProjectCreationStatusSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Creation time of the project creation workflow.'),
      ),
      gettable: v.pipe(
        v.boolean(),
        v.description(
          'True if the project can be retrieved using GetProject. No other operations on the project are guaranteed to work until the project creation is complete.',
        ),
      ),
      ready: v.pipe(
        v.boolean(),
        v.description('True if the project creation process is complete.'),
      ),
    }),
  ),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by CreateProject. It provides insight for when significant phases of Project creation have completed.',
  ),
)

export type ProjectCreationStatus = v.InferOutput<typeof ProjectCreationStatusSchema>

export const SearchFoldersResponseSchema = v.pipe(
  v.partial(
    v.object({
      folders: v.pipe(
        v.array(FolderSchema),
        v.description('A possibly paginated folder search results. the specified parent resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to `SearchFolders` that indicates from where searching should continue.',
        ),
      ),
    }),
  ),
  v.description('The response message for searching folders.'),
)

export type SearchFoldersResponse = v.InferOutput<typeof SearchFoldersResponseSchema>

export const SearchOrganizationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token to be used to retrieve the next page of results. If the result is too large to fit within the page size specified in the request, this field will be set with a token that can be used to fetch the next page of results. If this field is empty, it indicates that this response contains the last page of results.',
        ),
      ),
      organizations: v.pipe(
        v.array(OrganizationSchema),
        v.description(
          'The list of Organizations that matched the search query, possibly paginated.',
        ),
      ),
    }),
  ),
  v.description('The response returned from the `SearchOrganizations` method.'),
)

export type SearchOrganizationsResponse = v.InferOutput<typeof SearchOrganizationsResponseSchema>

export const SearchProjectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token. If the result set is too large to fit in a single response, this token is returned. It encodes the position of the current result cursor. Feeding this value into a new list request with the `page_token` parameter gives the next page of the results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set. Pagination tokens have a limited lifetime.',
        ),
      ),
      projects: v.pipe(
        v.array(ProjectSchema),
        v.description(
          'The list of Projects that matched the list filter query. This list can be paginated.',
        ),
      ),
    }),
  ),
  v.description(
    'A page of the response received from the SearchProjects method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  ),
)

export type SearchProjectsResponse = v.InferOutput<typeof SearchProjectsResponseSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const UndeleteFolderMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the `Operation` returned by `UndeleteFolder`.',
  ),
)

export type UndeleteFolderMetadata = v.InferOutput<typeof UndeleteFolderMetadataSchema>

export const UndeleteFolderRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The UndeleteFolder request message.'),
)

export type UndeleteFolderRequest = v.InferOutput<typeof UndeleteFolderRequestSchema>

export const UndeleteOrganizationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by UndeleteOrganization.',
  ),
)

export type UndeleteOrganizationMetadata = v.InferOutput<typeof UndeleteOrganizationMetadataSchema>

export const UndeleteProjectMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by `UndeleteProject`.',
  ),
)

export type UndeleteProjectMetadata = v.InferOutput<typeof UndeleteProjectMetadataSchema>

export const UndeleteProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request sent to the UndeleteProject method.'),
)

export type UndeleteProjectRequest = v.InferOutput<typeof UndeleteProjectRequestSchema>

export const UpdateFolderMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by UpdateFolder.',
  ),
)

export type UpdateFolderMetadata = v.InferOutput<typeof UpdateFolderMetadataSchema>

export const UpdateProjectMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A status object which is used as the `metadata` field for the Operation returned by UpdateProject.',
  ),
)

export type UpdateProjectMetadata = v.InferOutput<typeof UpdateProjectMetadataSchema>

export const UpdateTagKeyMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for updating a TagKey.'),
)

export type UpdateTagKeyMetadata = v.InferOutput<typeof UpdateTagKeyMetadataSchema>

export const UpdateTagValueMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Runtime operation information for updating a TagValue.'),
)

export type UpdateTagValueMetadata = v.InferOutput<typeof UpdateTagValueMetadataSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const getV3EffectiveTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListEffectiveTagsResponseSchema,
})

export const getV3FoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListFoldersResponseSchema,
})

export const postV3FoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FolderSchema,
  response: OperationSchema,
})

export const getV3FoldersSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchFoldersResponseSchema,
})

export const getV3LiensHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListLiensResponseSchema,
})

export const postV3LiensHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LienSchema,
  response: LienSchema,
})

export const getV3OrganizationsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchOrganizationsResponseSchema,
})

export const getV3ProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListProjectsResponseSchema,
})

export const postV3ProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ProjectSchema,
  response: OperationSchema,
})

export const getV3ProjectsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchProjectsResponseSchema,
})

export const getV3TagBindingsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListTagBindingsResponseSchema,
})

export const postV3TagBindingsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TagBindingSchema,
  response: OperationSchema,
})

export const getV3TagKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListTagKeysResponseSchema,
})

export const postV3TagKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TagKeySchema,
  response: OperationSchema,
})

export const getV3TagKeysNamespacedHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  response: TagKeySchema,
})

export const getV3TagValuesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListTagValuesResponseSchema,
})

export const postV3TagValuesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TagValueSchema,
  response: OperationSchema,
})

export const getV3TagValuesNamespacedHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  response: TagValueSchema,
})

export const getV3NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TagValueSchema,
})

export const deleteV3NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OperationSchema,
})

export const patchV3NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TagValueSchema,
  response: OperationSchema,
})

export const postV3NameMoveHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: MoveProjectRequestSchema,
  response: OperationSchema,
})

export const postV3NameUndeleteHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UndeleteProjectRequestSchema,
  response: OperationSchema,
})

export const getV3ParentTagHoldsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTagHoldsResponseSchema,
})

export const postV3ParentTagHoldsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TagHoldSchema,
  response: OperationSchema,
})

export const postV3ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV3ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV3ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
