import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessApprovalServiceAccountSchema = z
  .object({
    accountEmail: z
      .string()
      .meta({ description: 'Email address of the service account.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the Access Approval service account. Format is one of: * "projects/{project}/serviceAccount" * "folders/{folder}/serviceAccount" * "organizations/{organization}/serviceAccount"',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Access Approval service account related to a project/folder/organization.',
  })

export type AccessApprovalServiceAccount = z.infer<typeof AccessApprovalServiceAccountSchema>

export const EnrolledServiceSchema = z
  .object({
    cloudProduct: z
      .string()
      .meta({
        description:
          "The product for which Access Approval will be enrolled. Allowed values are listed below (case-sensitive): * all * GA * App Engine * Artifact Registry * BigQuery * Certificate Authority Service * Cloud Bigtable * Cloud Key Management Service * Compute Engine * Cloud Composer * Cloud Dataflow * Cloud Dataproc * Cloud DLP * Cloud EKM * Cloud Firestore * Cloud HSM * Cloud Identity and Access Management * Cloud Logging * Cloud NAT * Cloud Pub/Sub * Cloud Spanner * Cloud SQL * Cloud Storage * Google Kubernetes Engine * Organization Policy Serivice * Persistent Disk * Resource Manager * Secret Manager * Speaker ID Note: These values are supported as input for legacy purposes, but will not be returned from the API. * all * ga-only * appengine.googleapis.com * artifactregistry.googleapis.com * bigquery.googleapis.com * bigtable.googleapis.com * container.googleapis.com * cloudkms.googleapis.com * cloudresourcemanager.googleapis.com * cloudsql.googleapis.com * compute.googleapis.com * dataflow.googleapis.com * dataproc.googleapis.com * dlp.googleapis.com * iam.googleapis.com * logging.googleapis.com * orgpolicy.googleapis.com * pubsub.googleapis.com * spanner.googleapis.com * secretmanager.googleapis.com * speakerid.googleapis.com * storage.googleapis.com Calls to UpdateAccessApprovalSettings using 'all' or any of the XXX.googleapis.com will be translated to the associated product name ('all', 'App Engine', etc.). Note: 'all' will enroll the resource in all products supported at both 'GA' and 'Preview' levels. More information about levels of support is available at https://cloud.google.com/access-approval/docs/supported-services",
      })
      .exactOptional(),
    enrollmentLevel: z
      .enum(['ENROLLMENT_LEVEL_UNSPECIFIED', 'BLOCK_ALL'])
      .meta({ description: 'The enrollment level of the service.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the enrollment of a cloud resource into a specific service.' })

export type EnrolledService = z.infer<typeof EnrolledServiceSchema>

export const AccessApprovalSettingsSchema = z
  .object({
    activeKeyVersion: z
      .string()
      .meta({
        description:
          'The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.',
      })
      .exactOptional(),
    ancestorHasActiveKeyVersion: z
      .boolean()
      .meta({
        description:
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).',
        readOnly: true,
      })
      .exactOptional(),
    enrolledAncestor: z
      .boolean()
      .meta({
        description:
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).',
        readOnly: true,
      })
      .exactOptional(),
    enrolledServices: z
      .array(EnrolledServiceSchema)
      .meta({
        description:
          'A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded. A maximum of 10 enrolled services will be enforced, to be expanded as the set of supported services is expanded.',
      })
      .exactOptional(),
    invalidKeyVersion: z
      .boolean()
      .meta({
        description:
          "Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the settings. Format is one of: * "projects/{project}/accessApprovalSettings" * "folders/{folder}/accessApprovalSettings" * "organizations/{organization}/accessApprovalSettings"',
      })
      .exactOptional(),
    notificationEmails: z
      .array(z.string())
      .meta({
        description:
          'A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings on a Project/Folder/Organization related to Access Approval.' })

export type AccessApprovalSettings = z.infer<typeof AccessApprovalSettingsSchema>

export const AccessLocationsSchema = z
  .object({
    principalOfficeCountry: z
      .string()
      .meta({
        description:
          'The "home office" location of the principal. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
      })
      .exactOptional(),
    principalPhysicalLocationCountry: z
      .string()
      .meta({
        description:
          'Physical location of the principal at the time of the access. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
      })
      .exactOptional(),
  })
  .meta({ description: 'Home office and physical location of the principal.' })

export type AccessLocations = z.infer<typeof AccessLocationsSchema>

export const AccessReasonSchema = z.object({
  detail: z
    .string()
    .meta({
      description: 'More detail about certain reason types. See comments for each type above.',
    })
    .exactOptional(),
  type: z
    .enum([
      'TYPE_UNSPECIFIED',
      'CUSTOMER_INITIATED_SUPPORT',
      'GOOGLE_INITIATED_SERVICE',
      'GOOGLE_INITIATED_REVIEW',
      'THIRD_PARTY_DATA_REQUEST',
      'GOOGLE_RESPONSE_TO_PRODUCTION_ALERT',
    ])
    .meta({ description: 'Type of access justification.' })
    .exactOptional(),
})

export type AccessReason = z.infer<typeof AccessReasonSchema>

export const SignatureInfoSchema = z
  .object({
    customerKmsKeyVersion: z
      .string()
      .meta({ description: 'The resource name of the customer CryptoKeyVersion used for signing.' })
      .exactOptional(),
    googlePublicKeyPem: z
      .string()
      .meta({
        description:
          'The public key for the Google default signing, encoded in PEM format. The signature was created using a private key which may be verified using this public key.',
      })
      .exactOptional(),
    signature: z.string().meta({ description: 'The digital signature.' }).exactOptional(),
  })
  .meta({ description: 'Information about the digital signature of the resource.' })

export type SignatureInfo = z.infer<typeof SignatureInfoSchema>

export const ApproveDecisionSchema = z
  .object({
    approveTime: z
      .string()
      .meta({ description: 'The time at which approval was granted.' })
      .exactOptional(),
    autoApproved: z
      .boolean()
      .meta({ description: 'True when the request has been auto-approved.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({ description: 'The time at which the approval expires.' })
      .exactOptional(),
    invalidateTime: z
      .string()
      .meta({ description: 'If set, denotes the timestamp at which the approval is invalidated.' })
      .exactOptional(),
    signatureInfo: SignatureInfoSchema.meta({
      description: 'The signature for the ApprovalRequest and details on how it was signed.',
    }).exactOptional(),
  })
  .meta({ description: 'A decision that has been made to approve access to a resource.' })

export type ApproveDecision = z.infer<typeof ApproveDecisionSchema>

export const DismissDecisionSchema = z
  .object({
    dismissTime: z
      .string()
      .meta({ description: 'The time at which the approval request was dismissed.' })
      .exactOptional(),
    implicit: z
      .boolean()
      .meta({
        description:
          'This field will be true if the ApprovalRequest was implicitly dismissed due to inaction by the access approval approvers (the request is not acted on by the approvers before the exiration time).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A decision that has been made to dismiss an approval request.' })

export type DismissDecision = z.infer<typeof DismissDecisionSchema>

export const ResourcePropertiesSchema = z
  .object({
    excludesDescendants: z
      .boolean()
      .meta({
        description:
          'Whether an approval will exclude the descendants of the resource being requested.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties associated with the resource of the request.' })

export type ResourceProperties = z.infer<typeof ResourcePropertiesSchema>

export const ApprovalRequestSchema = z
  .object({
    approve: ApproveDecisionSchema.meta({ description: 'Access was approved.' }).exactOptional(),
    dismiss: DismissDecisionSchema.meta({
      description: 'The request was dismissed.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the request. Format is "{projects|folders|organizations}/{id}/approvalRequests/{approval_request}".',
      })
      .exactOptional(),
    requestTime: z
      .string()
      .meta({ description: 'The time at which approval was requested.' })
      .exactOptional(),
    requestedExpiration: z
      .string()
      .meta({
        description:
          'The requested expiration for the approval. If the request is approved, access will be granted from the time of approval until the expiration time.',
      })
      .exactOptional(),
    requestedLocations: AccessLocationsSchema.meta({
      description: 'The locations for which approval is being requested.',
    }).exactOptional(),
    requestedReason: AccessReasonSchema.meta({
      description: 'The justification for which approval is being requested.',
    }).exactOptional(),
    requestedResourceName: z
      .string()
      .meta({
        description:
          'The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.',
      })
      .exactOptional(),
    requestedResourceProperties: ResourcePropertiesSchema.meta({
      description: 'Properties related to the resource represented by requested_resource_name.',
    }).exactOptional(),
  })
  .meta({ description: 'A request for the customer to approve access to a resource.' })

export type ApprovalRequest = z.infer<typeof ApprovalRequestSchema>

export const ApproveApprovalRequestMessageSchema = z
  .object({
    expireTime: z
      .string()
      .meta({ description: 'The expiration time of this approval.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to approve an ApprovalRequest.' })

export type ApproveApprovalRequestMessage = z.infer<typeof ApproveApprovalRequestMessageSchema>

export const DismissApprovalRequestMessageSchema = z
  .object({})
  .meta({ description: 'Request to dismiss an approval request.' })

export type DismissApprovalRequestMessage = z.infer<typeof DismissApprovalRequestMessageSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const InvalidateApprovalRequestMessageSchema = z
  .object({})
  .meta({ description: 'Request to invalidate an existing approval.' })

export type InvalidateApprovalRequestMessage = z.infer<
  typeof InvalidateApprovalRequestMessageSchema
>

export const ListApprovalRequestsResponseSchema = z
  .object({
    approvalRequests: z
      .array(ApprovalRequestSchema)
      .meta({ description: 'Approval request details.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'Token to retrieve the next page of results, or empty if there are no more.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to listing of ApprovalRequest objects.' })

export type ListApprovalRequestsResponse = z.infer<typeof ListApprovalRequestsResponseSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: ApprovalRequestSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
  }),
  json: AccessApprovalSettingsSchema,
  response: AccessApprovalSettingsSchema,
})

export const postV1NameApproveHandler = defineHandler({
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
  json: ApproveApprovalRequestMessageSchema,
  response: ApprovalRequestSchema,
})

export const postV1NameDismissHandler = defineHandler({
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
  json: DismissApprovalRequestMessageSchema,
  response: ApprovalRequestSchema,
})

export const postV1NameInvalidateHandler = defineHandler({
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
  json: InvalidateApprovalRequestMessageSchema,
  response: ApprovalRequestSchema,
})

export const getV1ParentApprovalRequestsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListApprovalRequestsResponseSchema,
})
