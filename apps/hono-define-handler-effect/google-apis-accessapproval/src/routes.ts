import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessApprovalServiceAccountSchema = Schema.Struct({
  accountEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the service account.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the Access Approval service account. Format is one of: * "projects/{project}/serviceAccount" * "folders/{folder}/serviceAccount" * "organizations/{organization}/serviceAccount"',
    }),
  ),
}).annotate({
  description: 'Access Approval service account related to a project/folder/organization.',
})

export type AccessApprovalServiceAccount = Schema.Schema.Type<
  typeof AccessApprovalServiceAccountSchema
>

export const EnrolledServiceSchema = Schema.Struct({
  cloudProduct: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The product for which Access Approval will be enrolled. Allowed values are listed below (case-sensitive): * all * GA * App Engine * Artifact Registry * BigQuery * Certificate Authority Service * Cloud Bigtable * Cloud Key Management Service * Compute Engine * Cloud Composer * Cloud Dataflow * Cloud Dataproc * Cloud DLP * Cloud EKM * Cloud Firestore * Cloud HSM * Cloud Identity and Access Management * Cloud Logging * Cloud NAT * Cloud Pub/Sub * Cloud Spanner * Cloud SQL * Cloud Storage * Google Kubernetes Engine * Organization Policy Serivice * Persistent Disk * Resource Manager * Secret Manager * Speaker ID Note: These values are supported as input for legacy purposes, but will not be returned from the API. * all * ga-only * appengine.googleapis.com * artifactregistry.googleapis.com * bigquery.googleapis.com * bigtable.googleapis.com * container.googleapis.com * cloudkms.googleapis.com * cloudresourcemanager.googleapis.com * cloudsql.googleapis.com * compute.googleapis.com * dataflow.googleapis.com * dataproc.googleapis.com * dlp.googleapis.com * iam.googleapis.com * logging.googleapis.com * orgpolicy.googleapis.com * pubsub.googleapis.com * spanner.googleapis.com * secretmanager.googleapis.com * speakerid.googleapis.com * storage.googleapis.com Calls to UpdateAccessApprovalSettings using 'all' or any of the XXX.googleapis.com will be translated to the associated product name ('all', 'App Engine', etc.). Note: 'all' will enroll the resource in all products supported at both 'GA' and 'Preview' levels. More information about levels of support is available at https://cloud.google.com/access-approval/docs/supported-services",
    }),
  ),
  enrollmentLevel: Schema.optionalKey(
    Schema.Literals(['ENROLLMENT_LEVEL_UNSPECIFIED', 'BLOCK_ALL']).annotate({
      description: 'The enrollment level of the service.',
    }),
  ),
}).annotate({
  description: 'Represents the enrollment of a cloud resource into a specific service.',
})

export type EnrolledService = Schema.Schema.Type<typeof EnrolledServiceSchema>

export const AccessApprovalSettingsSchema = Schema.Struct({
  activeKeyVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.',
    }),
  ),
  ancestorHasActiveKeyVersion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).',
      readOnly: true,
    }),
  ),
  enrolledAncestor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).',
      readOnly: true,
    }),
  ),
  enrolledServices: Schema.optionalKey(
    Schema.Array(EnrolledServiceSchema).annotate({
      description:
        'A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded. A maximum of 10 enrolled services will be enforced, to be expanded as the set of supported services is expanded.',
    }),
  ),
  invalidKeyVersion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the settings. Format is one of: * "projects/{project}/accessApprovalSettings" * "folders/{folder}/accessApprovalSettings" * "organizations/{organization}/accessApprovalSettings"',
    }),
  ),
  notificationEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.',
    }),
  ),
}).annotate({
  description: 'Settings on a Project/Folder/Organization related to Access Approval.',
})

export type AccessApprovalSettings = Schema.Schema.Type<typeof AccessApprovalSettingsSchema>

export const AccessLocationsSchema = Schema.Struct({
  principalOfficeCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "home office" location of the principal. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
    }),
  ),
  principalPhysicalLocationCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Physical location of the principal at the time of the access. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
    }),
  ),
}).annotate({ description: 'Home office and physical location of the principal.' })

export type AccessLocations = Schema.Schema.Type<typeof AccessLocationsSchema>

export const AccessReasonSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'More detail about certain reason types. See comments for each type above.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'CUSTOMER_INITIATED_SUPPORT',
      'GOOGLE_INITIATED_SERVICE',
      'GOOGLE_INITIATED_REVIEW',
      'THIRD_PARTY_DATA_REQUEST',
      'GOOGLE_RESPONSE_TO_PRODUCTION_ALERT',
    ]).annotate({ description: 'Type of access justification.' }),
  ),
})

export type AccessReason = Schema.Schema.Type<typeof AccessReasonSchema>

export const SignatureInfoSchema = Schema.Struct({
  customerKmsKeyVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name of the customer CryptoKeyVersion used for signing.',
    }),
  ),
  googlePublicKeyPem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The public key for the Google default signing, encoded in PEM format. The signature was created using a private key which may be verified using this public key.',
    }),
  ),
  signature: Schema.optionalKey(Schema.String.annotate({ description: 'The digital signature.' })),
}).annotate({ description: 'Information about the digital signature of the resource.' })

export type SignatureInfo = Schema.Schema.Type<typeof SignatureInfoSchema>

export const ApproveDecisionSchema = Schema.Struct({
  approveTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which approval was granted.' }),
  ),
  autoApproved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True when the request has been auto-approved.' }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the approval expires.' }),
  ),
  invalidateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, denotes the timestamp at which the approval is invalidated.',
    }),
  ),
  signatureInfo: Schema.optionalKey(
    SignatureInfoSchema.annotate({
      description: 'The signature for the ApprovalRequest and details on how it was signed.',
    }),
  ),
}).annotate({ description: 'A decision that has been made to approve access to a resource.' })

export type ApproveDecision = Schema.Schema.Type<typeof ApproveDecisionSchema>

export const DismissDecisionSchema = Schema.Struct({
  dismissTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the approval request was dismissed.',
    }),
  ),
  implicit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field will be true if the ApprovalRequest was implicitly dismissed due to inaction by the access approval approvers (the request is not acted on by the approvers before the exiration time).',
    }),
  ),
}).annotate({ description: 'A decision that has been made to dismiss an approval request.' })

export type DismissDecision = Schema.Schema.Type<typeof DismissDecisionSchema>

export const ResourcePropertiesSchema = Schema.Struct({
  excludesDescendants: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether an approval will exclude the descendants of the resource being requested.',
    }),
  ),
}).annotate({ description: 'The properties associated with the resource of the request.' })

export type ResourceProperties = Schema.Schema.Type<typeof ResourcePropertiesSchema>

export const ApprovalRequestSchema = Schema.Struct({
  approve: Schema.optionalKey(
    ApproveDecisionSchema.annotate({ description: 'Access was approved.' }),
  ),
  dismiss: Schema.optionalKey(
    DismissDecisionSchema.annotate({ description: 'The request was dismissed.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the request. Format is "{projects|folders|organizations}/{id}/approvalRequests/{approval_request}".',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which approval was requested.' }),
  ),
  requestedExpiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The requested expiration for the approval. If the request is approved, access will be granted from the time of approval until the expiration time.',
    }),
  ),
  requestedLocations: Schema.optionalKey(
    AccessLocationsSchema.annotate({
      description: 'The locations for which approval is being requested.',
    }),
  ),
  requestedReason: Schema.optionalKey(
    AccessReasonSchema.annotate({
      description: 'The justification for which approval is being requested.',
    }),
  ),
  requestedResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.',
    }),
  ),
  requestedResourceProperties: Schema.optionalKey(
    ResourcePropertiesSchema.annotate({
      description: 'Properties related to the resource represented by requested_resource_name.',
    }),
  ),
}).annotate({ description: 'A request for the customer to approve access to a resource.' })

export type ApprovalRequest = Schema.Schema.Type<typeof ApprovalRequestSchema>

export const ApproveApprovalRequestMessageSchema = Schema.Struct({
  expireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiration time of this approval.' }),
  ),
}).annotate({ description: 'Request to approve an ApprovalRequest.' })

export type ApproveApprovalRequestMessage = Schema.Schema.Type<
  typeof ApproveApprovalRequestMessageSchema
>

export const DismissApprovalRequestMessageSchema = Schema.Struct({}).annotate({
  description: 'Request to dismiss an approval request.',
})

export type DismissApprovalRequestMessage = Schema.Schema.Type<
  typeof DismissApprovalRequestMessageSchema
>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const InvalidateApprovalRequestMessageSchema = Schema.Struct({}).annotate({
  description: 'Request to invalidate an existing approval.',
})

export type InvalidateApprovalRequestMessage = Schema.Schema.Type<
  typeof InvalidateApprovalRequestMessageSchema
>

export const ListApprovalRequestsResponseSchema = Schema.Struct({
  approvalRequests: Schema.optionalKey(
    Schema.Array(ApprovalRequestSchema).annotate({ description: 'Approval request details.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token to retrieve the next page of results, or empty if there are no more.',
    }),
  ),
}).annotate({ description: 'Response to listing of ApprovalRequest objects.' })

export type ListApprovalRequestsResponse = Schema.Schema.Type<
  typeof ListApprovalRequestsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApprovalRequestSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccessApprovalSettingsSchema),
  response: Schema.toStandardSchemaV1(AccessApprovalSettingsSchema),
})

export const postV1NameApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApproveApprovalRequestMessageSchema),
  response: Schema.toStandardSchemaV1(ApprovalRequestSchema),
})

export const postV1NameDismissHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DismissApprovalRequestMessageSchema),
  response: Schema.toStandardSchemaV1(ApprovalRequestSchema),
})

export const postV1NameInvalidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvalidateApprovalRequestMessageSchema),
  response: Schema.toStandardSchemaV1(ApprovalRequestSchema),
})

export const getV1ParentApprovalRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListApprovalRequestsResponseSchema),
})
