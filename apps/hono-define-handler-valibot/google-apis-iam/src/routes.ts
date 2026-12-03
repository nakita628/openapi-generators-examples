import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudCommonOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type GoogleCloudCommonOperationMetadata = v.InferOutput<
  typeof GoogleCloudCommonOperationMetadataSchema
>

export const GoogleIamAdminV1AuditDataPermissionDeltaSchema = v.pipe(
  v.partial(
    v.object({
      addedPermissions: v.pipe(v.array(v.string()), v.description('Added permissions.')),
      removedPermissions: v.pipe(v.array(v.string()), v.description('Removed permissions.')),
    }),
  ),
  v.description(
    'A PermissionDelta message to record the added_permissions and removed_permissions inside a role.',
  ),
)

export type GoogleIamAdminV1AuditDataPermissionDelta = v.InferOutput<
  typeof GoogleIamAdminV1AuditDataPermissionDeltaSchema
>

export const GoogleIamAdminV1AuditDataSchema = v.pipe(
  v.partial(
    v.object({
      permissionDelta: v.pipe(
        GoogleIamAdminV1AuditDataPermissionDeltaSchema,
        v.description('The permission_delta when when creating or updating a Role.'),
      ),
    }),
  ),
  v.description(
    'Audit log information specific to Cloud IAM admin APIs. This message is serialized as an `Any` type in the `ServiceData` message of an `AuditLog` message.',
  ),
)

export type GoogleIamAdminV1AuditData = v.InferOutput<typeof GoogleIamAdminV1AuditDataSchema>

export const GoogleTypeExprSchema = v.pipe(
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

export type GoogleTypeExpr = v.InferOutput<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingDeltaSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['ACTION_UNSPECIFIED', 'ADD', 'REMOVE']),
        v.description('The action that was performed on a Binding. Required'),
      ),
      condition: v.pipe(
        GoogleTypeExprSchema,
        v.description('The condition that is associated with this binding.'),
      ),
      member: v.pipe(
        v.string(),
        v.description(
          'A single identity requesting access for a Google Cloud resource. Follows the same format of Binding.members. Required',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to `members`. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. Required',
        ),
      ),
    }),
  ),
  v.description(
    'One delta entry for Binding. Each individual change (only one member in each entry) to a binding will be a separate entry.',
  ),
)

export type GoogleIamV1BindingDelta = v.InferOutput<typeof GoogleIamV1BindingDeltaSchema>

export const GoogleIamV1PolicyDeltaSchema = v.pipe(
  v.partial(
    v.object({
      bindingDeltas: v.pipe(
        v.array(GoogleIamV1BindingDeltaSchema),
        v.description('The delta for Bindings between two policies.'),
      ),
    }),
  ),
  v.description('The difference delta between two policies.'),
)

export type GoogleIamV1PolicyDelta = v.InferOutput<typeof GoogleIamV1PolicyDeltaSchema>

export const GoogleIamV1LoggingAuditDataSchema = v.pipe(
  v.partial(
    v.object({
      policyDelta: v.pipe(
        GoogleIamV1PolicyDeltaSchema,
        v.description('Policy delta between the original policy and the newly set policy.'),
      ),
    }),
  ),
  v.description(
    'Audit log information specific to Cloud IAM. This message is serialized as an `Any` type in the `ServiceData` message of an `AuditLog` message.',
  ),
)

export type GoogleIamV1LoggingAuditData = v.InferOutput<typeof GoogleIamV1LoggingAuditDataSchema>

export const GoogleIamV1betaWorkloadIdentityPoolOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for long-running WorkloadIdentityPool operations.'),
)

export type GoogleIamV1betaWorkloadIdentityPoolOperationMetadata = v.InferOutput<
  typeof GoogleIamV1betaWorkloadIdentityPoolOperationMetadataSchema
>

export const GoogleIamV2DenyRuleSchema = v.pipe(
  v.partial(
    v.object({
      denialCondition: v.pipe(
        GoogleTypeExprSchema,
        v.description(
          'The condition that determines whether this deny rule applies to a request. If the condition expression evaluates to `true`, then the deny rule is applied; otherwise, the deny rule is not applied. Each deny rule is evaluated independently. If this deny rule does not apply to a request, other deny rules might still apply. The condition can use CEL functions that evaluate [resource tags](https://cloud.google.com/iam/help/conditions/resource-tags). Other functions and operators are not supported.',
        ),
      ),
      deniedPermissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The permissions that are explicitly denied by this rule. Each permission uses the format `{service_fqdn}/{resource}.{verb}`, where `{service_fqdn}` is the fully qualified domain name for the service. For example, `iam.googleapis.com/roles.list`.',
        ),
      ),
      deniedPrincipals: v.pipe(
        v.array(v.string()),
        v.description(
          'The identities that are prevented from using one or more permissions on Google Cloud resources. This field can contain the following values: * `principal://goog/subject/{email_id}`: A specific Google Account. Includes Gmail, Cloud Identity, and Google Workspace user accounts. For example, `principal://goog/subject/alice@example.com`. * `principal://iam.googleapis.com/projects/-/serviceAccounts/{service_account_id}`: A Google Cloud service account. For example, `principal://iam.googleapis.com/projects/-/serviceAccounts/my-service-account@iam.gserviceaccount.com`. * `principalSet://goog/group/{group_id}`: A Google group. For example, `principalSet://goog/group/admins@example.com`. * `principalSet://goog/public:all`: A special identifier that represents any principal that is on the internet, even if they do not have a Google Account or are not logged in. * `principalSet://goog/cloudIdentityCustomerId/{customer_id}`: All of the principals associated with the specified Google Workspace or Cloud Identity customer ID. For example, `principalSet://goog/cloudIdentityCustomerId/C01Abc35`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:principal://goog/subject/{email_id}?uid={uid}`: A specific Google Account that was deleted recently. For example, `deleted:principal://goog/subject/alice@example.com?uid=1234567890`. If the Google Account is recovered, this identifier reverts to the standard identifier for a Google Account. * `deleted:principalSet://goog/group/{group_id}?uid={uid}`: A Google group that was deleted recently. For example, `deleted:principalSet://goog/group/admins@example.com?uid=1234567890`. If the Google group is restored, this identifier reverts to the standard identifier for a Google group. * `deleted:principal://iam.googleapis.com/projects/-/serviceAccounts/{service_account_id}?uid={uid}`: A Google Cloud service account that was deleted recently. For example, `deleted:principal://iam.googleapis.com/projects/-/serviceAccounts/my-service-account@iam.gserviceaccount.com?uid=1234567890`. If the service account is undeleted, this identifier reverts to the standard identifier for a service account. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
        ),
      ),
      exceptionPermissions: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the permissions that this rule excludes from the set of denied permissions given by `denied_permissions`. If a permission appears in `denied_permissions` _and_ in `exception_permissions` then it will _not_ be denied. The excluded permissions can be specified using the same syntax as `denied_permissions`.',
        ),
      ),
      exceptionPrincipals: v.pipe(
        v.array(v.string()),
        v.description(
          'The identities that are excluded from the deny rule, even if they are listed in the `denied_principals`. For example, you could add a Google group to the `denied_principals`, then exclude specific users who belong to that group. This field can contain the same values as the `denied_principals` field, excluding `principalSet://goog/public:all`, which represents all users on the internet.',
        ),
      ),
    }),
  ),
  v.description('A deny rule in an IAM deny policy.'),
)

export type GoogleIamV2DenyRule = v.InferOutput<typeof GoogleIamV2DenyRuleSchema>

export const GoogleIamV2PolicyRuleSchema = v.pipe(
  v.partial(
    v.object({
      denyRule: v.pipe(GoogleIamV2DenyRuleSchema, v.description('A rule for a deny policy.')),
      description: v.pipe(
        v.string(),
        v.description(
          'A user-specified description of the rule. This value can be up to 256 characters.',
        ),
      ),
    }),
  ),
  v.description('A single rule in a `Policy`.'),
)

export type GoogleIamV2PolicyRule = v.InferOutput<typeof GoogleIamV2PolicyRuleSchema>

export const GoogleIamV2PolicySchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A key-value map to store arbitrary metadata for the `Policy`. Keys can be up to 63 characters. Values can be up to 255 characters.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the `Policy` was created.'),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when the `Policy` was deleted. Empty if the policy is not deleted.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'A user-specified description of the `Policy`. This value can be up to 63 characters.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'An opaque tag that identifies the current version of the `Policy`. IAM uses this value to help manage concurrent updates, so they do not cause one update to be overwritten by another. If this field is present in a CreatePolicyRequest, the value is ignored.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Output only. The kind of the `Policy`. Always contains the value `DenyPolicy`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name of the `Policy`, which must be unique. Format: `policies/{attachment_point}/denypolicies/{policy_id}` The attachment point is identified by its URL-encoded full resource name, which means that the forward-slash character, `/`, must be written as `%2F`. For example, `policies/cloudresourcemanager.googleapis.com%2Fprojects%2Fmy-project/denypolicies/my-deny-policy`. For organizations and folders, use the numeric ID in the full resource name. For projects, requests can use the alphanumeric or the numeric ID. Responses always contain the numeric ID.',
        ),
      ),
      rules: v.pipe(
        v.array(GoogleIamV2PolicyRuleSchema),
        v.description(
          'A list of rules that specify the behavior of the `Policy`. All of the rules should be of the `kind` specified in the `Policy`.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Immutable. The globally unique ID of the `Policy`. Assigned automatically when the `Policy` is created.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the `Policy` was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Data for an IAM policy.'),
)

export type GoogleIamV2Policy = v.InferOutput<typeof GoogleIamV2PolicySchema>

export const GoogleIamV2ListPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A page token that you can use in a ListPoliciesRequest to retrieve the next page. If this field is omitted, there are no additional pages.',
        ),
      ),
      policies: v.pipe(
        v.array(GoogleIamV2PolicySchema),
        v.description('Metadata for the policies that are attached to the resource.'),
      ),
    }),
  ),
  v.description('Response message for `ListPolicies`.'),
)

export type GoogleIamV2ListPoliciesResponse = v.InferOutput<
  typeof GoogleIamV2ListPoliciesResponseSchema
>

export const GoogleIamV2PolicyOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Timestamp when the `google.longrunning.Operation` was created.'),
      ),
    }),
  ),
  v.description('Metadata for long-running `Policy` operations.'),
)

export type GoogleIamV2PolicyOperationMetadata = v.InferOutput<
  typeof GoogleIamV2PolicyOperationMetadataSchema
>

export const GoogleRpcStatusSchema = v.pipe(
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

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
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

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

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

export const getV2NameHandler = defineHandler({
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
  response: GoogleLongrunningOperationSchema,
})

export const putV2NameHandler = defineHandler({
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
  json: GoogleIamV2PolicySchema,
  response: GoogleLongrunningOperationSchema,
})

export const deleteV2NameHandler = defineHandler({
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
      etag: v.string(),
    }),
  ),
  response: GoogleLongrunningOperationSchema,
})

export const getV2ParentHandler = defineHandler({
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
  response: GoogleIamV2ListPoliciesResponseSchema,
})

export const postV2ParentHandler = defineHandler({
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
      policyId: v.string(),
    }),
  ),
  json: GoogleIamV2PolicySchema,
  response: GoogleLongrunningOperationSchema,
})
