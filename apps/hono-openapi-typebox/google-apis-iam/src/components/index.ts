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

export const GoogleCloudCommonOperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudCommonOperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleCloudCommonOperationMetadata = Static<
  typeof GoogleCloudCommonOperationMetadataSchema
>

export const GoogleIamAdminV1AuditDataPermissionDeltaSchema = Type.Object(
  {
    addedPermissions: Type.Optional(
      Type.Array(Type.String(), { description: 'Added permissions.' }),
    ),
    removedPermissions: Type.Optional(
      Type.Array(Type.String(), { description: 'Removed permissions.' }),
    ),
  },
  {
    ref: 'GoogleIamAdminV1AuditDataPermissionDelta',
    description:
      'A PermissionDelta message to record the added_permissions and removed_permissions inside a role.',
  },
)

export type GoogleIamAdminV1AuditDataPermissionDelta = Static<
  typeof GoogleIamAdminV1AuditDataPermissionDeltaSchema
>

export const GoogleIamAdminV1AuditDataSchema = Type.Object(
  { permissionDelta: Type.Optional(GoogleIamAdminV1AuditDataPermissionDeltaSchema) },
  {
    ref: 'GoogleIamAdminV1AuditData',
    description:
      'Audit log information specific to Cloud IAM admin APIs. This message is serialized as an `Any` type in the `ServiceData` message of an `AuditLog` message.',
  },
)

export type GoogleIamAdminV1AuditData = Static<typeof GoogleIamAdminV1AuditDataSchema>

export const GoogleTypeExprSchema = Type.Object(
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
    ref: 'GoogleTypeExpr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type GoogleTypeExpr = Static<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingDeltaSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [Type.Literal('ACTION_UNSPECIFIED'), Type.Literal('ADD'), Type.Literal('REMOVE')],
        { description: 'The action that was performed on a Binding. Required' },
      ),
    ),
    condition: Type.Optional(GoogleTypeExprSchema),
    member: Type.Optional(
      Type.String({
        description:
          'A single identity requesting access for a Google Cloud resource. Follows the same format of Binding.members. Required',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to `members`. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. Required',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1BindingDelta',
    description:
      'One delta entry for Binding. Each individual change (only one member in each entry) to a binding will be a separate entry.',
  },
)

export type GoogleIamV1BindingDelta = Static<typeof GoogleIamV1BindingDeltaSchema>

export const GoogleIamV1PolicyDeltaSchema = Type.Object(
  {
    bindingDeltas: Type.Optional(
      Type.Array(GoogleIamV1BindingDeltaSchema, {
        description: 'The delta for Bindings between two policies.',
      }),
    ),
  },
  { ref: 'GoogleIamV1PolicyDelta', description: 'The difference delta between two policies.' },
)

export type GoogleIamV1PolicyDelta = Static<typeof GoogleIamV1PolicyDeltaSchema>

export const GoogleIamV1LoggingAuditDataSchema = Type.Object(
  { policyDelta: Type.Optional(GoogleIamV1PolicyDeltaSchema) },
  {
    ref: 'GoogleIamV1LoggingAuditData',
    description:
      'Audit log information specific to Cloud IAM. This message is serialized as an `Any` type in the `ServiceData` message of an `AuditLog` message.',
  },
)

export type GoogleIamV1LoggingAuditData = Static<typeof GoogleIamV1LoggingAuditDataSchema>

export const GoogleIamV1betaWorkloadIdentityPoolOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleIamV1betaWorkloadIdentityPoolOperationMetadata',
    description: 'Metadata for long-running WorkloadIdentityPool operations.',
  },
)

export type GoogleIamV1betaWorkloadIdentityPoolOperationMetadata = Static<
  typeof GoogleIamV1betaWorkloadIdentityPoolOperationMetadataSchema
>

export const GoogleIamV2DenyRuleSchema = Type.Object(
  {
    denialCondition: Type.Optional(GoogleTypeExprSchema),
    deniedPermissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The permissions that are explicitly denied by this rule. Each permission uses the format `{service_fqdn}/{resource}.{verb}`, where `{service_fqdn}` is the fully qualified domain name for the service. For example, `iam.googleapis.com/roles.list`.',
      }),
    ),
    deniedPrincipals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The identities that are prevented from using one or more permissions on Google Cloud resources. This field can contain the following values: * `principal://goog/subject/{email_id}`: A specific Google Account. Includes Gmail, Cloud Identity, and Google Workspace user accounts. For example, `principal://goog/subject/alice@example.com`. * `principal://iam.googleapis.com/projects/-/serviceAccounts/{service_account_id}`: A Google Cloud service account. For example, `principal://iam.googleapis.com/projects/-/serviceAccounts/my-service-account@iam.gserviceaccount.com`. * `principalSet://goog/group/{group_id}`: A Google group. For example, `principalSet://goog/group/admins@example.com`. * `principalSet://goog/public:all`: A special identifier that represents any principal that is on the internet, even if they do not have a Google Account or are not logged in. * `principalSet://goog/cloudIdentityCustomerId/{customer_id}`: All of the principals associated with the specified Google Workspace or Cloud Identity customer ID. For example, `principalSet://goog/cloudIdentityCustomerId/C01Abc35`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:principal://goog/subject/{email_id}?uid={uid}`: A specific Google Account that was deleted recently. For example, `deleted:principal://goog/subject/alice@example.com?uid=1234567890`. If the Google Account is recovered, this identifier reverts to the standard identifier for a Google Account. * `deleted:principalSet://goog/group/{group_id}?uid={uid}`: A Google group that was deleted recently. For example, `deleted:principalSet://goog/group/admins@example.com?uid=1234567890`. If the Google group is restored, this identifier reverts to the standard identifier for a Google group. * `deleted:principal://iam.googleapis.com/projects/-/serviceAccounts/{service_account_id}?uid={uid}`: A Google Cloud service account that was deleted recently. For example, `deleted:principal://iam.googleapis.com/projects/-/serviceAccounts/my-service-account@iam.gserviceaccount.com?uid=1234567890`. If the service account is undeleted, this identifier reverts to the standard identifier for a service account. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    exceptionPermissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the permissions that this rule excludes from the set of denied permissions given by `denied_permissions`. If a permission appears in `denied_permissions` _and_ in `exception_permissions` then it will _not_ be denied. The excluded permissions can be specified using the same syntax as `denied_permissions`.',
      }),
    ),
    exceptionPrincipals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The identities that are excluded from the deny rule, even if they are listed in the `denied_principals`. For example, you could add a Google group to the `denied_principals`, then exclude specific users who belong to that group. This field can contain the same values as the `denied_principals` field, excluding `principalSet://goog/public:all`, which represents all users on the internet.',
      }),
    ),
  },
  { ref: 'GoogleIamV2DenyRule', description: 'A deny rule in an IAM deny policy.' },
)

export type GoogleIamV2DenyRule = Static<typeof GoogleIamV2DenyRuleSchema>

export const GoogleIamV2PolicyRuleSchema = Type.Object(
  {
    denyRule: Type.Optional(GoogleIamV2DenyRuleSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A user-specified description of the rule. This value can be up to 256 characters.',
      }),
    ),
  },
  { ref: 'GoogleIamV2PolicyRule', description: 'A single rule in a `Policy`.' },
)

export type GoogleIamV2PolicyRule = Static<typeof GoogleIamV2PolicyRuleSchema>

export const GoogleIamV2PolicySchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A key-value map to store arbitrary metadata for the `Policy`. Keys can be up to 63 characters. Values can be up to 255 characters.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the `Policy` was created.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when the `Policy` was deleted. Empty if the policy is not deleted.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'A user-specified description of the `Policy`. This value can be up to 63 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'An opaque tag that identifies the current version of the `Policy`. IAM uses this value to help manage concurrent updates, so they do not cause one update to be overwritten by another. If this field is present in a CreatePolicyRequest, the value is ignored.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Output only. The kind of the `Policy`. Always contains the value `DenyPolicy`.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the `Policy`, which must be unique. Format: `policies/{attachment_point}/denypolicies/{policy_id}` The attachment point is identified by its URL-encoded full resource name, which means that the forward-slash character, `/`, must be written as `%2F`. For example, `policies/cloudresourcemanager.googleapis.com%2Fprojects%2Fmy-project/denypolicies/my-deny-policy`. For organizations and folders, use the numeric ID in the full resource name. For projects, requests can use the alphanumeric or the numeric ID. Responses always contain the numeric ID.',
      }),
    ),
    rules: Type.Optional(
      Type.Array(GoogleIamV2PolicyRuleSchema, {
        description:
          'A list of rules that specify the behavior of the `Policy`. All of the rules should be of the `kind` specified in the `Policy`.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Immutable. The globally unique ID of the `Policy`. Assigned automatically when the `Policy` is created.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the `Policy` was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleIamV2Policy', description: 'Data for an IAM policy.' },
)

export type GoogleIamV2Policy = Static<typeof GoogleIamV2PolicySchema>

export const GoogleIamV2ListPoliciesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A page token that you can use in a ListPoliciesRequest to retrieve the next page. If this field is omitted, there are no additional pages.',
      }),
    ),
    policies: Type.Optional(
      Type.Array(GoogleIamV2PolicySchema, {
        description: 'Metadata for the policies that are attached to the resource.',
      }),
    ),
  },
  { ref: 'GoogleIamV2ListPoliciesResponse', description: 'Response message for `ListPolicies`.' },
)

export type GoogleIamV2ListPoliciesResponse = Static<typeof GoogleIamV2ListPoliciesResponseSchema>

export const GoogleIamV2PolicyOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Timestamp when the `google.longrunning.Operation` was created.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV2PolicyOperationMetadata',
    description: 'Metadata for long-running `Policy` operations.',
  },
)

export type GoogleIamV2PolicyOperationMetadata = Static<
  typeof GoogleIamV2PolicyOperationMetadataSchema
>

export const GoogleRpcStatusSchema = Type.Object(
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
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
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
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
