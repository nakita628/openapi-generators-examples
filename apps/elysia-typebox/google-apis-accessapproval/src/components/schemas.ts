import { t } from 'elysia'

export const AccessApprovalServiceAccountSchema = t.Object(
  {
    accountEmail: t.Optional(t.String({ description: 'Email address of the service account.' })),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the Access Approval service account. Format is one of: * "projects/{project}/serviceAccount" * "folders/{folder}/serviceAccount" * "organizations/{organization}/serviceAccount"',
      }),
    ),
  },
  { description: 'Access Approval service account related to a project/folder/organization.' },
)

export const EnrolledServiceSchema = t.Object(
  {
    cloudProduct: t.Optional(
      t.String({
        description:
          "The product for which Access Approval will be enrolled. Allowed values are listed below (case-sensitive): * all * GA * App Engine * Artifact Registry * BigQuery * Certificate Authority Service * Cloud Bigtable * Cloud Key Management Service * Compute Engine * Cloud Composer * Cloud Dataflow * Cloud Dataproc * Cloud DLP * Cloud EKM * Cloud Firestore * Cloud HSM * Cloud Identity and Access Management * Cloud Logging * Cloud NAT * Cloud Pub/Sub * Cloud Spanner * Cloud SQL * Cloud Storage * Google Kubernetes Engine * Organization Policy Serivice * Persistent Disk * Resource Manager * Secret Manager * Speaker ID Note: These values are supported as input for legacy purposes, but will not be returned from the API. * all * ga-only * appengine.googleapis.com * artifactregistry.googleapis.com * bigquery.googleapis.com * bigtable.googleapis.com * container.googleapis.com * cloudkms.googleapis.com * cloudresourcemanager.googleapis.com * cloudsql.googleapis.com * compute.googleapis.com * dataflow.googleapis.com * dataproc.googleapis.com * dlp.googleapis.com * iam.googleapis.com * logging.googleapis.com * orgpolicy.googleapis.com * pubsub.googleapis.com * spanner.googleapis.com * secretmanager.googleapis.com * speakerid.googleapis.com * storage.googleapis.com Calls to UpdateAccessApprovalSettings using 'all' or any of the XXX.googleapis.com will be translated to the associated product name ('all', 'App Engine', etc.). Note: 'all' will enroll the resource in all products supported at both 'GA' and 'Preview' levels. More information about levels of support is available at https://cloud.google.com/access-approval/docs/supported-services",
      }),
    ),
    enrollmentLevel: t.Optional(
      t.UnionEnum(['ENROLLMENT_LEVEL_UNSPECIFIED', 'BLOCK_ALL'], {
        description: 'The enrollment level of the service.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents the enrollment of a cloud resource into a specific service.' },
)

export const AccessApprovalSettingsSchema = t.Object(
  {
    activeKeyVersion: t.Optional(
      t.String({
        description:
          'The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.',
      }),
    ),
    ancestorHasActiveKeyVersion: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).',
        readOnly: true,
      }),
    ),
    enrolledAncestor: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).',
        readOnly: true,
      }),
    ),
    enrolledServices: t.Optional(
      t.Array(EnrolledServiceSchema, {
        description:
          'A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded. A maximum of 10 enrolled services will be enforced, to be expanded as the set of supported services is expanded.',
      }),
    ),
    invalidKeyVersion: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.",
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the settings. Format is one of: * "projects/{project}/accessApprovalSettings" * "folders/{folder}/accessApprovalSettings" * "organizations/{organization}/accessApprovalSettings"',
      }),
    ),
    notificationEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.',
      }),
    ),
  },
  { description: 'Settings on a Project/Folder/Organization related to Access Approval.' },
)

export const AccessLocationsSchema = t.Object(
  {
    principalOfficeCountry: t.Optional(
      t.String({
        description:
          'The "home office" location of the principal. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
      }),
    ),
    principalPhysicalLocationCountry: t.Optional(
      t.String({
        description:
          'Physical location of the principal at the time of the access. A two-letter country code (ISO 3166-1 alpha-2), such as "US", "DE" or "GB" or a region code. In some limited situations Google systems may refer refer to a region code instead of a country code. Possible Region Codes: * ASI: Asia * EUR: Europe * OCE: Oceania * AFR: Africa * NAM: North America * SAM: South America * ANT: Antarctica * ANY: Any location',
      }),
    ),
  },
  { description: 'Home office and physical location of the principal.' },
)

export const AccessReasonSchema = t.Object({
  detail: t.Optional(
    t.String({
      description: 'More detail about certain reason types. See comments for each type above.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'TYPE_UNSPECIFIED',
        'CUSTOMER_INITIATED_SUPPORT',
        'GOOGLE_INITIATED_SERVICE',
        'GOOGLE_INITIATED_REVIEW',
        'THIRD_PARTY_DATA_REQUEST',
        'GOOGLE_RESPONSE_TO_PRODUCTION_ALERT',
      ],
      { description: 'Type of access justification.', default: undefined },
    ),
  ),
})

export const SignatureInfoSchema = t.Object(
  {
    customerKmsKeyVersion: t.Optional(
      t.String({
        description: 'The resource name of the customer CryptoKeyVersion used for signing.',
      }),
    ),
    googlePublicKeyPem: t.Optional(
      t.String({
        description:
          'The public key for the Google default signing, encoded in PEM format. The signature was created using a private key which may be verified using this public key.',
      }),
    ),
    signature: t.Optional(t.String({ format: 'byte', description: 'The digital signature.' })),
  },
  { description: 'Information about the digital signature of the resource.' },
)

export const ApproveDecisionSchema = t.Object(
  {
    approveTime: t.Optional(t.String({ description: 'The time at which approval was granted.' })),
    autoApproved: t.Optional(
      t.Boolean({ description: 'True when the request has been auto-approved.' }),
    ),
    expireTime: t.Optional(t.String({ description: 'The time at which the approval expires.' })),
    invalidateTime: t.Optional(
      t.String({
        description: 'If set, denotes the timestamp at which the approval is invalidated.',
      }),
    ),
    signatureInfo: t.Optional(SignatureInfoSchema),
  },
  { description: 'A decision that has been made to approve access to a resource.' },
)

export const DismissDecisionSchema = t.Object(
  {
    dismissTime: t.Optional(
      t.String({ description: 'The time at which the approval request was dismissed.' }),
    ),
    implicit: t.Optional(
      t.Boolean({
        description:
          'This field will be true if the ApprovalRequest was implicitly dismissed due to inaction by the access approval approvers (the request is not acted on by the approvers before the exiration time).',
      }),
    ),
  },
  { description: 'A decision that has been made to dismiss an approval request.' },
)

export const ResourcePropertiesSchema = t.Object(
  {
    excludesDescendants: t.Optional(
      t.Boolean({
        description:
          'Whether an approval will exclude the descendants of the resource being requested.',
      }),
    ),
  },
  { description: 'The properties associated with the resource of the request.' },
)

export const ApprovalRequestSchema = t.Object(
  {
    approve: t.Optional(ApproveDecisionSchema),
    dismiss: t.Optional(DismissDecisionSchema),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the request. Format is "{projects|folders|organizations}/{id}/approvalRequests/{approval_request}".',
      }),
    ),
    requestTime: t.Optional(t.String({ description: 'The time at which approval was requested.' })),
    requestedExpiration: t.Optional(
      t.String({
        description:
          'The requested expiration for the approval. If the request is approved, access will be granted from the time of approval until the expiration time.',
      }),
    ),
    requestedLocations: t.Optional(AccessLocationsSchema),
    requestedReason: t.Optional(AccessReasonSchema),
    requestedResourceName: t.Optional(
      t.String({
        description:
          'The resource for which approval is being requested. The format of the resource name is defined at https://cloud.google.com/apis/design/resource_names. The resource name here may either be a "full" resource name (e.g. "//library.googleapis.com/shelves/shelf1/books/book2") or a "relative" resource name (e.g. "shelves/shelf1/books/book2") as described in the resource name specification.',
      }),
    ),
    requestedResourceProperties: t.Optional(ResourcePropertiesSchema),
  },
  { description: 'A request for the customer to approve access to a resource.' },
)

export const ApproveApprovalRequestMessageSchema = t.Object(
  { expireTime: t.Optional(t.String({ description: 'The expiration time of this approval.' })) },
  { description: 'Request to approve an ApprovalRequest.' },
)

export const DismissApprovalRequestMessageSchema = t.Object(
  {},
  { description: 'Request to dismiss an approval request.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const InvalidateApprovalRequestMessageSchema = t.Object(
  {},
  { description: 'Request to invalidate an existing approval.' },
)

export const ListApprovalRequestsResponseSchema = t.Object(
  {
    approvalRequests: t.Optional(
      t.Array(ApprovalRequestSchema, { description: 'Approval request details.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'Token to retrieve the next page of results, or empty if there are no more.',
      }),
    ),
  },
  { description: 'Response to listing of ApprovalRequest objects.' },
)
