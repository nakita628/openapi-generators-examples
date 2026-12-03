import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessApprovalServiceAccountSchema = type({
  'accountEmail?': type('string').describe('Email address of the service account.'),
  'name?': type('string').describe(
    'The resource name of the Access Approval service account. Format is one of: * "projects/{project}/serviceAccount" * "folders/{folder}/serviceAccount" * "organizations/{organization}/serviceAccount"',
  ),
}).describe('Access Approval service account related to a project/folder/organization.')

export type AccessApprovalServiceAccount = typeof AccessApprovalServiceAccountSchema.infer

export const EnrolledServiceSchema = type({
  'cloudProduct?': type('string').describe(
    "The product for which Access Approval will be enrolled. Allowed values are listed below (case-sensitive): * all * GA * App Engine * Artifact Registry * BigQuery * Certificate Authority Service * Cloud Bigtable * Cloud Key Management Service * Compute Engine * Cloud Composer * Cloud Dataflow * Cloud Dataproc * Cloud DLP * Cloud EKM * Cloud Firestore * Cloud HSM * Cloud Identity and Access Management * Cloud Logging * Cloud NAT * Cloud Pub/Sub * Cloud Spanner * Cloud SQL * Cloud Storage * Google Kubernetes Engine * Organization Policy Serivice * Persistent Disk * Resource Manager * Secret Manager * Speaker ID Note: These values are supported as input for legacy purposes, but will not be returned from the API. * all * ga-only * appengine.googleapis.com * artifactregistry.googleapis.com * bigquery.googleapis.com * bigtable.googleapis.com * container.googleapis.com * cloudkms.googleapis.com * cloudresourcemanager.googleapis.com * cloudsql.googleapis.com * compute.googleapis.com * dataflow.googleapis.com * dataproc.googleapis.com * dlp.googleapis.com * iam.googleapis.com * logging.googleapis.com * orgpolicy.googleapis.com * pubsub.googleapis.com * spanner.googleapis.com * secretmanager.googleapis.com * speakerid.googleapis.com * storage.googleapis.com Calls to UpdateAccessApprovalSettings using 'all' or any of the XXX.googleapis.com will be translated to the associated product name ('all', 'App Engine', etc.). Note: 'all' will enroll the resource in all products supported at both 'GA' and 'Preview' levels. More information about levels of support is available at https://cloud.google.com/access-approval/docs/supported-services",
  ),
  'enrollmentLevel?': type("'ENROLLMENT_LEVEL_UNSPECIFIED' | 'BLOCK_ALL'").describe(
    'The enrollment level of the service.',
  ),
}).describe('Represents the enrollment of a cloud resource into a specific service.')

export type EnrolledService = typeof EnrolledServiceSchema.infer

export const AccessApprovalSettingsSchema = type({
  'activeKeyVersion?': type('string').describe(
    'The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.',
  ),
  'ancestorHasActiveKeyVersion?': type('boolean').describe(
    'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).',
  ),
  'enrolledAncestor?': type('boolean').describe(
    'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).',
  ),
  'enrolledServices?': type(EnrolledServiceSchema)
    .array()
    .describe(
      'A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded. A maximum of 10 enrolled services will be enforced, to be expanded as the set of supported services is expanded.',
    ),
  'invalidKeyVersion?': type('boolean').describe(
    "Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.",
  ),
  'name?': type('string').describe(
    'The resource name of the settings. Format is one of: * "projects/{project}/accessApprovalSettings" * "folders/{folder}/accessApprovalSettings" * "organizations/{organization}/accessApprovalSettings"',
  ),
  'notificationEmails?': type('string[]').describe(
    'A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.',
  ),
}).describe('Settings on a Project/Folder/Organization related to Access Approval.')

export type AccessApprovalSettings = typeof AccessApprovalSettingsSchema.infer

export const AccessLocationsSchema = type({
  'principalOfficeCountry?': type('string').describe(
    'The "home office" location of the principal. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
  ),
  'principalPhysicalLocationCountry?': type('string').describe(
    'Physical location of the principal at the time of the access. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
  ),
}).describe('Home office and physical location of the principal.')

export type AccessLocations = typeof AccessLocationsSchema.infer

export const AccessReasonSchema = type({
  'detail?': type('string').describe(
    'More detail about certain reason types. See comments for each type above.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'CUSTOMER_INITIATED_SUPPORT' | 'GOOGLE_INITIATED_SERVICE' | 'GOOGLE_INITIATED_REVIEW' | 'THIRD_PARTY_DATA_REQUEST' | 'GOOGLE_RESPONSE_TO_PRODUCTION_ALERT'",
  ).describe('Type of access justification.'),
})

export type AccessReason = typeof AccessReasonSchema.infer

export const SignatureInfoSchema = type({
  'customerKmsKeyVersion?': type('string').describe(
    'The resource name of the customer CryptoKeyVersion used for signing.',
  ),
  'googlePublicKeyPem?': type('string').describe(
    'The public key for the Google default signing, encoded in PEM format. The signature was created using a private key which may be verified using this public key.',
  ),
  'signature?': type('string').describe('The digital signature.'),
}).describe('Information about the digital signature of the resource.')

export type SignatureInfo = typeof SignatureInfoSchema.infer

export const ApproveDecisionSchema = type({
  'approveTime?': type('string').describe('The time at which approval was granted.'),
  'autoApproved?': type('boolean').describe('True when the request has been auto-approved.'),
  'expireTime?': type('string').describe('The time at which the approval expires.'),
  'invalidateTime?': type('string').describe(
    'If set, denotes the timestamp at which the approval is invalidated.',
  ),
  'signatureInfo?': SignatureInfoSchema.describe(
    'The signature for the ApprovalRequest and details on how it was signed.',
  ),
}).describe('A decision that has been made to approve access to a resource.')

export type ApproveDecision = typeof ApproveDecisionSchema.infer

export const DismissDecisionSchema = type({
  'dismissTime?': type('string').describe('The time at which the approval request was dismissed.'),
  'implicit?': type('boolean').describe(
    'This field will be true if the ApprovalRequest was implicitly dismissed due to inaction by the access approval approvers (the request is not acted on by the approvers before the exiration time).',
  ),
}).describe('A decision that has been made to dismiss an approval request.')

export type DismissDecision = typeof DismissDecisionSchema.infer

export const ResourcePropertiesSchema = type({
  'excludesDescendants?': type('boolean').describe(
    'Whether an approval will exclude the descendants of the resource being requested.',
  ),
}).describe('The properties associated with the resource of the request.')

export type ResourceProperties = typeof ResourcePropertiesSchema.infer

export const ApprovalRequestSchema = type({
  'approve?': ApproveDecisionSchema.describe('Access was approved.'),
  'dismiss?': DismissDecisionSchema.describe('The request was dismissed.'),
  'name?': type('string').describe(
    'The resource name of the request. Format is "{projects|folders|organizations}/{id}/approvalRequests/{approval_request}".',
  ),
  'requestTime?': type('string').describe('The time at which approval was requested.'),
  'requestedExpiration?': type('string').describe(
    'The requested expiration for the approval. If the request is approved, access will be granted from the time of approval until the expiration time.',
  ),
  'requestedLocations?': AccessLocationsSchema.describe(
    'The locations for which approval is being requested.',
  ),
  'requestedReason?': AccessReasonSchema.describe(
    'The justification for which approval is being requested.',
  ),
  'requestedResourceName?': type('string').describe(
    'The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.',
  ),
  'requestedResourceProperties?': ResourcePropertiesSchema.describe(
    'Properties related to the resource represented by requested_resource_name.',
  ),
}).describe('A request for the customer to approve access to a resource.')

export type ApprovalRequest = typeof ApprovalRequestSchema.infer

export const ApproveApprovalRequestMessageSchema = type({
  'expireTime?': type('string').describe('The expiration time of this approval.'),
}).describe('Request to approve an ApprovalRequest.')

export type ApproveApprovalRequestMessage = typeof ApproveApprovalRequestMessageSchema.infer

export const DismissApprovalRequestMessageSchema = type({}).describe(
  'Request to dismiss an approval request.',
)

export type DismissApprovalRequestMessage = typeof DismissApprovalRequestMessageSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const InvalidateApprovalRequestMessageSchema = type({}).describe(
  'Request to invalidate an existing approval.',
)

export type InvalidateApprovalRequestMessage = typeof InvalidateApprovalRequestMessageSchema.infer

export const ListApprovalRequestsResponseSchema = type({
  'approvalRequests?': type(ApprovalRequestSchema).array().describe('Approval request details.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more.',
  ),
}).describe('Response to listing of ApprovalRequest objects.')

export type ListApprovalRequestsResponse = typeof ListApprovalRequestsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApprovalRequestSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccessApprovalSettingsSchema['~standard'] },
  response: { '~standard': AccessApprovalSettingsSchema['~standard'] },
})

export const postV1NameApproveHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApproveApprovalRequestMessageSchema['~standard'] },
  response: { '~standard': ApprovalRequestSchema['~standard'] },
})

export const postV1NameDismissHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DismissApprovalRequestMessageSchema['~standard'] },
  response: { '~standard': ApprovalRequestSchema['~standard'] },
})

export const postV1NameInvalidateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InvalidateApprovalRequestMessageSchema['~standard'] },
  response: { '~standard': ApprovalRequestSchema['~standard'] },
})

export const getV1ParentApprovalRequestsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListApprovalRequestsResponseSchema['~standard'] },
})
