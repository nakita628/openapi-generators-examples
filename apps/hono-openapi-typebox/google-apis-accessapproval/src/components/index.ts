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

export const AccessApprovalServiceAccountSchema = Type.Object(
  {
    accountEmail: Type.Optional(
      Type.String({ description: 'Email address of the service account.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the Access Approval service account. Format is one of: * "projects/{project}/serviceAccount" * "folders/{folder}/serviceAccount" * "organizations/{organization}/serviceAccount"',
      }),
    ),
  },
  {
    ref: 'AccessApprovalServiceAccount',
    description: 'Access Approval service account related to a project/folder/organization.',
  },
)

export type AccessApprovalServiceAccount = Static<typeof AccessApprovalServiceAccountSchema>

export const EnrolledServiceSchema = Type.Object(
  {
    cloudProduct: Type.Optional(
      Type.String({
        description:
          "The product for which Access Approval will be enrolled. Allowed values are listed below (case-sensitive): * all * GA * App Engine * Artifact Registry * BigQuery * Certificate Authority Service * Cloud Bigtable * Cloud Key Management Service * Compute Engine * Cloud Composer * Cloud Dataflow * Cloud Dataproc * Cloud DLP * Cloud EKM * Cloud Firestore * Cloud HSM * Cloud Identity and Access Management * Cloud Logging * Cloud NAT * Cloud Pub/Sub * Cloud Spanner * Cloud SQL * Cloud Storage * Google Kubernetes Engine * Organization Policy Serivice * Persistent Disk * Resource Manager * Secret Manager * Speaker ID Note: These values are supported as input for legacy purposes, but will not be returned from the API. * all * ga-only * appengine.googleapis.com * artifactregistry.googleapis.com * bigquery.googleapis.com * bigtable.googleapis.com * container.googleapis.com * cloudkms.googleapis.com * cloudresourcemanager.googleapis.com * cloudsql.googleapis.com * compute.googleapis.com * dataflow.googleapis.com * dataproc.googleapis.com * dlp.googleapis.com * iam.googleapis.com * logging.googleapis.com * orgpolicy.googleapis.com * pubsub.googleapis.com * spanner.googleapis.com * secretmanager.googleapis.com * speakerid.googleapis.com * storage.googleapis.com Calls to UpdateAccessApprovalSettings using 'all' or any of the XXX.googleapis.com will be translated to the associated product name ('all', 'App Engine', etc.). Note: 'all' will enroll the resource in all products supported at both 'GA' and 'Preview' levels. More information about levels of support is available at https://cloud.google.com/access-approval/docs/supported-services",
      }),
    ),
    enrollmentLevel: Type.Optional(
      Type.Union([Type.Literal('ENROLLMENT_LEVEL_UNSPECIFIED'), Type.Literal('BLOCK_ALL')], {
        description: 'The enrollment level of the service.',
      }),
    ),
  },
  {
    ref: 'EnrolledService',
    description: 'Represents the enrollment of a cloud resource into a specific service.',
  },
)

export type EnrolledService = Static<typeof EnrolledServiceSchema>

export const AccessApprovalSettingsSchema = Type.Object(
  {
    activeKeyVersion: Type.Optional(
      Type.String({
        description:
          'The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.',
      }),
    ),
    ancestorHasActiveKeyVersion: Type.Optional(
      Type.Boolean({
        description:
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).',
        readOnly: true,
      }),
    ),
    enrolledAncestor: Type.Optional(
      Type.Boolean({
        description:
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).',
        readOnly: true,
      }),
    ),
    enrolledServices: Type.Optional(
      Type.Array(EnrolledServiceSchema, {
        description:
          'A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded. A maximum of 10 enrolled services will be enforced, to be expanded as the set of supported services is expanded.',
      }),
    ),
    invalidKeyVersion: Type.Optional(
      Type.Boolean({
        description:
          "Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the settings. Format is one of: * "projects/{project}/accessApprovalSettings" * "folders/{folder}/accessApprovalSettings" * "organizations/{organization}/accessApprovalSettings"',
      }),
    ),
    notificationEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.',
      }),
    ),
  },
  {
    ref: 'AccessApprovalSettings',
    description: 'Settings on a Project/Folder/Organization related to Access Approval.',
  },
)

export type AccessApprovalSettings = Static<typeof AccessApprovalSettingsSchema>

export const AccessLocationsSchema = Type.Object(
  {
    principalOfficeCountry: Type.Optional(
      Type.String({
        description:
          'The "home office" location of the principal. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
      }),
    ),
    principalPhysicalLocationCountry: Type.Optional(
      Type.String({
        description:
          'Physical location of the principal at the time of the access. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
      }),
    ),
  },
  { ref: 'AccessLocations', description: 'Home office and physical location of the principal.' },
)

export type AccessLocations = Static<typeof AccessLocationsSchema>

export const AccessReasonSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'More detail about certain reason types. See comments for each type above.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('CUSTOMER_INITIATED_SUPPORT'),
          Type.Literal('GOOGLE_INITIATED_SERVICE'),
          Type.Literal('GOOGLE_INITIATED_REVIEW'),
          Type.Literal('THIRD_PARTY_DATA_REQUEST'),
          Type.Literal('GOOGLE_RESPONSE_TO_PRODUCTION_ALERT'),
        ],
        { description: 'Type of access justification.' },
      ),
    ),
  },
  { ref: 'AccessReason' },
)

export type AccessReason = Static<typeof AccessReasonSchema>

export const SignatureInfoSchema = Type.Object(
  {
    customerKmsKeyVersion: Type.Optional(
      Type.String({
        description: 'The resource name of the customer CryptoKeyVersion used for signing.',
      }),
    ),
    googlePublicKeyPem: Type.Optional(
      Type.String({
        description:
          'The public key for the Google default signing, encoded in PEM format. The signature was created using a private key which may be verified using this public key.',
      }),
    ),
    signature: Type.Optional(Type.String({ description: 'The digital signature.' })),
  },
  { ref: 'SignatureInfo', description: 'Information about the digital signature of the resource.' },
)

export type SignatureInfo = Static<typeof SignatureInfoSchema>

export const ApproveDecisionSchema = Type.Object(
  {
    approveTime: Type.Optional(
      Type.String({ description: 'The time at which approval was granted.' }),
    ),
    autoApproved: Type.Optional(
      Type.Boolean({ description: 'True when the request has been auto-approved.' }),
    ),
    expireTime: Type.Optional(
      Type.String({ description: 'The time at which the approval expires.' }),
    ),
    invalidateTime: Type.Optional(
      Type.String({
        description: 'If set, denotes the timestamp at which the approval is invalidated.',
      }),
    ),
    signatureInfo: Type.Optional(SignatureInfoSchema),
  },
  {
    ref: 'ApproveDecision',
    description: 'A decision that has been made to approve access to a resource.',
  },
)

export type ApproveDecision = Static<typeof ApproveDecisionSchema>

export const DismissDecisionSchema = Type.Object(
  {
    dismissTime: Type.Optional(
      Type.String({ description: 'The time at which the approval request was dismissed.' }),
    ),
    implicit: Type.Optional(
      Type.Boolean({
        description:
          'This field will be true if the ApprovalRequest was implicitly dismissed due to inaction by the access approval approvers (the request is not acted on by the approvers before the exiration time).',
      }),
    ),
  },
  {
    ref: 'DismissDecision',
    description: 'A decision that has been made to dismiss an approval request.',
  },
)

export type DismissDecision = Static<typeof DismissDecisionSchema>

export const ResourcePropertiesSchema = Type.Object(
  {
    excludesDescendants: Type.Optional(
      Type.Boolean({
        description:
          'Whether an approval will exclude the descendants of the resource being requested.',
      }),
    ),
  },
  {
    ref: 'ResourceProperties',
    description: 'The properties associated with the resource of the request.',
  },
)

export type ResourceProperties = Static<typeof ResourcePropertiesSchema>

export const ApprovalRequestSchema = Type.Object(
  {
    approve: Type.Optional(ApproveDecisionSchema),
    dismiss: Type.Optional(DismissDecisionSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the request. Format is "{projects|folders|organizations}/{id}/approvalRequests/{approval_request}".',
      }),
    ),
    requestTime: Type.Optional(
      Type.String({ description: 'The time at which approval was requested.' }),
    ),
    requestedExpiration: Type.Optional(
      Type.String({
        description:
          'The requested expiration for the approval. If the request is approved, access will be granted from the time of approval until the expiration time.',
      }),
    ),
    requestedLocations: Type.Optional(AccessLocationsSchema),
    requestedReason: Type.Optional(AccessReasonSchema),
    requestedResourceName: Type.Optional(
      Type.String({
        description:
          'The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.',
      }),
    ),
    requestedResourceProperties: Type.Optional(ResourcePropertiesSchema),
  },
  {
    ref: 'ApprovalRequest',
    description: 'A request for the customer to approve access to a resource.',
  },
)

export type ApprovalRequest = Static<typeof ApprovalRequestSchema>

export const ApproveApprovalRequestMessageSchema = Type.Object(
  {
    expireTime: Type.Optional(
      Type.String({ description: 'The expiration time of this approval.' }),
    ),
  },
  { ref: 'ApproveApprovalRequestMessage', description: 'Request to approve an ApprovalRequest.' },
)

export type ApproveApprovalRequestMessage = Static<typeof ApproveApprovalRequestMessageSchema>

export const DismissApprovalRequestMessageSchema = Type.Object(
  {},
  { ref: 'DismissApprovalRequestMessage', description: 'Request to dismiss an approval request.' },
)

export type DismissApprovalRequestMessage = Static<typeof DismissApprovalRequestMessageSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const InvalidateApprovalRequestMessageSchema = Type.Object(
  {},
  {
    ref: 'InvalidateApprovalRequestMessage',
    description: 'Request to invalidate an existing approval.',
  },
)

export type InvalidateApprovalRequestMessage = Static<typeof InvalidateApprovalRequestMessageSchema>

export const ListApprovalRequestsResponseSchema = Type.Object(
  {
    approvalRequests: Type.Optional(
      Type.Array(ApprovalRequestSchema, { description: 'Approval request details.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'Token to retrieve the next page of results, or empty if there are no more.',
      }),
    ),
  },
  {
    ref: 'ListApprovalRequestsResponse',
    description: 'Response to listing of ApprovalRequest objects.',
  },
)

export type ListApprovalRequestsResponse = Static<typeof ListApprovalRequestsResponseSchema>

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
