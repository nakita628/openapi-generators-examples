import { t } from 'elysia'

export const AddIdpCredentialOperationMetadataSchema = t.Object(
  {},
  { description: 'LRO response metadata for InboundSamlSsoProfilesService.AddIdpCredential.' },
)

export const AddIdpCredentialRequestSchema = t.Object(
  {
    pemData: t.Optional(
      t.String({
        description:
          'PEM encoded x509 certificate containing the public key for verifying IdP signatures.',
      }),
    ),
  },
  {
    description:
      'The request for creating an IdpCredential with its associated payload. An InboundSamlSsoProfile can own up to 2 credentials.',
  },
)

export const AndroidAttributesSchema = t.Object(
  {
    enabledUnknownSources: t.Optional(
      t.Boolean({
        description: 'Whether applications from unknown sources can be installed on device.',
      }),
    ),
    ownerProfileAccount: t.Optional(
      t.Boolean({
        description:
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
      }),
    ),
    ownershipPrivilege: t.Optional(
      t.UnionEnum(
        [
          'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
          'DEVICE_ADMINISTRATOR',
          'PROFILE_OWNER',
          'DEVICE_OWNER',
        ],
        { description: 'Ownership privileges on device.', default: undefined },
      ),
    ),
    supportsWorkProfile: t.Optional(
      t.Boolean({
        description:
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
      }),
    ),
  },
  { description: 'Resource representing the Android specific attributes of a Device.' },
)

export const ApproveDeviceUserRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  { description: 'Request message for approving the device to access user data.' },
)

export const DeviceUserSchema = t.Object(
  {
    compromisedState: t.Optional(
      t.UnionEnum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED'], {
        description: 'Compromised State of the DeviceUser object',
        default: undefined,
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'When the user first signed in to the device' }),
    ),
    firstSyncTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Most recent time when user registered with this service.',
        readOnly: true,
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
        readOnly: true,
      }),
    ),
    lastSyncTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Last time when user synced with policies.',
        readOnly: true,
      }),
    ),
    managementState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'MANAGEMENT_STATE_UNSPECIFIED',
          'WIPING',
          'WIPED',
          'APPROVED',
          'BLOCKED',
          'PENDING_APPROVAL',
          'UNENROLLED',
        ],
        {
          description: 'Output only. Management state of the user on the device.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device_id}/deviceUsers/{device_user_id}`, where `device_user_id` uniquely identifies a user's use of a device.",
        readOnly: true,
      }),
    ),
    passwordState: t.Optional(
      t.UnionEnum(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET'], {
        description: 'Password state of the DeviceUser object',
        default: undefined,
      }),
    ),
    userAgent: t.ReadonlyOptional(
      t.String({
        description: 'Output only. User agent on the device for this specific user',
        readOnly: true,
      }),
    ),
    userEmail: t.Optional(
      t.String({ description: 'Email address of the user registered on the device.' }),
    ),
  },
  {
    description:
      "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  },
)

export const ApproveDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(DeviceUserSchema) },
  { description: 'Response message for approving the device to access user data.' },
)

export const BlockDeviceUserRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  { description: 'Request message for blocking account on device.' },
)

export const BlockDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(DeviceUserSchema) },
  { description: 'Response message for blocking the device from accessing user data.' },
)

export const CancelUserInvitationRequestSchema = t.Object(
  {},
  { description: 'Request to cancel sent invitation for target email in UserInvitation.' },
)

export const CancelWipeDeviceRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  { description: 'Request message for cancelling an unfinished device wipe.' },
)

export const CertificateTemplateSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'The template id of the template. Example: "1.3.6.1.4.1.311.21.8.15608621.11768144.5720724.16068415.6889630.81.2472537.7784047".',
      }),
    ),
    majorVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Major version of the template. Example: 100.',
      }),
    ),
    minorVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minor version of the template. Example: 12.',
      }),
    ),
  },
  { description: 'CertificateTemplate (v3 Extension in X.509).' },
)

export const CertificateAttributesSchema = t.Object(
  {
    certificateTemplate: t.Optional(CertificateTemplateSchema),
    fingerprint: t.Optional(t.String({ description: 'The encoded certificate fingerprint.' })),
    issuer: t.Optional(t.String({ description: 'The name of the issuer of this certificate.' })),
    serialNumber: t.Optional(
      t.String({ description: 'Serial number of the certificate, Example: "123456789".' }),
    ),
    subject: t.Optional(t.String({ description: 'The subject name of this certificate.' })),
    thumbprint: t.Optional(t.String({ description: 'The certificate thumbprint.' })),
    validationState: t.Optional(
      t.UnionEnum(
        ['CERTIFICATE_VALIDATION_STATE_UNSPECIFIED', 'VALIDATION_SUCCESSFUL', 'VALIDATION_FAILED'],
        { description: 'Validation state of this certificate.', default: undefined },
      ),
    ),
    validityExpirationTime: t.Optional(
      t.String({ description: 'Certificate not valid at or after this timestamp.' }),
    ),
    validityStartTime: t.Optional(
      t.String({ description: 'Certificate not valid before this timestamp.' }),
    ),
  },
  { description: 'Stores information about a certificate.' },
)

export const EndpointVerificationSpecificAttributesSchema = t.Object(
  {
    certificateAttributes: t.Optional(
      t.Array(CertificateAttributesSchema, { description: 'Details of certificates.' }),
    ),
  },
  {
    description:
      'Resource representing the Endpoint Verification-specific attributes of a Device. https://cloud.google.com/endpoint-verification/docs/overview',
  },
)

export const DeviceSchema = t.Object(
  {
    androidSpecificAttributes: t.ReadonlyOptional(AndroidAttributesSchema),
    assetTag: t.Optional(t.String({ description: 'Asset tag of the device.' })),
    basebandVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. Baseband version of the device.', readOnly: true }),
    ),
    bootloaderVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Device bootloader version. Example: 0.6.7.',
        readOnly: true,
      }),
    ),
    brand: t.ReadonlyOptional(
      t.String({ description: 'Output only. Device brand. Example: Samsung.', readOnly: true }),
    ),
    buildNumber: t.ReadonlyOptional(
      t.String({ description: 'Output only. Build number of the device.', readOnly: true }),
    ),
    clientTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CLIENT_TYPE_UNSPECIFIED',
            'DRIVE_FS',
            'FUNDAMENTAL',
            'ENDPOINT_VERIFICATION',
            'WINDOWS_ADVANCED',
            'GOOGLE_CREDENTIALS_PROVIDER_FOR_WINDOWS',
          ],
          { default: undefined },
        ),
        { description: 'List of the clients the device is reporting to.' },
      ),
    ),
    compromisedState: t.ReadonlyOptional(
      t.UnionEnum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED'], {
        description: 'Output only. Represents whether the Device is compromised.',
        readOnly: true,
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        readOnly: true,
      }),
    ),
    deviceId: t.Optional(t.String({ description: 'Unique identifier for the device.' })),
    deviceType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DEVICE_TYPE_UNSPECIFIED',
          'ANDROID',
          'IOS',
          'GOOGLE_SYNC',
          'WINDOWS',
          'MAC_OS',
          'LINUX',
          'CHROME_OS',
        ],
        { description: 'Output only. Type of device.', readOnly: true, default: undefined },
      ),
    ),
    enabledDeveloperOptions: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether developer options is enabled on device.',
        readOnly: true,
      }),
    ),
    enabledUsbDebugging: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether USB debugging is enabled on device.',
        readOnly: true,
      }),
    ),
    encryptionState: t.ReadonlyOptional(
      t.UnionEnum(
        ['ENCRYPTION_STATE_UNSPECIFIED', 'UNSUPPORTED_BY_DEVICE', 'ENCRYPTED', 'NOT_ENCRYPTED'],
        {
          description: 'Output only. Device encryption state.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    endpointVerificationSpecificAttributes: t.ReadonlyOptional(
      EndpointVerificationSpecificAttributesSchema,
    ),
    hostname: t.Optional(t.String({ description: 'Host name of the device.' })),
    imei: t.ReadonlyOptional(
      t.String({
        description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
        readOnly: true,
      }),
    ),
    kernelVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. Kernel version of the device.', readOnly: true }),
    ),
    lastSyncTime: t.Optional(
      t.String({ description: 'Most recent time when device synced with this service.' }),
    ),
    managementState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'MANAGEMENT_STATE_UNSPECIFIED',
          'APPROVED',
          'BLOCKED',
          'PENDING',
          'UNPROVISIONED',
          'WIPING',
          'WIPED',
        ],
        {
          description: 'Output only. Management state of the device',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    manufacturer: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Device manufacturer. Example: Motorola.',
        readOnly: true,
      }),
    ),
    meid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
        readOnly: true,
      }),
    ),
    model: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Model name of device. Example: Pixel 3.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device_id}`, where device_id is the unique id assigned to the Device.',
        readOnly: true,
      }),
    ),
    networkOperator: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Mobile or network operator of device, if available.',
        readOnly: true,
      }),
    ),
    osVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. OS version of the device. Example: Android 8.1.0.',
        readOnly: true,
      }),
    ),
    otherAccounts: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        readOnly: true,
      }),
    ),
    ownerType: t.ReadonlyOptional(
      t.UnionEnum(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD'], {
        description: 'Output only. Whether the device is owned by the company or an individual',
        readOnly: true,
        default: undefined,
      }),
    ),
    releaseVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. OS release version. Example: 6.0.', readOnly: true }),
    ),
    securityPatchTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. OS security patch update time on device.',
        readOnly: true,
      }),
    ),
    serialNumber: t.Optional(
      t.String({ description: 'Serial Number of device. Example: HT82V1A01076.' }),
    ),
    wifiMacAddresses: t.Optional(
      t.Array(t.String(), { description: 'WiFi MAC addresses of device.' }),
    ),
  },
  {
    description:
      'A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  },
)

export const CancelWipeDeviceResponseSchema = t.Object(
  { device: t.Optional(DeviceSchema) },
  { description: 'Response message for cancelling an unfinished device wipe.' },
)

export const CancelWipeDeviceUserRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  { description: 'Request message for cancelling an unfinished user account wipe.' },
)

export const CancelWipeDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(DeviceUserSchema) },
  { description: 'Response message for cancelling an unfinished user account wipe.' },
)

export const CheckTransitiveMembershipResponseSchema = t.Object(
  {
    hasMembership: t.Optional(
      t.Boolean({
        description:
          'Response does not include the possible roles of a member since the behavior of this rpc is not all-or-nothing unlike the other rpcs. So, it may not be possible to list all the roles definitively, due to possible lack of authorization in some of the paths.',
      }),
    ),
  },
  { description: 'The response message for MembershipsService.CheckTransitiveMembership.' },
)

export const CustomAttributeValueSchema = t.Object(
  {
    boolValue: t.Optional(t.Boolean({ description: 'Represents a boolean value.' })),
    numberValue: t.Optional(
      t.Number({ format: 'double', description: 'Represents a double value.' }),
    ),
    stringValue: t.Optional(t.String({ description: 'Represents a string value.' })),
  },
  { description: 'Additional custom attribute values may be one of these types' },
)

export const ClientStateSchema = t.Object(
  {
    assetTags: t.Optional(
      t.Array(t.String(), { description: 'The caller can specify asset tags for this resource' }),
    ),
    complianceState: t.Optional(
      t.UnionEnum(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT'], {
        description: 'The compliance state of the resource as specified by the API client.',
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the client state data was created.',
        readOnly: true,
      }),
    ),
    customId: t.Optional(
      t.String({
        description:
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
      }),
    ),
    healthScore: t.Optional(
      t.UnionEnum(
        ['HEALTH_SCORE_UNSPECIFIED', 'VERY_POOR', 'POOR', 'NEUTRAL', 'GOOD', 'VERY_GOOD'],
        { description: 'The Health score of the resource', default: undefined },
      ),
    ),
    keyValuePairs: t.Optional(
      t.Record(t.String(), CustomAttributeValueSchema, {
        description:
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
      }),
    ),
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the client state data was last updated.',
        readOnly: true,
      }),
    ),
    managed: t.Optional(
      t.UnionEnum(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED'], {
        description: 'The management state of the resource as specified by the API client.',
        default: undefined,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device_id}/deviceUsers/{device_user_id}/clientState/{partner_id}`, where partner_id corresponds to the partner storing the data.',
        readOnly: true,
      }),
    ),
    ownerType: t.ReadonlyOptional(
      t.UnionEnum(['OWNER_TYPE_UNSPECIFIED', 'OWNER_TYPE_CUSTOMER', 'OWNER_TYPE_PARTNER'], {
        description: 'Output only. The owner of the ClientState',
        readOnly: true,
        default: undefined,
      }),
    ),
    scoreReason: t.Optional(t.String({ description: 'A descriptive cause of the health score.' })),
  },
  {
    description:
      'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  },
)

export const CreateDeviceRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
    device: t.Optional(DeviceSchema),
  },
  { description: 'Request message for creating a Company Owned device.' },
)

export const CreateInboundSamlSsoProfileOperationMetadataSchema = t.Object(
  {},
  {
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.CreateInboundSamlSsoProfile.',
  },
)

export const CreateInboundSsoAssignmentOperationMetadataSchema = t.Object(
  {},
  {
    description:
      'LRO response metadata for InboundSsoAssignmentsService.CreateInboundSsoAssignment.',
  },
)

export const DeleteIdpCredentialOperationMetadataSchema = t.Object(
  {},
  { description: 'LRO response metadata for InboundSamlSsoProfilesService.DeleteIdpCredential.' },
)

export const DeleteInboundSamlSsoProfileOperationMetadataSchema = t.Object(
  {},
  {
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.DeleteInboundSamlSsoProfile.',
  },
)

export const DeleteInboundSsoAssignmentOperationMetadataSchema = t.Object(
  {},
  {
    description:
      'LRO response metadata for InboundSsoAssignmentsService.DeleteInboundSsoAssignment.',
  },
)

export const DsaPublicKeyInfoSchema = t.Object(
  {
    keySize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Key size in bits (size of parameter P).',
      }),
    ),
  },
  { description: 'Information of a DSA public key.' },
)

export const DynamicGroupQuerySchema = t.Object(
  {
    query: t.Optional(
      t.String({
        description:
          "Query that determines the memberships of the dynamic group. Examples: All users with at least one `organizations.department` of engineering. `user.organizations.exists(org, org.department=='engineering')` All users with at least one location that has `area` of `foo` and `building_id` of `bar`. `user.locations.exists(loc, loc.area=='foo' && loc.building_id=='bar')` All users with any variation of the name John Doe (case-insensitive queries add `equalsIgnoreCase()` to the value being queried). `user.name.value.equalsIgnoreCase('jOhn DoE')`",
      }),
    ),
    resourceType: t.Optional(
      t.UnionEnum(['RESOURCE_TYPE_UNSPECIFIED', 'USER'], { default: undefined }),
    ),
  },
  { description: 'Defines a query on a resource.' },
)

export const DynamicGroupStatusSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'UP_TO_DATE', 'UPDATING_MEMBERSHIPS', 'INVALID_QUERY'], {
        description: 'Status of the dynamic group.',
        default: undefined,
      }),
    ),
    statusTime: t.Optional(
      t.String({
        description:
          'The latest time at which the dynamic group is guaranteed to be in the given status. If status is `UP_TO_DATE`, the latest time at which the dynamic group was confirmed to be up-to-date. If status is `UPDATING_MEMBERSHIPS`, the time at which dynamic group was created.',
      }),
    ),
  },
  { description: 'The current status of a dynamic group along with timestamp.' },
)

export const DynamicGroupMetadataSchema = t.Object(
  {
    queries: t.Optional(
      t.Array(DynamicGroupQuerySchema, {
        description:
          'Memberships will be the union of all queries. Only one entry with USER resource is currently supported. Customers can create up to 100 dynamic groups.',
      }),
    ),
    status: t.ReadonlyOptional(DynamicGroupStatusSchema),
  },
  { description: 'Dynamic group metadata like queries and status.' },
)

export const EntityKeySchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "The ID of the entity. For Google-managed entities, the `id` must be the email address of an existing group or user. For external-identity-mapped entities, the `id` must be a string conforming to the Identity Source's requirements. Must be unique within a `namespace`.",
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'The namespace in which the entity exists. If not specified, the `EntityKey` represents a Google-managed entity such as a Google user or a Google Group. If specified, the `EntityKey` represents an external-identity-mapped group. The namespace must correspond to an identity source created in Admin Console and must be in the form of `identitysources/{identity_source_id}`.',
      }),
    ),
  },
  {
    description:
      'A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s.',
  },
)

export const ExpiryDetailSchema = t.Object(
  {
    expireTime: t.Optional(
      t.String({ description: 'The time at which the `MembershipRole` will expire.' }),
    ),
  },
  { description: 'The `MembershipRole` expiry details.' },
)

export const MembershipRoleRestrictionEvaluationSchema = t.Object(
  {
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'COMPLIANT', 'FORWARD_COMPLIANT', 'NON_COMPLIANT', 'EVALUATING'],
        {
          description: 'Output only. The current state of the restriction',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The evaluated state of this restriction.' },
)

export const RestrictionEvaluationsSchema = t.Object(
  { memberRestrictionEvaluation: t.Optional(MembershipRoleRestrictionEvaluationSchema) },
  { description: 'Evaluations of restrictions applied to parent group on this membership.' },
)

export const MembershipRoleSchema = t.Object(
  {
    expiryDetail: t.Optional(ExpiryDetailSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the `MembershipRole`. Must be one of `OWNER`, `MANAGER`, `MEMBER`.',
      }),
    ),
    restrictionEvaluations: t.Optional(RestrictionEvaluationsSchema),
  },
  {
    description:
      'A membership role within the Cloud Identity Groups API. A `MembershipRole` defines the privileges granted to a `Membership`.',
  },
)

export const MembershipSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the `Membership` was created.',
        readOnly: true,
      }),
    ),
    deliverySetting: t.ReadonlyOptional(
      t.UnionEnum(
        ['DELIVERY_SETTING_UNSPECIFIED', 'ALL_MAIL', 'DIGEST', 'DAILY', 'NONE', 'DISABLED'],
        {
          description: 'Output only. Delivery setting associated with the membership.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    memberKey: t.Optional(EntityKeySchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
        readOnly: true,
      }),
    ),
    preferredMemberKey: t.Optional(EntityKeySchema),
    roles: t.Optional(
      t.Array(MembershipRoleSchema, {
        description:
          'The `MembershipRole`s that apply to the `Membership`. If unspecified, defaults to a single `MembershipRole` with `name` `MEMBER`. Must not contain duplicate `MembershipRole`s with the same `name`.',
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'USER', 'SERVICE_ACCOUNT', 'GROUP', 'SHARED_DRIVE', 'OTHER'],
        {
          description: 'Output only. The type of the membership.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the `Membership` was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A membership within the Cloud Identity Groups API. A `Membership` defines a relationship between a `Group` and an entity belonging to that `Group`, referred to as a "member".',
  },
)

export const MembershipAdjacencyListSchema = t.Object(
  {
    edges: t.Optional(
      t.Array(MembershipSchema, {
        description:
          'Each edge contains information about the member that belongs to this group. Note: Fields returned here will help identify the specific Membership resource (e.g name, preferred_member_key and role), but may not be a comprehensive list of all fields.',
      }),
    ),
    group: t.Optional(
      t.String({ description: 'Resource name of the group that the members belong to.' }),
    ),
  },
  { description: "Membership graph's path information as an adjacency list." },
)

export const PosixGroupSchema = t.Object(
  {
    gid: t.Optional(t.String({ description: 'GID of the POSIX group.' })),
    name: t.Optional(t.String({ description: 'Name of the POSIX group.' })),
    systemId: t.Optional(
      t.String({
        description:
          'System identifier for which group name and gid apply to. If not specified it will default to empty value.',
      }),
    ),
  },
  { description: 'POSIX Group definition to represent a group in a POSIX compliant system.' },
)

export const GroupSchema = t.Object(
  {
    additionalGroupKeys: t.ReadonlyOptional(
      t.Array(EntityKeySchema, {
        description: 'Output only. Additional group keys associated with the Group.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the `Group` was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'The display name of the `Group`.' })),
    dynamicGroupMetadata: t.Optional(DynamicGroupMetadataSchema),
    groupKey: t.Optional(EntityKeySchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Required. One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/{identity_source}` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/{customer_id}` for Google Groups. The `customer_id` must begin with "C" (for example, \'C046psxkn\'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)',
      }),
    ),
    posixGroups: t.Optional(
      t.Array(PosixGroupSchema, {
        description: 'Optional. The POSIX groups associated with the `Group`.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the `Group` was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A group within the Cloud Identity Groups API. A `Group` is a collection of entities, where each entity is either a user, another group, or a service account.',
  },
)

export const GetMembershipGraphResponseSchema = t.Object(
  {
    adjacencyList: t.Optional(
      t.Array(MembershipAdjacencyListSchema, {
        description: "The membership graph's path information represented as an adjacency list.",
      }),
    ),
    groups: t.Optional(
      t.Array(GroupSchema, {
        description:
          "The resources representing each group in the adjacency list. Each group in this list can be correlated to a 'group' of the MembershipAdjacencyList using the 'name' of the Group resource.",
      }),
    ),
  },
  { description: 'The response message for MembershipsService.GetMembershipGraph.' },
)

export const GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema = t.Object(
  {
    enabledUnknownSources: t.Optional(
      t.Boolean({
        description: 'Whether applications from unknown sources can be installed on device.',
      }),
    ),
    ownerProfileAccount: t.Optional(
      t.Boolean({
        description:
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
      }),
    ),
    ownershipPrivilege: t.Optional(
      t.UnionEnum(
        [
          'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
          'DEVICE_ADMINISTRATOR',
          'PROFILE_OWNER',
          'DEVICE_OWNER',
        ],
        { description: 'Ownership privileges on device.', default: undefined },
      ),
    ),
    supportsWorkProfile: t.Optional(
      t.Boolean({
        description:
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
      }),
    ),
  },
  { description: 'Resource representing the Android specific attributes of a Device.' },
)

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema = t.Object(
  {},
  { description: 'Metadata for ApproveDeviceUser LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1DeviceUserSchema = t.Object(
  {
    compromisedState: t.Optional(
      t.UnionEnum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED'], {
        description: 'Compromised State of the DeviceUser object',
        default: undefined,
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'When the user first signed in to the device' }),
    ),
    firstSyncTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Most recent time when user registered with this service.',
        readOnly: true,
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
        readOnly: true,
      }),
    ),
    lastSyncTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Last time when user synced with policies.',
        readOnly: true,
      }),
    ),
    managementState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'MANAGEMENT_STATE_UNSPECIFIED',
          'WIPING',
          'WIPED',
          'APPROVED',
          'BLOCKED',
          'PENDING_APPROVAL',
          'UNENROLLED',
        ],
        {
          description: 'Output only. Management state of the user on the device.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device}/deviceUsers/{device_user}`, where `device_user` uniquely identifies a user's use of a device.",
        readOnly: true,
      }),
    ),
    passwordState: t.Optional(
      t.UnionEnum(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET'], {
        description: 'Password state of the DeviceUser object',
        default: undefined,
      }),
    ),
    userAgent: t.ReadonlyOptional(
      t.String({
        description: 'Output only. User agent on the device for this specific user',
        readOnly: true,
      }),
    ),
    userEmail: t.Optional(
      t.String({ description: 'Email address of the user registered on the device.' }),
    ),
  },
  {
    description:
      "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  },
)

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  { description: 'Response message for approving the device to access user data.' },
)

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema = t.Object(
  {},
  { description: 'Metadata for BlockDeviceUser LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  { description: 'Response message for blocking the device from accessing user data.' },
)

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema = t.Object(
  {},
  { description: 'Metadata for CancelWipeDevice LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1DeviceSchema = t.Object(
  {
    androidSpecificAttributes: t.ReadonlyOptional(
      GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema,
    ),
    assetTag: t.Optional(t.String({ description: 'Asset tag of the device.' })),
    basebandVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. Baseband version of the device.', readOnly: true }),
    ),
    bootloaderVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Device bootloader version. Example: 0.6.7.',
        readOnly: true,
      }),
    ),
    brand: t.ReadonlyOptional(
      t.String({ description: 'Output only. Device brand. Example: Samsung.', readOnly: true }),
    ),
    buildNumber: t.ReadonlyOptional(
      t.String({ description: 'Output only. Build number of the device.', readOnly: true }),
    ),
    compromisedState: t.ReadonlyOptional(
      t.UnionEnum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED'], {
        description: 'Output only. Represents whether the Device is compromised.',
        readOnly: true,
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        readOnly: true,
      }),
    ),
    deviceId: t.Optional(t.String({ description: 'Unique identifier for the device.' })),
    deviceType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DEVICE_TYPE_UNSPECIFIED',
          'ANDROID',
          'IOS',
          'GOOGLE_SYNC',
          'WINDOWS',
          'MAC_OS',
          'LINUX',
          'CHROME_OS',
        ],
        { description: 'Output only. Type of device.', readOnly: true, default: undefined },
      ),
    ),
    enabledDeveloperOptions: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether developer options is enabled on device.',
        readOnly: true,
      }),
    ),
    enabledUsbDebugging: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether USB debugging is enabled on device.',
        readOnly: true,
      }),
    ),
    encryptionState: t.ReadonlyOptional(
      t.UnionEnum(
        ['ENCRYPTION_STATE_UNSPECIFIED', 'UNSUPPORTED_BY_DEVICE', 'ENCRYPTED', 'NOT_ENCRYPTED'],
        {
          description: 'Output only. Device encryption state.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    imei: t.ReadonlyOptional(
      t.String({
        description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
        readOnly: true,
      }),
    ),
    kernelVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. Kernel version of the device.', readOnly: true }),
    ),
    lastSyncTime: t.Optional(
      t.String({ description: 'Most recent time when device synced with this service.' }),
    ),
    managementState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'MANAGEMENT_STATE_UNSPECIFIED',
          'APPROVED',
          'BLOCKED',
          'PENDING',
          'UNPROVISIONED',
          'WIPING',
          'WIPED',
        ],
        {
          description: 'Output only. Management state of the device',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    manufacturer: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Device manufacturer. Example: Motorola.',
        readOnly: true,
      }),
    ),
    meid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
        readOnly: true,
      }),
    ),
    model: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Model name of device. Example: Pixel 3.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device}`, where device is the unique id assigned to the Device.',
        readOnly: true,
      }),
    ),
    networkOperator: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Mobile or network operator of device, if available.',
        readOnly: true,
      }),
    ),
    osVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. OS version of the device. Example: Android 8.1.0.',
        readOnly: true,
      }),
    ),
    otherAccounts: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        readOnly: true,
      }),
    ),
    ownerType: t.ReadonlyOptional(
      t.UnionEnum(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD'], {
        description: 'Output only. Whether the device is owned by the company or an individual',
        readOnly: true,
        default: undefined,
      }),
    ),
    releaseVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. OS release version. Example: 6.0.', readOnly: true }),
    ),
    securityPatchTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. OS security patch update time on device.',
        readOnly: true,
      }),
    ),
    serialNumber: t.Optional(
      t.String({ description: 'Serial Number of device. Example: HT82V1A01076.' }),
    ),
    wifiMacAddresses: t.Optional(
      t.Array(t.String(), { description: 'WiFi MAC addresses of device.' }),
    ),
  },
  {
    description:
      ' A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  },
)

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema = t.Object(
  { device: t.Optional(GoogleAppsCloudidentityDevicesV1DeviceSchema) },
  { description: 'Response message for cancelling an unfinished device wipe.' },
)

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema = t.Object(
  {},
  { description: 'Metadata for CancelWipeDeviceUser LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  { description: 'Response message for cancelling an unfinished user account wipe.' },
)

export const GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema = t.Object(
  {
    boolValue: t.Optional(t.Boolean({ description: 'Represents a boolean value.' })),
    numberValue: t.Optional(
      t.Number({ format: 'double', description: 'Represents a double value.' }),
    ),
    stringValue: t.Optional(t.String({ description: 'Represents a string value.' })),
  },
  { description: 'Additional custom attribute values may be one of these types' },
)

export const GoogleAppsCloudidentityDevicesV1ClientStateSchema = t.Object(
  {
    assetTags: t.Optional(
      t.Array(t.String(), { description: 'The caller can specify asset tags for this resource' }),
    ),
    complianceState: t.Optional(
      t.UnionEnum(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT'], {
        description: 'The compliance state of the resource as specified by the API client.',
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the client state data was created.',
        readOnly: true,
      }),
    ),
    customId: t.Optional(
      t.String({
        description:
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
      }),
    ),
    healthScore: t.Optional(
      t.UnionEnum(
        ['HEALTH_SCORE_UNSPECIFIED', 'VERY_POOR', 'POOR', 'NEUTRAL', 'GOOD', 'VERY_GOOD'],
        {
          description:
            'The Health score of the resource. The Health score is the callers specification of the condition of the device from a usability point of view. For example, a third-party device management provider may specify a health score based on its compliance with organizational policies.',
          default: undefined,
        },
      ),
    ),
    keyValuePairs: t.Optional(
      t.Record(t.String(), GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema, {
        description:
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
      }),
    ),
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the client state data was last updated.',
        readOnly: true,
      }),
    ),
    managed: t.Optional(
      t.UnionEnum(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED'], {
        description: 'The management state of the resource as specified by the API client.',
        default: undefined,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device}/deviceUsers/{device_user}/clientState/{partner}`, where partner corresponds to the partner storing the data. For partners belonging to the \"BeyondCorp Alliance\", this is the partner ID specified to you by Google. For all other callers, this is a string of the form: `{customer}-suffix`, where `customer` is your customer ID. The *suffix* is any string the caller specifies. This string will be displayed verbatim in the administration console. This suffix is used in setting up Custom Access Levels in Context-Aware Access. Your organization's customer ID can be obtained from the URL: `GET https://www.googleapis.com/admin/directory/v1/customers/my_customer` The `id` field in the response contains the customer ID starting with the letter 'C'. The customer ID to be used in this API is the string after the letter 'C' (not including 'C')",
        readOnly: true,
      }),
    ),
    ownerType: t.ReadonlyOptional(
      t.UnionEnum(['OWNER_TYPE_UNSPECIFIED', 'OWNER_TYPE_CUSTOMER', 'OWNER_TYPE_PARTNER'], {
        description: 'Output only. The owner of the ClientState',
        readOnly: true,
        default: undefined,
      }),
    ),
    scoreReason: t.Optional(t.String({ description: 'A descriptive cause of the health score.' })),
  },
  {
    description:
      'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  },
)

export const GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema = t.Object(
  {},
  { description: 'Metadata for CreateDevice LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema = t.Object(
  {},
  { description: 'Metadata for DeleteDevice LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema = t.Object(
  {},
  { description: 'Metadata for DeleteDeviceUser LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema = t.Object(
  {},
  { description: 'Metadata for ListEndpointApps LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema = t.Object(
  {},
  { description: 'Metadata for SignoutDeviceUser LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema = t.Object(
  {},
  { description: 'Metadata for UpdateClientState LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema = t.Object(
  {},
  { description: 'Metadata for UpdateDevice LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema = t.Object(
  {},
  { description: 'Metadata for WipeDevice LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema = t.Object(
  { device: t.Optional(GoogleAppsCloudidentityDevicesV1DeviceSchema) },
  { description: 'Response message for wiping all data on the device.' },
)

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema = t.Object(
  {},
  { description: 'Metadata for WipeDeviceUser LRO.' },
)

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  { description: "Response message for wiping the user's account from the device." },
)

export const TransitiveMembershipRoleSchema = t.Object(
  {
    role: t.Optional(
      t.String({
        description:
          'TransitiveMembershipRole in string format. Currently supported TransitiveMembershipRoles: `"MEMBER"`, `"OWNER"`, and `"MANAGER"`.',
      }),
    ),
  },
  { description: 'Message representing the role of a TransitiveMembership.' },
)

export const GroupRelationSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name for this group.' })),
    group: t.Optional(t.String({ description: 'Resource name for this group.' })),
    groupKey: t.Optional(EntityKeySchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels for Group resource.' }),
    ),
    relationType: t.Optional(
      t.UnionEnum(['RELATION_TYPE_UNSPECIFIED', 'DIRECT', 'INDIRECT', 'DIRECT_AND_INDIRECT'], {
        description: 'The relation between the member and the transitive group.',
        default: undefined,
      }),
    ),
    roles: t.Optional(
      t.Array(TransitiveMembershipRoleSchema, {
        description: 'Membership roles of the member for the group.',
      }),
    ),
  },
  { description: 'Message representing a transitive group of a user or a group.' },
)

export const RsaPublicKeyInfoSchema = t.Object(
  {
    keySize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Key size in bits (size of the modulus).',
      }),
    ),
  },
  { description: 'Information of a RSA public key.' },
)

export const IdpCredentialSchema = t.Object(
  {
    dsaKeyInfo: t.ReadonlyOptional(DsaPublicKeyInfoSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.',
        readOnly: true,
      }),
    ),
    rsaKeyInfo: t.ReadonlyOptional(RsaPublicKeyInfoSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the `IdpCredential` was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Credential for verifying signatures produced by the Identity Provider.' },
)

export const SamlIdpConfigSchema = t.Object(
  {
    changePasswordUri: t.Optional(
      t.String({
        description:
          'The **Change Password URL** of the identity provider. Users will be sent to this URL when changing their passwords at `myaccount.google.com`. This takes precedence over the change password URL configured at customer-level. Must use `HTTPS`.',
      }),
    ),
    entityId: t.Optional(
      t.String({ description: 'Required. The SAML **Entity ID** of the identity provider.' }),
    ),
    logoutRedirectUri: t.Optional(
      t.String({
        description:
          'The **Logout Redirect URL** (sign-out page URL) of the identity provider. When a user clicks the sign-out link on a Google page, they will be redirected to this URL. This is a pure redirect with no attached SAML `LogoutRequest` i.e. SAML single logout is not supported. Must use `HTTPS`.',
      }),
    ),
    singleSignOnServiceUri: t.Optional(
      t.String({
        description:
          'Required. The `SingleSignOnService` endpoint location (sign-in page URL) of the identity provider. This is the URL where the `AuthnRequest` will be sent. Must use `HTTPS`. Assumed to accept the `HTTP-Redirect` binding.',
      }),
    ),
  },
  { description: 'SAML IDP (identity provider) configuration.' },
)

export const SamlSpConfigSchema = t.Object(
  {
    assertionConsumerServiceUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The SAML **Assertion Consumer Service (ACS) URL** to be used for the IDP-initiated login. Assumed to accept response messages via the `HTTP-POST` binding.',
        readOnly: true,
      }),
    ),
    entityId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The SAML **Entity ID** for this service provider.',
        readOnly: true,
      }),
    ),
  },
  { description: 'SAML SP (service provider) configuration.' },
)

export const InboundSamlSsoProfileSchema = t.Object(
  {
    customer: t.Optional(
      t.String({ description: 'Immutable. The customer. For example: `customers/C0123abc`.' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Human-readable name of the SAML SSO profile.' }),
    ),
    idpConfig: t.Optional(SamlIdpConfigSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the SAML SSO profile.',
        readOnly: true,
      }),
    ),
    spConfig: t.Optional(SamlSpConfigSchema),
  },
  {
    description:
      'A [SAML 2.0](https://www.oasis-open.org/standards#samlv2.0) federation between a Google enterprise customer and a SAML identity provider.',
  },
)

export const SamlSsoInfoSchema = t.Object(
  {
    inboundSamlSsoProfile: t.Optional(
      t.String({
        description:
          'Required. Name of the `InboundSamlSsoProfile` to use. Must be of the form `inboundSamlSsoProfiles/{inbound_saml_sso_profile}`. ',
      }),
    ),
  },
  { description: 'Details that are applicable when `sso_mode` == `SAML_SSO`.' },
)

export const SignInBehaviorSchema = t.Object(
  {
    redirectCondition: t.Optional(
      t.UnionEnum(['REDIRECT_CONDITION_UNSPECIFIED', 'NEVER'], {
        description: 'When to redirect sign-ins to the IdP.',
        default: undefined,
      }),
    ),
  },
  { description: 'Controls sign-in behavior.' },
)

export const InboundSsoAssignmentSchema = t.Object(
  {
    customer: t.Optional(
      t.String({ description: 'Immutable. The customer. For example: `customers/C0123abc`.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Inbound SSO Assignment.',
        readOnly: true,
      }),
    ),
    rank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
      }),
    ),
    samlSsoInfo: t.Optional(SamlSsoInfoSchema),
    signInBehavior: t.Optional(SignInBehaviorSchema),
    ssoMode: t.Optional(
      t.UnionEnum(['SSO_MODE_UNSPECIFIED', 'SSO_OFF', 'SAML_SSO', 'DOMAIN_WIDE_SAML_IF_ENABLED'], {
        description: 'Inbound SSO behavior.',
        default: undefined,
      }),
    ),
    targetGroup: t.Optional(
      t.String({ description: 'Immutable. Must be of the form `groups/{group}`.' }),
    ),
    targetOrgUnit: t.Optional(
      t.String({ description: 'Immutable. Must be of the form `orgUnits/{org_unit}`.' }),
    ),
  },
  { description: 'Targets with "set" SSO assignments and their respective assignments.' },
)

export const IsInvitableUserResponseSchema = t.Object(
  {
    isInvitableUser: t.Optional(
      t.Boolean({ description: 'Returns true if the email address is invitable.' }),
    ),
  },
  { description: 'Response for IsInvitableUser RPC.' },
)

export const ListClientStatesResponseSchema = t.Object(
  {
    clientStates: t.Optional(
      t.Array(ClientStateSchema, { description: 'Client states meeting the list restrictions.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  { description: 'Response message that is returned in LRO result of ListClientStates Operation.' },
)

export const ListDeviceUsersResponseSchema = t.Object(
  {
    deviceUsers: t.Optional(
      t.Array(DeviceUserSchema, { description: 'Devices meeting the list restrictions.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  { description: 'Response message that is returned from the ListDeviceUsers method.' },
)

export const ListDevicesResponseSchema = t.Object(
  {
    devices: t.Optional(
      t.Array(DeviceSchema, { description: 'Devices meeting the list restrictions.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  { description: 'Response message that is returned from the ListDevices method.' },
)

export const ListGroupsResponseSchema = t.Object(
  {
    groups: t.Optional(
      t.Array(GroupSchema, { description: 'The `Group` resources under the specified `parent`.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      }),
    ),
  },
  { description: 'The response message for GroupsService.ListGroups.' },
)

export const ListIdpCredentialsResponseSchema = t.Object(
  {
    idpCredentials: t.Optional(
      t.Array(IdpCredentialSchema, {
        description: 'The IdpCredentials from the specified InboundSamlSsoProfile.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response of the InboundSamlSsoProfilesService.ListIdpCredentials method.' },
)

export const ListInboundSamlSsoProfilesResponseSchema = t.Object(
  {
    inboundSamlSsoProfiles: t.Optional(
      t.Array(InboundSamlSsoProfileSchema, { description: 'List of InboundSamlSsoProfiles.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    description: 'Response of the InboundSamlSsoProfilesService.ListInboundSamlSsoProfiles method.',
  },
)

export const ListInboundSsoAssignmentsResponseSchema = t.Object(
  {
    inboundSsoAssignments: t.Optional(
      t.Array(InboundSsoAssignmentSchema, { description: 'The assignments.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response of the InboundSsoAssignmentsService.ListInboundSsoAssignments method.' },
)

export const ListMembershipsResponseSchema = t.Object(
  {
    memberships: t.Optional(
      t.Array(MembershipSchema, { description: 'The `Membership`s under the specified `parent`.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      }),
    ),
  },
  { description: 'The response message for MembershipsService.ListMemberships.' },
)

export const OrgMembershipSchema = t.Object(
  {
    member: t.Optional(
      t.String({
        description:
          'Immutable. Org member id as full resource name. Format for shared drive resource: //drive.googleapis.com/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
      }),
    ),
    memberUri: t.Optional(
      t.String({
        description:
          'Uri with which you can read the member. This follows https://aip.dev/122 Format for shared drive resource: https://drive.googleapis.com/drive/v3/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Immutable. The [resource name](https://cloud.google.com/apis/design/resource_names) of the OrgMembership. Format: orgUnits/{$orgUnitId}/memberships/{$membership} The `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits). The `$membership` shall be of the form `{$entityType};{$memberId}`, where `$entityType` is the enum value of [OrgMembership.EntityType], and `memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource) for OrgMembership.EntityType.SHARED_DRIVE.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['ENTITY_TYPE_UNSPECIFIED', 'SHARED_DRIVE'], {
        description: 'Immutable. Entity type for the org member.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A membership in an OrgUnit. An `OrgMembership` defines a relationship between an `OrgUnit` and an entity belonging to that `OrgUnit`, referred to as a "member".',
  },
)

export const ListOrgMembershipsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    orgMemberships: t.Optional(
      t.Array(OrgMembershipSchema, { description: 'The non-vacuous membership in an orgUnit.' }),
    ),
  },
  { description: 'The response message for OrgMembershipsService.ListOrgMemberships.' },
)

export const UserInvitationSchema = t.Object(
  {
    mailsSentCount: t.Optional(
      t.String({ description: 'Number of invitation emails sent to the user.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Shall be of the form `customers/{customer}/userinvitations/{user_email_address}`.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'NOT_YET_SENT', 'INVITED', 'ACCEPTED', 'DECLINED'], {
        description: 'State of the `UserInvitation`.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Time when the `UserInvitation` was last updated.' }),
    ),
  },
  {
    description:
      "The `UserInvitation` resource represents an email that can be sent to an unmanaged user account inviting them to join the customer's Google Workspace or Cloud Identity account. An unmanaged account shares an email address domain with the Google Workspace or Cloud Identity account but is not managed by it yet. If the user accepts the `UserInvitation`, the user account will become managed.",
  },
)

export const ListUserInvitationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token for the next page. If not empty, indicates that there may be more `UserInvitation` resources that match the listing request; this value can be used in a subsequent ListUserInvitationsRequest to get continued results with the current list call.',
      }),
    ),
    userInvitations: t.Optional(
      t.Array(UserInvitationSchema, { description: 'The list of UserInvitation resources.' }),
    ),
  },
  { description: 'Response message for UserInvitation listing request.' },
)

export const LookupGroupNameResponseSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Group`.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The response message for GroupsService.LookupGroupName.' },
)

export const LookupMembershipNameResponseSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Membership`. Must be of the form `groups/{group_id}/memberships/{membership_id}`.',
      }),
    ),
  },
  { description: 'The response message for MembershipsService.LookupMembershipName.' },
)

export const LookupSelfDeviceUsersResponseSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          'The customer Id that may be passed back to other Devices API methods such as List, Get, etc.',
      }),
    ),
    names: t.Optional(
      t.Array(t.String(), {
        description:
          '[Resource names](https://cloud.google.com/apis/design/resource_names) of the DeviceUsers in the format: `devices/{device_id}/deviceUsers/{user_resource_id}`, where device_id is the unique ID assigned to a Device and user_resource_id is the unique user ID',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  {
    description:
      "Response containing resource names of the DeviceUsers associated with the caller's credentials.",
  },
)

export const MemberRelationSchema = t.Object(
  {
    member: t.Optional(t.String({ description: 'Resource name for this member.' })),
    preferredMemberKey: t.Optional(
      t.Array(EntityKeySchema, {
        description:
          'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
      }),
    ),
    relationType: t.Optional(
      t.UnionEnum(['RELATION_TYPE_UNSPECIFIED', 'DIRECT', 'INDIRECT', 'DIRECT_AND_INDIRECT'], {
        description: 'The relation between the group and the transitive membership.',
        default: undefined,
      }),
    ),
    roles: t.Optional(
      t.Array(TransitiveMembershipRoleSchema, {
        description: 'The membership role details (i.e name of role and expiry time).',
      }),
    ),
  },
  { description: 'Message representing a transitive membership of a group.' },
)

export const RestrictionEvaluationSchema = t.Object(
  {
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'EVALUATING', 'COMPLIANT', 'FORWARD_COMPLIANT', 'NON_COMPLIANT'],
        {
          description: 'Output only. The current state of the restriction',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The evaluated state of this restriction.' },
)

export const MemberRestrictionSchema = t.Object(
  {
    evaluation: t.Optional(RestrictionEvaluationSchema),
    query: t.Optional(
      t.String({
        description:
          'Member Restriction as defined by CEL expression. Supported restrictions are: `member.customer_id` and `member.type`. Valid values for `member.type` are `1`, `2` and `3`. They correspond to USER, SERVICE_ACCOUNT, and GROUP respectively. The value for `member.customer_id` only supports `groupCustomerId()` currently which means the customer id of the group will be used for restriction. Supported operators are `&&`, `||` and `==`, corresponding to AND, OR, and EQUAL. Examples: Allow only service accounts of given customer to be members. `member.type == 2 && member.customer_id == groupCustomerId()` Allow only users or groups to be members. `member.type == 1 || member.type == 3`',
      }),
    ),
  },
  { description: 'The definition of MemberRestriction' },
)

export const MembershipRelationSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'An extended description to help users determine the purpose of a `Group`.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'The display name of the `Group`.' })),
    group: t.Optional(
      t.String({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
      }),
    ),
    groupKey: t.Optional(EntityKeySchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value.',
      }),
    ),
    membership: t.Optional(
      t.String({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
      }),
    ),
    roles: t.Optional(
      t.Array(MembershipRoleSchema, {
        description: 'The `MembershipRole`s that apply to the `Membership`.',
      }),
    ),
  },
  { description: 'Message containing membership relation.' },
)

export const UpdateMembershipRolesParamsSchema = t.Object(
  {
    fieldMask: t.Optional(
      t.String({
        description:
          'The fully-qualified names of fields to update. May only contain the field `expiry_detail.expire_time`.',
      }),
    ),
    membershipRole: t.Optional(MembershipRoleSchema),
  },
  { description: 'The details of an update to a `MembershipRole`.' },
)

export const ModifyMembershipRolesRequestSchema = t.Object(
  {
    addRoles: t.Optional(
      t.Array(MembershipRoleSchema, {
        description:
          'The `MembershipRole`s to be added. Adding or removing roles in the same request as updating roles is not supported. Must not be set if `update_roles_params` is set.',
      }),
    ),
    removeRoles: t.Optional(
      t.Array(t.String(), {
        description:
          'The `name`s of the `MembershipRole`s to be removed. Adding or removing roles in the same request as updating roles is not supported. It is not possible to remove the `MEMBER` `MembershipRole`. If you wish to delete a `Membership`, call MembershipsService.DeleteMembership instead. Must not contain `MEMBER`. Must not be set if `update_roles_params` is set.',
      }),
    ),
    updateRolesParams: t.Optional(
      t.Array(UpdateMembershipRolesParamsSchema, {
        description:
          'The `MembershipRole`s to be updated. Updating roles in the same request as adding or removing roles is not supported. Must not be set if either `add_roles` or `remove_roles` is set.',
      }),
    ),
  },
  { description: 'The request message for MembershipsService.ModifyMembershipRoles.' },
)

export const ModifyMembershipRolesResponseSchema = t.Object(
  { membership: t.Optional(MembershipSchema) },
  { description: 'The response message for MembershipsService.ModifyMembershipRoles.' },
)

export const MoveOrgMembershipRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          'Required. Immutable. Customer on whose membership change is made. All authorization will happen on the role assignments of this customer. Format: customers/{$customerId} where `$customerId` is the `id` from the [Admin SDK `Customer` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers). You may also use `customers/my_customer` to specify your own organization.',
      }),
    ),
    destinationOrgUnit: t.Optional(
      t.String({
        description:
          'Required. Immutable. OrgUnit where the membership will be moved to. Format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits).',
      }),
    ),
  },
  { description: 'The request message for OrgMembershipsService.MoveOrgMembership.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const SearchDirectGroupsResponseSchema = t.Object(
  {
    memberships: t.Optional(
      t.Array(MembershipRelationSchema, {
        description: 'List of direct groups satisfying the query.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
      }),
    ),
  },
  { description: 'The response message for MembershipsService.SearchDirectGroups.' },
)

export const SearchGroupsResponseSchema = t.Object(
  {
    groups: t.Optional(
      t.Array(GroupSchema, { description: 'The `Group` resources that match the search query.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      }),
    ),
  },
  { description: 'The response message for GroupsService.SearchGroups.' },
)

export const SearchTransitiveGroupsResponseSchema = t.Object(
  {
    memberships: t.Optional(
      t.Array(GroupRelationSchema, {
        description: 'List of transitive groups satisfying the query.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
      }),
    ),
  },
  { description: 'The response message for MembershipsService.SearchTransitiveGroups.' },
)

export const SearchTransitiveMembershipsResponseSchema = t.Object(
  {
    memberships: t.Optional(
      t.Array(MemberRelationSchema, {
        description: 'List of transitive memberships satisfying the query.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results.',
      }),
    ),
  },
  { description: 'The response message for MembershipsService.SearchTransitiveMemberships.' },
)

export const SecuritySettingsSchema = t.Object(
  {
    memberRestriction: t.Optional(MemberRestrictionSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the security settings. Shall be of the form `groups/{group_id}/securitySettings`.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The definiion of security settings.' },
)

export const SendUserInvitationRequestSchema = t.Object(
  {},
  {
    description:
      'A request to send email for inviting target user corresponding to the UserInvitation.',
  },
)

export const UpdateInboundSamlSsoProfileOperationMetadataSchema = t.Object(
  {},
  {
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.UpdateInboundSamlSsoProfile.',
  },
)

export const UpdateInboundSsoAssignmentOperationMetadataSchema = t.Object(
  {},
  {
    description:
      'LRO response metadata for InboundSsoAssignmentsService.UpdateInboundSsoAssignment.',
  },
)

export const WipeDeviceRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
    removeResetLock: t.Optional(
      t.Boolean({
        description:
          'Optional. Specifies if a user is able to factory reset a device after a Device Wipe. On iOS, this is called "Activation Lock", while on Android, this is known as "Factory Reset Protection". If true, this protection will be removed from the device, so that a user can successfully factory reset. If false, the setting is untouched on the device.',
      }),
    ),
  },
  { description: 'Request message for wiping all data on the device.' },
)

export const WipeDeviceResponseSchema = t.Object(
  { device: t.Optional(DeviceSchema) },
  { description: 'Response message for wiping all data on the device.' },
)

export const WipeDeviceUserRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  { description: 'Request message for starting an account wipe on device.' },
)

export const WipeDeviceUserResponseSchema = t.Object(
  { deviceUser: t.Optional(DeviceUserSchema) },
  { description: "Response message for wiping the user's account from the device." },
)
