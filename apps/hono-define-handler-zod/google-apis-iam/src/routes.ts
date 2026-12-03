import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudCommonOperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleCloudCommonOperationMetadata = z.infer<
  typeof GoogleCloudCommonOperationMetadataSchema
>

export const GoogleIamAdminV1AuditDataPermissionDeltaSchema = z
  .object({
    addedPermissions: z
      .array(z.string())
      .meta({ description: 'Added permissions.' })
      .exactOptional(),
    removedPermissions: z
      .array(z.string())
      .meta({ description: 'Removed permissions.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A PermissionDelta message to record the added_permissions and removed_permissions inside a role.',
  })

export type GoogleIamAdminV1AuditDataPermissionDelta = z.infer<
  typeof GoogleIamAdminV1AuditDataPermissionDeltaSchema
>

export const GoogleIamAdminV1AuditDataSchema = z
  .object({
    permissionDelta: GoogleIamAdminV1AuditDataPermissionDeltaSchema.meta({
      description: 'The permission_delta when when creating or updating a Role.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Audit log information specific to Cloud IAM admin APIs. This message is serialized as an `Any` type in the `ServiceData` message of an `AuditLog` message.',
  })

export type GoogleIamAdminV1AuditData = z.infer<typeof GoogleIamAdminV1AuditDataSchema>

export const GoogleTypeExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type GoogleTypeExpr = z.infer<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingDeltaSchema = z
  .object({
    action: z
      .enum(['ACTION_UNSPECIFIED', 'ADD', 'REMOVE'])
      .meta({ description: 'The action that was performed on a Binding. Required' })
      .exactOptional(),
    condition: GoogleTypeExprSchema.meta({
      description: 'The condition that is associated with this binding.',
    }).exactOptional(),
    member: z
      .string()
      .meta({
        description:
          'A single identity requesting access for a Google Cloud resource. Follows the same format of Binding.members. Required',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to `members`. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. Required',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'One delta entry for Binding. Each individual change (only one member in each entry) to a binding will be a separate entry.',
  })

export type GoogleIamV1BindingDelta = z.infer<typeof GoogleIamV1BindingDeltaSchema>

export const GoogleIamV1PolicyDeltaSchema = z
  .object({
    bindingDeltas: z
      .array(GoogleIamV1BindingDeltaSchema)
      .meta({ description: 'The delta for Bindings between two policies.' })
      .exactOptional(),
  })
  .meta({ description: 'The difference delta between two policies.' })

export type GoogleIamV1PolicyDelta = z.infer<typeof GoogleIamV1PolicyDeltaSchema>

export const GoogleIamV1LoggingAuditDataSchema = z
  .object({
    policyDelta: GoogleIamV1PolicyDeltaSchema.meta({
      description: 'Policy delta between the original policy and the newly set policy.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Audit log information specific to Cloud IAM. This message is serialized as an `Any` type in the `ServiceData` message of an `AuditLog` message.',
  })

export type GoogleIamV1LoggingAuditData = z.infer<typeof GoogleIamV1LoggingAuditDataSchema>

export const GoogleIamV1betaWorkloadIdentityPoolOperationMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for long-running WorkloadIdentityPool operations.' })

export type GoogleIamV1betaWorkloadIdentityPoolOperationMetadata = z.infer<
  typeof GoogleIamV1betaWorkloadIdentityPoolOperationMetadataSchema
>

export const GoogleIamV2DenyRuleSchema = z
  .object({
    denialCondition: GoogleTypeExprSchema.meta({
      description:
        'The condition that determines whether this deny rule applies to a request. If the condition expression evaluates to `true`, then the deny rule is applied; otherwise, the deny rule is not applied. Each deny rule is evaluated independently. If this deny rule does not apply to a request, other deny rules might still apply. The condition can use CEL functions that evaluate [resource tags](https://cloud.google.com/iam/help/conditions/resource-tags). Other functions and operators are not supported.',
    }).exactOptional(),
    deniedPermissions: z
      .array(z.string())
      .meta({
        description:
          'The permissions that are explicitly denied by this rule. Each permission uses the format `{service_fqdn}/{resource}.{verb}`, where `{service_fqdn}` is the fully qualified domain name for the service. For example, `iam.googleapis.com/roles.list`.',
      })
      .exactOptional(),
    deniedPrincipals: z
      .array(z.string())
      .meta({
        description:
          'The identities that are prevented from using one or more permissions on Google Cloud resources. This field can contain the following values: * `principal://goog/subject/{email_id}`: A specific Google Account. Includes Gmail, Cloud Identity, and Google Workspace user accounts. For example, `principal://goog/subject/alice@example.com`. * `principal://iam.googleapis.com/projects/-/serviceAccounts/{service_account_id}`: A Google Cloud service account. For example, `principal://iam.googleapis.com/projects/-/serviceAccounts/my-service-account@iam.gserviceaccount.com`. * `principalSet://goog/group/{group_id}`: A Google group. For example, `principalSet://goog/group/admins@example.com`. * `principalSet://goog/public:all`: A special identifier that represents any principal that is on the internet, even if they do not have a Google Account or are not logged in. * `principalSet://goog/cloudIdentityCustomerId/{customer_id}`: All of the principals associated with the specified Google Workspace or Cloud Identity customer ID. For example, `principalSet://goog/cloudIdentityCustomerId/C01Abc35`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:principal://goog/subject/{email_id}?uid={uid}`: A specific Google Account that was deleted recently. For example, `deleted:principal://goog/subject/alice@example.com?uid=1234567890`. If the Google Account is recovered, this identifier reverts to the standard identifier for a Google Account. * `deleted:principalSet://goog/group/{group_id}?uid={uid}`: A Google group that was deleted recently. For example, `deleted:principalSet://goog/group/admins@example.com?uid=1234567890`. If the Google group is restored, this identifier reverts to the standard identifier for a Google group. * `deleted:principal://iam.googleapis.com/projects/-/serviceAccounts/{service_account_id}?uid={uid}`: A Google Cloud service account that was deleted recently. For example, `deleted:principal://iam.googleapis.com/projects/-/serviceAccounts/my-service-account@iam.gserviceaccount.com?uid=1234567890`. If the service account is undeleted, this identifier reverts to the standard identifier for a service account. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      })
      .exactOptional(),
    exceptionPermissions: z
      .array(z.string())
      .meta({
        description:
          'Specifies the permissions that this rule excludes from the set of denied permissions given by `denied_permissions`. If a permission appears in `denied_permissions` _and_ in `exception_permissions` then it will _not_ be denied. The excluded permissions can be specified using the same syntax as `denied_permissions`.',
      })
      .exactOptional(),
    exceptionPrincipals: z
      .array(z.string())
      .meta({
        description:
          'The identities that are excluded from the deny rule, even if they are listed in the `denied_principals`. For example, you could add a Google group to the `denied_principals`, then exclude specific users who belong to that group. This field can contain the same values as the `denied_principals` field, excluding `principalSet://goog/public:all`, which represents all users on the internet.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A deny rule in an IAM deny policy.' })

export type GoogleIamV2DenyRule = z.infer<typeof GoogleIamV2DenyRuleSchema>

export const GoogleIamV2PolicyRuleSchema = z
  .object({
    denyRule: GoogleIamV2DenyRuleSchema.meta({
      description: 'A rule for a deny policy.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A user-specified description of the rule. This value can be up to 256 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single rule in a `Policy`.' })

export type GoogleIamV2PolicyRule = z.infer<typeof GoogleIamV2PolicyRuleSchema>

export const GoogleIamV2PolicySchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A key-value map to store arbitrary metadata for the `Policy`. Keys can be up to 63 characters. Values can be up to 255 characters.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the `Policy` was created.', readOnly: true })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. The time when the `Policy` was deleted. Empty if the policy is not deleted.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'A user-specified description of the `Policy`. This value can be up to 63 characters.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'An opaque tag that identifies the current version of the `Policy`. IAM uses this value to help manage concurrent updates, so they do not cause one update to be overwritten by another. If this field is present in a CreatePolicyRequest, the value is ignored.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Output only. The kind of the `Policy`. Always contains the value `DenyPolicy`.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the `Policy`, which must be unique. Format: `policies/{attachment_point}/denypolicies/{policy_id}` The attachment point is identified by its URL-encoded full resource name, which means that the forward-slash character, `/`, must be written as `%2F`. For example, `policies/cloudresourcemanager.googleapis.com%2Fprojects%2Fmy-project/denypolicies/my-deny-policy`. For organizations and folders, use the numeric ID in the full resource name. For projects, requests can use the alphanumeric or the numeric ID. Responses always contain the numeric ID.',
      })
      .exactOptional(),
    rules: z
      .array(GoogleIamV2PolicyRuleSchema)
      .meta({
        description:
          'A list of rules that specify the behavior of the `Policy`. All of the rules should be of the `kind` specified in the `Policy`.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Immutable. The globally unique ID of the `Policy`. Assigned automatically when the `Policy` is created.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the `Policy` was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Data for an IAM policy.' })

export type GoogleIamV2Policy = z.infer<typeof GoogleIamV2PolicySchema>

export const GoogleIamV2ListPoliciesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A page token that you can use in a ListPoliciesRequest to retrieve the next page. If this field is omitted, there are no additional pages.',
      })
      .exactOptional(),
    policies: z
      .array(GoogleIamV2PolicySchema)
      .meta({ description: 'Metadata for the policies that are attached to the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `ListPolicies`.' })

export type GoogleIamV2ListPoliciesResponse = z.infer<typeof GoogleIamV2ListPoliciesResponseSchema>

export const GoogleIamV2PolicyOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when the `google.longrunning.Operation` was created.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for long-running `Policy` operations.' })

export type GoogleIamV2PolicyOperationMetadata = z.infer<
  typeof GoogleIamV2PolicyOperationMetadataSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const putV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV2PolicySchema,
  response: GoogleLongrunningOperationSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    etag: z.string().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const getV2ParentHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleIamV2ListPoliciesResponseSchema,
})

export const postV2ParentHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    policyId: z.string().exactOptional(),
  }),
  json: GoogleIamV2PolicySchema,
  response: GoogleLongrunningOperationSchema,
})
