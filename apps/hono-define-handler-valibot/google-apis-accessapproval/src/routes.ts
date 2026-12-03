import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessApprovalServiceAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountEmail: v.pipe(v.string(), v.description('Email address of the service account.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the Access Approval service account. Format is one of: * "projects/{project}/serviceAccount" * "folders/{folder}/serviceAccount" * "organizations/{organization}/serviceAccount"',
        ),
      ),
    }),
  ),
  v.description('Access Approval service account related to a project/folder/organization.'),
)

export type AccessApprovalServiceAccount = v.InferOutput<typeof AccessApprovalServiceAccountSchema>

export const EnrolledServiceSchema = v.pipe(
  v.partial(
    v.object({
      cloudProduct: v.pipe(
        v.string(),
        v.description(
          "The product for which Access Approval will be enrolled. Allowed values are listed below (case-sensitive): * all * GA * App Engine * Artifact Registry * BigQuery * Certificate Authority Service * Cloud Bigtable * Cloud Key Management Service * Compute Engine * Cloud Composer * Cloud Dataflow * Cloud Dataproc * Cloud DLP * Cloud EKM * Cloud Firestore * Cloud HSM * Cloud Identity and Access Management * Cloud Logging * Cloud NAT * Cloud Pub/Sub * Cloud Spanner * Cloud SQL * Cloud Storage * Google Kubernetes Engine * Organization Policy Serivice * Persistent Disk * Resource Manager * Secret Manager * Speaker ID Note: These values are supported as input for legacy purposes, but will not be returned from the API. * all * ga-only * appengine.googleapis.com * artifactregistry.googleapis.com * bigquery.googleapis.com * bigtable.googleapis.com * container.googleapis.com * cloudkms.googleapis.com * cloudresourcemanager.googleapis.com * cloudsql.googleapis.com * compute.googleapis.com * dataflow.googleapis.com * dataproc.googleapis.com * dlp.googleapis.com * iam.googleapis.com * logging.googleapis.com * orgpolicy.googleapis.com * pubsub.googleapis.com * spanner.googleapis.com * secretmanager.googleapis.com * speakerid.googleapis.com * storage.googleapis.com Calls to UpdateAccessApprovalSettings using 'all' or any of the XXX.googleapis.com will be translated to the associated product name ('all', 'App Engine', etc.). Note: 'all' will enroll the resource in all products supported at both 'GA' and 'Preview' levels. More information about levels of support is available at https://cloud.google.com/access-approval/docs/supported-services",
        ),
      ),
      enrollmentLevel: v.pipe(
        v.picklist(['ENROLLMENT_LEVEL_UNSPECIFIED', 'BLOCK_ALL']),
        v.description('The enrollment level of the service.'),
      ),
    }),
  ),
  v.description('Represents the enrollment of a cloud resource into a specific service.'),
)

export type EnrolledService = v.InferOutput<typeof EnrolledServiceSchema>

export const AccessApprovalSettingsSchema = v.pipe(
  v.partial(
    v.object({
      activeKeyVersion: v.pipe(
        v.string(),
        v.description(
          'The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.',
        ),
      ),
      ancestorHasActiveKeyVersion: v.pipe(
        v.boolean(),
        v.description(
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).',
        ),
        v.metadata({ readOnly: true }),
      ),
      enrolledAncestor: v.pipe(
        v.boolean(),
        v.description(
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).',
        ),
        v.metadata({ readOnly: true }),
      ),
      enrolledServices: v.pipe(
        v.array(EnrolledServiceSchema),
        v.description(
          'A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded. A maximum of 10 enrolled services will be enforced, to be expanded as the set of supported services is expanded.',
        ),
      ),
      invalidKeyVersion: v.pipe(
        v.boolean(),
        v.description(
          "Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the settings. Format is one of: * "projects/{project}/accessApprovalSettings" * "folders/{folder}/accessApprovalSettings" * "organizations/{organization}/accessApprovalSettings"',
        ),
      ),
      notificationEmails: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.',
        ),
      ),
    }),
  ),
  v.description('Settings on a Project/Folder/Organization related to Access Approval.'),
)

export type AccessApprovalSettings = v.InferOutput<typeof AccessApprovalSettingsSchema>

export const AccessLocationsSchema = v.pipe(
  v.partial(
    v.object({
      principalOfficeCountry: v.pipe(
        v.string(),
        v.description(
          'The "home office" location of the principal. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
        ),
      ),
      principalPhysicalLocationCountry: v.pipe(
        v.string(),
        v.description(
          'Physical location of the principal at the time of the access. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
        ),
      ),
    }),
  ),
  v.description('Home office and physical location of the principal.'),
)

export type AccessLocations = v.InferOutput<typeof AccessLocationsSchema>

export const AccessReasonSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('More detail about certain reason types. See comments for each type above.'),
    ),
    type: v.pipe(
      v.picklist([
        'TYPE_UNSPECIFIED',
        'CUSTOMER_INITIATED_SUPPORT',
        'GOOGLE_INITIATED_SERVICE',
        'GOOGLE_INITIATED_REVIEW',
        'THIRD_PARTY_DATA_REQUEST',
        'GOOGLE_RESPONSE_TO_PRODUCTION_ALERT',
      ]),
      v.description('Type of access justification.'),
    ),
  }),
)

export type AccessReason = v.InferOutput<typeof AccessReasonSchema>

export const SignatureInfoSchema = v.pipe(
  v.partial(
    v.object({
      customerKmsKeyVersion: v.pipe(
        v.string(),
        v.description('The resource name of the customer CryptoKeyVersion used for signing.'),
      ),
      googlePublicKeyPem: v.pipe(
        v.string(),
        v.description(
          'The public key for the Google default signing, encoded in PEM format. The signature was created using a private key which may be verified using this public key.',
        ),
      ),
      signature: v.pipe(v.string(), v.description('The digital signature.')),
    }),
  ),
  v.description('Information about the digital signature of the resource.'),
)

export type SignatureInfo = v.InferOutput<typeof SignatureInfoSchema>

export const ApproveDecisionSchema = v.pipe(
  v.partial(
    v.object({
      approveTime: v.pipe(v.string(), v.description('The time at which approval was granted.')),
      autoApproved: v.pipe(
        v.boolean(),
        v.description('True when the request has been auto-approved.'),
      ),
      expireTime: v.pipe(v.string(), v.description('The time at which the approval expires.')),
      invalidateTime: v.pipe(
        v.string(),
        v.description('If set, denotes the timestamp at which the approval is invalidated.'),
      ),
      signatureInfo: v.pipe(
        SignatureInfoSchema,
        v.description('The signature for the ApprovalRequest and details on how it was signed.'),
      ),
    }),
  ),
  v.description('A decision that has been made to approve access to a resource.'),
)

export type ApproveDecision = v.InferOutput<typeof ApproveDecisionSchema>

export const DismissDecisionSchema = v.pipe(
  v.partial(
    v.object({
      dismissTime: v.pipe(
        v.string(),
        v.description('The time at which the approval request was dismissed.'),
      ),
      implicit: v.pipe(
        v.boolean(),
        v.description(
          'This field will be true if the ApprovalRequest was implicitly dismissed due to inaction by the access approval approvers (the request is not acted on by the approvers before the exiration time).',
        ),
      ),
    }),
  ),
  v.description('A decision that has been made to dismiss an approval request.'),
)

export type DismissDecision = v.InferOutput<typeof DismissDecisionSchema>

export const ResourcePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      excludesDescendants: v.pipe(
        v.boolean(),
        v.description(
          'Whether an approval will exclude the descendants of the resource being requested.',
        ),
      ),
    }),
  ),
  v.description('The properties associated with the resource of the request.'),
)

export type ResourceProperties = v.InferOutput<typeof ResourcePropertiesSchema>

export const ApprovalRequestSchema = v.pipe(
  v.partial(
    v.object({
      approve: v.pipe(ApproveDecisionSchema, v.description('Access was approved.')),
      dismiss: v.pipe(DismissDecisionSchema, v.description('The request was dismissed.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the request. Format is "{projects|folders|organizations}/{id}/approvalRequests/{approval_request}".',
        ),
      ),
      requestTime: v.pipe(v.string(), v.description('The time at which approval was requested.')),
      requestedExpiration: v.pipe(
        v.string(),
        v.description(
          'The requested expiration for the approval. If the request is approved, access will be granted from the time of approval until the expiration time.',
        ),
      ),
      requestedLocations: v.pipe(
        AccessLocationsSchema,
        v.description('The locations for which approval is being requested.'),
      ),
      requestedReason: v.pipe(
        AccessReasonSchema,
        v.description('The justification for which approval is being requested.'),
      ),
      requestedResourceName: v.pipe(
        v.string(),
        v.description(
          'The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.',
        ),
      ),
      requestedResourceProperties: v.pipe(
        ResourcePropertiesSchema,
        v.description('Properties related to the resource represented by requested_resource_name.'),
      ),
    }),
  ),
  v.description('A request for the customer to approve access to a resource.'),
)

export type ApprovalRequest = v.InferOutput<typeof ApprovalRequestSchema>

export const ApproveApprovalRequestMessageSchema = v.pipe(
  v.partial(
    v.object({
      expireTime: v.pipe(v.string(), v.description('The expiration time of this approval.')),
    }),
  ),
  v.description('Request to approve an ApprovalRequest.'),
)

export type ApproveApprovalRequestMessage = v.InferOutput<
  typeof ApproveApprovalRequestMessageSchema
>

export const DismissApprovalRequestMessageSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to dismiss an approval request.'),
)

export type DismissApprovalRequestMessage = v.InferOutput<
  typeof DismissApprovalRequestMessageSchema
>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const InvalidateApprovalRequestMessageSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to invalidate an existing approval.'),
)

export type InvalidateApprovalRequestMessage = v.InferOutput<
  typeof InvalidateApprovalRequestMessageSchema
>

export const ListApprovalRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      approvalRequests: v.pipe(
        v.array(ApprovalRequestSchema),
        v.description('Approval request details.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token to retrieve the next page of results, or empty if there are no more.'),
      ),
    }),
  ),
  v.description('Response to listing of ApprovalRequest objects.'),
)

export type ListApprovalRequestsResponse = v.InferOutput<typeof ListApprovalRequestsResponseSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: ApprovalRequestSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
    }),
  ),
  json: AccessApprovalSettingsSchema,
  response: AccessApprovalSettingsSchema,
})

export const postV1NameApproveHandler = defineHandler({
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
  json: ApproveApprovalRequestMessageSchema,
  response: ApprovalRequestSchema,
})

export const postV1NameDismissHandler = defineHandler({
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
  json: DismissApprovalRequestMessageSchema,
  response: ApprovalRequestSchema,
})

export const postV1NameInvalidateHandler = defineHandler({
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
  json: InvalidateApprovalRequestMessageSchema,
  response: ApprovalRequestSchema,
})

export const getV1ParentApprovalRequestsHandler = defineHandler({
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
  response: ListApprovalRequestsResponseSchema,
})
