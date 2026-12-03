import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddIdpCredentialOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSamlSsoProfilesService.AddIdpCredential.')
  .configure({ ref: 'AddIdpCredentialOperationMetadata' })

export type AddIdpCredentialOperationMetadata = typeof AddIdpCredentialOperationMetadataSchema.infer

export const AddIdpCredentialRequestSchema = type({
  'pemData?': type('string').describe(
    'PEM encoded x509 certificate containing the public key for verifying IdP signatures.',
  ),
})
  .describe(
    'The request for creating an IdpCredential with its associated payload. An InboundSamlSsoProfile can own up to 2 credentials.',
  )
  .configure({ ref: 'AddIdpCredentialRequest' })

export type AddIdpCredentialRequest = typeof AddIdpCredentialRequestSchema.infer

export const AndroidAttributesSchema = type({
  'enabledUnknownSources?': type('boolean').describe(
    'Whether applications from unknown sources can be installed on device.',
  ),
  'ownerProfileAccount?': type('boolean').describe(
    'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
  ),
  'ownershipPrivilege?': type(
    "'OWNERSHIP_PRIVILEGE_UNSPECIFIED' | 'DEVICE_ADMINISTRATOR' | 'PROFILE_OWNER' | 'DEVICE_OWNER'",
  ).describe('Ownership privileges on device.'),
  'supportsWorkProfile?': type('boolean').describe(
    'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
  ),
})
  .describe('Resource representing the Android specific attributes of a Device.')
  .configure({ ref: 'AndroidAttributes' })

export type AndroidAttributes = typeof AndroidAttributesSchema.infer

export const ApproveDeviceUserRequestSchema = type({
  'customer?': type('string').describe(
    "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
  ),
})
  .describe('Request message for approving the device to access user data.')
  .configure({ ref: 'ApproveDeviceUserRequest' })

export type ApproveDeviceUserRequest = typeof ApproveDeviceUserRequestSchema.infer

export const DeviceUserSchema = type({
  'compromisedState?': type(
    "'COMPROMISED_STATE_UNSPECIFIED' | 'COMPROMISED' | 'NOT_COMPROMISED'",
  ).describe('Compromised State of the DeviceUser object'),
  'createTime?': type('string').describe('When the user first signed in to the device'),
  'firstSyncTime?': type('string').describe(
    'Output only. Most recent time when user registered with this service.',
  ),
  'languageCode?': type('string').describe(
    'Output only. Default locale used on device, in IETF BCP-47 format.',
  ),
  'lastSyncTime?': type('string').describe(
    'Output only. Last time when user synced with policies.',
  ),
  'managementState?': type(
    "'MANAGEMENT_STATE_UNSPECIFIED' | 'WIPING' | 'WIPED' | 'APPROVED' | 'BLOCKED' | 'PENDING_APPROVAL' | 'UNENROLLED'",
  ).describe('Output only. Management state of the user on the device.'),
  'name?': type('string').describe(
    "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device_id}/deviceUsers/{device_user_id}`, where `device_user_id` uniquely identifies a user's use of a device.",
  ),
  'passwordState?': type(
    "'PASSWORD_STATE_UNSPECIFIED' | 'PASSWORD_SET' | 'PASSWORD_NOT_SET'",
  ).describe('Password state of the DeviceUser object'),
  'userAgent?': type('string').describe(
    'Output only. User agent on the device for this specific user',
  ),
  'userEmail?': type('string').describe('Email address of the user registered on the device.'),
})
  .describe(
    "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  )
  .configure({ ref: 'DeviceUser' })

export type DeviceUser = typeof DeviceUserSchema.infer

export const ApproveDeviceUserResponseSchema = type({
  'deviceUser?': DeviceUserSchema.describe('Resultant DeviceUser object for the action.'),
})
  .describe('Response message for approving the device to access user data.')
  .configure({ ref: 'ApproveDeviceUserResponse' })

export type ApproveDeviceUserResponse = typeof ApproveDeviceUserResponseSchema.infer

export const BlockDeviceUserRequestSchema = type({
  'customer?': type('string').describe(
    "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
  ),
})
  .describe('Request message for blocking account on device.')
  .configure({ ref: 'BlockDeviceUserRequest' })

export type BlockDeviceUserRequest = typeof BlockDeviceUserRequestSchema.infer

export const BlockDeviceUserResponseSchema = type({
  'deviceUser?': DeviceUserSchema.describe('Resultant DeviceUser object for the action.'),
})
  .describe('Response message for blocking the device from accessing user data.')
  .configure({ ref: 'BlockDeviceUserResponse' })

export type BlockDeviceUserResponse = typeof BlockDeviceUserResponseSchema.infer

export const CancelUserInvitationRequestSchema = type({})
  .describe('Request to cancel sent invitation for target email in UserInvitation.')
  .configure({ ref: 'CancelUserInvitationRequest' })

export type CancelUserInvitationRequest = typeof CancelUserInvitationRequestSchema.infer

export const CancelWipeDeviceRequestSchema = type({
  'customer?': type('string').describe(
    "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
  ),
})
  .describe('Request message for cancelling an unfinished device wipe.')
  .configure({ ref: 'CancelWipeDeviceRequest' })

export type CancelWipeDeviceRequest = typeof CancelWipeDeviceRequestSchema.infer

export const CertificateTemplateSchema = type({
  'id?': type('string').describe(
    'The template id of the template. Example: "1.3.6.1.4.1.311.21.8.15608621.11768144.5720724.16068415.6889630.81.2472537.7784047".',
  ),
  'majorVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Major version of the template. Example: 100.',
  ),
  'minorVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minor version of the template. Example: 12.',
  ),
})
  .describe('CertificateTemplate (v3 Extension in X.509).')
  .configure({ ref: 'CertificateTemplate' })

export type CertificateTemplate = typeof CertificateTemplateSchema.infer

export const CertificateAttributesSchema = type({
  'certificateTemplate?': CertificateTemplateSchema.describe(
    'The X.509 extension for CertificateTemplate.',
  ),
  'fingerprint?': type('string').describe('The encoded certificate fingerprint.'),
  'issuer?': type('string').describe('The name of the issuer of this certificate.'),
  'serialNumber?': type('string').describe(
    'Serial number of the certificate, Example: "123456789".',
  ),
  'subject?': type('string').describe('The subject name of this certificate.'),
  'thumbprint?': type('string').describe('The certificate thumbprint.'),
  'validationState?': type(
    "'CERTIFICATE_VALIDATION_STATE_UNSPECIFIED' | 'VALIDATION_SUCCESSFUL' | 'VALIDATION_FAILED'",
  ).describe('Validation state of this certificate.'),
  'validityExpirationTime?': type('string').describe(
    'Certificate not valid at or after this timestamp.',
  ),
  'validityStartTime?': type('string').describe('Certificate not valid before this timestamp.'),
})
  .describe('Stores information about a certificate.')
  .configure({ ref: 'CertificateAttributes' })

export type CertificateAttributes = typeof CertificateAttributesSchema.infer

export const EndpointVerificationSpecificAttributesSchema = type({
  'certificateAttributes?': type(CertificateAttributesSchema)
    .array()
    .describe('Details of certificates.'),
})
  .describe(
    'Resource representing the Endpoint Verification-specific attributes of a Device. https://cloud.google.com/endpoint-verification/docs/overview',
  )
  .configure({ ref: 'EndpointVerificationSpecificAttributes' })

export type EndpointVerificationSpecificAttributes =
  typeof EndpointVerificationSpecificAttributesSchema.infer

export const DeviceSchema = type({
  'androidSpecificAttributes?': AndroidAttributesSchema.describe(
    'Output only. Attributes specific to Android devices.',
  ),
  'assetTag?': type('string').describe('Asset tag of the device.'),
  'basebandVersion?': type('string').describe('Output only. Baseband version of the device.'),
  'bootloaderVersion?': type('string').describe(
    'Output only. Device bootloader version. Example: 0.6.7.',
  ),
  'brand?': type('string').describe('Output only. Device brand. Example: Samsung.'),
  'buildNumber?': type('string').describe('Output only. Build number of the device.'),
  'clientTypes?': type(
    "'CLIENT_TYPE_UNSPECIFIED' | 'DRIVE_FS' | 'FUNDAMENTAL' | 'ENDPOINT_VERIFICATION' | 'WINDOWS_ADVANCED' | 'GOOGLE_CREDENTIALS_PROVIDER_FOR_WINDOWS'",
  )
    .array()
    .describe('List of the clients the device is reporting to.'),
  'compromisedState?': type(
    "'COMPROMISED_STATE_UNSPECIFIED' | 'COMPROMISED' | 'UNCOMPROMISED'",
  ).describe('Output only. Represents whether the Device is compromised.'),
  'createTime?': type('string').describe(
    'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
  ),
  'deviceId?': type('string').describe('Unique identifier for the device.'),
  'deviceType?': type(
    "'DEVICE_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'GOOGLE_SYNC' | 'WINDOWS' | 'MAC_OS' | 'LINUX' | 'CHROME_OS'",
  ).describe('Output only. Type of device.'),
  'enabledDeveloperOptions?': type('boolean').describe(
    'Output only. Whether developer options is enabled on device.',
  ),
  'enabledUsbDebugging?': type('boolean').describe(
    'Output only. Whether USB debugging is enabled on device.',
  ),
  'encryptionState?': type(
    "'ENCRYPTION_STATE_UNSPECIFIED' | 'UNSUPPORTED_BY_DEVICE' | 'ENCRYPTED' | 'NOT_ENCRYPTED'",
  ).describe('Output only. Device encryption state.'),
  'endpointVerificationSpecificAttributes?': EndpointVerificationSpecificAttributesSchema.describe(
    'Output only. Attributes specific to Endpoint Verification devices.',
  ),
  'hostname?': type('string').describe('Host name of the device.'),
  'imei?': type('string').describe(
    'Output only. IMEI number of device if GSM device; empty otherwise.',
  ),
  'kernelVersion?': type('string').describe('Output only. Kernel version of the device.'),
  'lastSyncTime?': type('string').describe(
    'Most recent time when device synced with this service.',
  ),
  'managementState?': type(
    "'MANAGEMENT_STATE_UNSPECIFIED' | 'APPROVED' | 'BLOCKED' | 'PENDING' | 'UNPROVISIONED' | 'WIPING' | 'WIPED'",
  ).describe('Output only. Management state of the device'),
  'manufacturer?': type('string').describe('Output only. Device manufacturer. Example: Motorola.'),
  'meid?': type('string').describe(
    'Output only. MEID number of device if CDMA device; empty otherwise.',
  ),
  'model?': type('string').describe('Output only. Model name of device. Example: Pixel 3.'),
  'name?': type('string').describe(
    'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device_id}`, where device_id is the unique id assigned to the Device.',
  ),
  'networkOperator?': type('string').describe(
    'Output only. Mobile or network operator of device, if available.',
  ),
  'osVersion?': type('string').describe(
    'Output only. OS version of the device. Example: Android 8.1.0.',
  ),
  'otherAccounts?': type('string[]').describe(
    'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
  ),
  'ownerType?': type("'DEVICE_OWNERSHIP_UNSPECIFIED' | 'COMPANY' | 'BYOD'").describe(
    'Output only. Whether the device is owned by the company or an individual',
  ),
  'releaseVersion?': type('string').describe('Output only. OS release version. Example: 6.0.'),
  'securityPatchTime?': type('string').describe(
    'Output only. OS security patch update time on device.',
  ),
  'serialNumber?': type('string').describe('Serial Number of device. Example: HT82V1A01076.'),
  'wifiMacAddresses?': type('string[]').describe('WiFi MAC addresses of device.'),
})
  .describe(
    'A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  )
  .configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const CancelWipeDeviceResponseSchema = type({
  'device?': DeviceSchema.describe(
    'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
  ),
})
  .describe('Response message for cancelling an unfinished device wipe.')
  .configure({ ref: 'CancelWipeDeviceResponse' })

export type CancelWipeDeviceResponse = typeof CancelWipeDeviceResponseSchema.infer

export const CancelWipeDeviceUserRequestSchema = type({
  'customer?': type('string').describe(
    "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
  ),
})
  .describe('Request message for cancelling an unfinished user account wipe.')
  .configure({ ref: 'CancelWipeDeviceUserRequest' })

export type CancelWipeDeviceUserRequest = typeof CancelWipeDeviceUserRequestSchema.infer

export const CancelWipeDeviceUserResponseSchema = type({
  'deviceUser?': DeviceUserSchema.describe('Resultant DeviceUser object for the action.'),
})
  .describe('Response message for cancelling an unfinished user account wipe.')
  .configure({ ref: 'CancelWipeDeviceUserResponse' })

export type CancelWipeDeviceUserResponse = typeof CancelWipeDeviceUserResponseSchema.infer

export const CheckTransitiveMembershipResponseSchema = type({
  'hasMembership?': type('boolean').describe(
    'Response does not include the possible roles of a member since the behavior of this rpc is not all-or-nothing unlike the other rpcs. So, it may not be possible to list all the roles definitively, due to possible lack of authorization in some of the paths.',
  ),
})
  .describe('The response message for MembershipsService.CheckTransitiveMembership.')
  .configure({ ref: 'CheckTransitiveMembershipResponse' })

export type CheckTransitiveMembershipResponse = typeof CheckTransitiveMembershipResponseSchema.infer

export const CustomAttributeValueSchema = type({
  'boolValue?': type('boolean').describe('Represents a boolean value.'),
  'numberValue?': type('number').describe('Represents a double value.'),
  'stringValue?': type('string').describe('Represents a string value.'),
})
  .describe('Additional custom attribute values may be one of these types')
  .configure({ ref: 'CustomAttributeValue' })

export type CustomAttributeValue = typeof CustomAttributeValueSchema.infer

export const ClientStateSchema = type({
  'assetTags?': type('string[]').describe('The caller can specify asset tags for this resource'),
  'complianceState?': type(
    "'COMPLIANCE_STATE_UNSPECIFIED' | 'COMPLIANT' | 'NON_COMPLIANT'",
  ).describe('The compliance state of the resource as specified by the API client.'),
  'createTime?': type('string').describe(
    'Output only. The time the client state data was created.',
  ),
  'customId?': type('string').describe(
    'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
  ),
  'etag?': type('string').describe(
    'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
  ),
  'healthScore?': type(
    "'HEALTH_SCORE_UNSPECIFIED' | 'VERY_POOR' | 'POOR' | 'NEUTRAL' | 'GOOD' | 'VERY_GOOD'",
  ).describe('The Health score of the resource'),
  'keyValuePairs?': type({ '[string]': CustomAttributeValueSchema }).describe(
    'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
  ),
  'lastUpdateTime?': type('string').describe(
    'Output only. The time the client state data was last updated.',
  ),
  'managed?': type("'MANAGED_STATE_UNSPECIFIED' | 'MANAGED' | 'UNMANAGED'").describe(
    'The management state of the resource as specified by the API client.',
  ),
  'name?': type('string').describe(
    'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device_id}/deviceUsers/{device_user_id}/clientState/{partner_id}`, where partner_id corresponds to the partner storing the data.',
  ),
  'ownerType?': type(
    "'OWNER_TYPE_UNSPECIFIED' | 'OWNER_TYPE_CUSTOMER' | 'OWNER_TYPE_PARTNER'",
  ).describe('Output only. The owner of the ClientState'),
  'scoreReason?': type('string').describe('A descriptive cause of the health score.'),
})
  .describe(
    'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  )
  .configure({ ref: 'ClientState' })

export type ClientState = typeof ClientStateSchema.infer

export const CreateDeviceRequestSchema = type({
  'customer?': type('string').describe(
    "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
  ),
  'device?': DeviceSchema.describe(
    'Required. The device to be created. The name field within this device is ignored in the create method. A new name is created by the method, and returned within the response. Only the fields `device_type`, `serial_number` and `asset_tag` (if present) are used to create the device. All other fields are ignored. The `device_type` and `serial_number` fields are required.',
  ),
})
  .describe('Request message for creating a Company Owned device.')
  .configure({ ref: 'CreateDeviceRequest' })

export type CreateDeviceRequest = typeof CreateDeviceRequestSchema.infer

export const CreateInboundSamlSsoProfileOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSamlSsoProfilesService.CreateInboundSamlSsoProfile.')
  .configure({ ref: 'CreateInboundSamlSsoProfileOperationMetadata' })

export type CreateInboundSamlSsoProfileOperationMetadata =
  typeof CreateInboundSamlSsoProfileOperationMetadataSchema.infer

export const CreateInboundSsoAssignmentOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSsoAssignmentsService.CreateInboundSsoAssignment.')
  .configure({ ref: 'CreateInboundSsoAssignmentOperationMetadata' })

export type CreateInboundSsoAssignmentOperationMetadata =
  typeof CreateInboundSsoAssignmentOperationMetadataSchema.infer

export const DeleteIdpCredentialOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSamlSsoProfilesService.DeleteIdpCredential.')
  .configure({ ref: 'DeleteIdpCredentialOperationMetadata' })

export type DeleteIdpCredentialOperationMetadata =
  typeof DeleteIdpCredentialOperationMetadataSchema.infer

export const DeleteInboundSamlSsoProfileOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSamlSsoProfilesService.DeleteInboundSamlSsoProfile.')
  .configure({ ref: 'DeleteInboundSamlSsoProfileOperationMetadata' })

export type DeleteInboundSamlSsoProfileOperationMetadata =
  typeof DeleteInboundSamlSsoProfileOperationMetadataSchema.infer

export const DeleteInboundSsoAssignmentOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSsoAssignmentsService.DeleteInboundSsoAssignment.')
  .configure({ ref: 'DeleteInboundSsoAssignmentOperationMetadata' })

export type DeleteInboundSsoAssignmentOperationMetadata =
  typeof DeleteInboundSsoAssignmentOperationMetadataSchema.infer

export const DsaPublicKeyInfoSchema = type({
  'keySize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Key size in bits (size of parameter P).',
  ),
})
  .describe('Information of a DSA public key.')
  .configure({ ref: 'DsaPublicKeyInfo' })

export type DsaPublicKeyInfo = typeof DsaPublicKeyInfoSchema.infer

export const DynamicGroupQuerySchema = type({
  'query?': type('string').describe(
    "Query that determines the memberships of the dynamic group. Examples: All users with at least one `organizations.department` of engineering. `user.organizations.exists(org, org.department=='engineering')` All users with at least one location that has `area` of `foo` and `building_id` of `bar`. `user.locations.exists(loc, loc.area=='foo' && loc.building_id=='bar')` All users with any variation of the name John Doe (case-insensitive queries add `equalsIgnoreCase()` to the value being queried). `user.name.value.equalsIgnoreCase('jOhn DoE')`",
  ),
  'resourceType?': "'RESOURCE_TYPE_UNSPECIFIED' | 'USER'",
})
  .describe('Defines a query on a resource.')
  .configure({ ref: 'DynamicGroupQuery' })

export type DynamicGroupQuery = typeof DynamicGroupQuerySchema.infer

export const DynamicGroupStatusSchema = type({
  'status?': type(
    "'STATUS_UNSPECIFIED' | 'UP_TO_DATE' | 'UPDATING_MEMBERSHIPS' | 'INVALID_QUERY'",
  ).describe('Status of the dynamic group.'),
  'statusTime?': type('string').describe(
    'The latest time at which the dynamic group is guaranteed to be in the given status. If status is `UP_TO_DATE`, the latest time at which the dynamic group was confirmed to be up-to-date. If status is `UPDATING_MEMBERSHIPS`, the time at which dynamic group was created.',
  ),
})
  .describe('The current status of a dynamic group along with timestamp.')
  .configure({ ref: 'DynamicGroupStatus' })

export type DynamicGroupStatus = typeof DynamicGroupStatusSchema.infer

export const DynamicGroupMetadataSchema = type({
  'queries?': type(DynamicGroupQuerySchema)
    .array()
    .describe(
      'Memberships will be the union of all queries. Only one entry with USER resource is currently supported. Customers can create up to 100 dynamic groups.',
    ),
  'status?': DynamicGroupStatusSchema.describe('Output only. Status of the dynamic group.'),
})
  .describe('Dynamic group metadata like queries and status.')
  .configure({ ref: 'DynamicGroupMetadata' })

export type DynamicGroupMetadata = typeof DynamicGroupMetadataSchema.infer

export const EntityKeySchema = type({
  'id?': type('string').describe(
    "The ID of the entity. For Google-managed entities, the `id` must be the email address of an existing group or user. For external-identity-mapped entities, the `id` must be a string conforming to the Identity Source's requirements. Must be unique within a `namespace`.",
  ),
  'namespace?': type('string').describe(
    'The namespace in which the entity exists. If not specified, the `EntityKey` represents a Google-managed entity such as a Google user or a Google Group. If specified, the `EntityKey` represents an external-identity-mapped group. The namespace must correspond to an identity source created in Admin Console and must be in the form of `identitysources/{identity_source_id}`.',
  ),
})
  .describe(
    'A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s.',
  )
  .configure({ ref: 'EntityKey' })

export type EntityKey = typeof EntityKeySchema.infer

export const ExpiryDetailSchema = type({
  'expireTime?': type('string').describe('The time at which the `MembershipRole` will expire.'),
})
  .describe('The `MembershipRole` expiry details.')
  .configure({ ref: 'ExpiryDetail' })

export type ExpiryDetail = typeof ExpiryDetailSchema.infer

export const MembershipRoleRestrictionEvaluationSchema = type({
  'state?': type(
    "'STATE_UNSPECIFIED' | 'COMPLIANT' | 'FORWARD_COMPLIANT' | 'NON_COMPLIANT' | 'EVALUATING'",
  ).describe('Output only. The current state of the restriction'),
})
  .describe('The evaluated state of this restriction.')
  .configure({ ref: 'MembershipRoleRestrictionEvaluation' })

export type MembershipRoleRestrictionEvaluation =
  typeof MembershipRoleRestrictionEvaluationSchema.infer

export const RestrictionEvaluationsSchema = type({
  'memberRestrictionEvaluation?': MembershipRoleRestrictionEvaluationSchema.describe(
    'Evaluation of the member restriction applied to this membership. Empty if the user lacks permission to view the restriction evaluation.',
  ),
})
  .describe('Evaluations of restrictions applied to parent group on this membership.')
  .configure({ ref: 'RestrictionEvaluations' })

export type RestrictionEvaluations = typeof RestrictionEvaluationsSchema.infer

export const MembershipRoleSchema = type({
  'expiryDetail?': ExpiryDetailSchema.describe(
    'The expiry details of the `MembershipRole`. Expiry details are only supported for `MEMBER` `MembershipRoles`. May be set if `name` is `MEMBER`. Must not be set if `name` is any other value.',
  ),
  'name?': type('string').describe(
    'The name of the `MembershipRole`. Must be one of `OWNER`, `MANAGER`, `MEMBER`.',
  ),
  'restrictionEvaluations?': RestrictionEvaluationsSchema.describe(
    'Evaluations of restrictions applied to parent group on this membership.',
  ),
})
  .describe(
    'A membership role within the Cloud Identity Groups API. A `MembershipRole` defines the privileges granted to a `Membership`.',
  )
  .configure({ ref: 'MembershipRole' })

export type MembershipRole = typeof MembershipRoleSchema.infer

export const MembershipSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time when the `Membership` was created.',
  ),
  'deliverySetting?': type(
    "'DELIVERY_SETTING_UNSPECIFIED' | 'ALL_MAIL' | 'DIGEST' | 'DAILY' | 'NONE' | 'DISABLED'",
  ).describe('Output only. Delivery setting associated with the membership.'),
  'memberKey?': EntityKeySchema.describe(
    'Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
  ),
  'name?': type('string').describe(
    'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
  ),
  'preferredMemberKey?': EntityKeySchema.describe(
    'Required. Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
  ),
  'roles?': type(MembershipRoleSchema)
    .array()
    .describe(
      'The `MembershipRole`s that apply to the `Membership`. If unspecified, defaults to a single `MembershipRole` with `name` `MEMBER`. Must not contain duplicate `MembershipRole`s with the same `name`.',
    ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'USER' | 'SERVICE_ACCOUNT' | 'GROUP' | 'SHARED_DRIVE' | 'OTHER'",
  ).describe('Output only. The type of the membership.'),
  'updateTime?': type('string').describe(
    'Output only. The time when the `Membership` was last updated.',
  ),
})
  .describe(
    'A membership within the Cloud Identity Groups API. A `Membership` defines a relationship between a `Group` and an entity belonging to that `Group`, referred to as a "member".',
  )
  .configure({ ref: 'Membership' })

export type Membership = typeof MembershipSchema.infer

export const MembershipAdjacencyListSchema = type({
  'edges?': type(MembershipSchema)
    .array()
    .describe(
      'Each edge contains information about the member that belongs to this group. Note: Fields returned here will help identify the specific Membership resource (e.g name, preferred_member_key and role), but may not be a comprehensive list of all fields.',
    ),
  'group?': type('string').describe('Resource name of the group that the members belong to.'),
})
  .describe("Membership graph's path information as an adjacency list.")
  .configure({ ref: 'MembershipAdjacencyList' })

export type MembershipAdjacencyList = typeof MembershipAdjacencyListSchema.infer

export const PosixGroupSchema = type({
  'gid?': type('string').describe('GID of the POSIX group.'),
  'name?': type('string').describe('Name of the POSIX group.'),
  'systemId?': type('string').describe(
    'System identifier for which group name and gid apply to. If not specified it will default to empty value.',
  ),
})
  .describe('POSIX Group definition to represent a group in a POSIX compliant system.')
  .configure({ ref: 'PosixGroup' })

export type PosixGroup = typeof PosixGroupSchema.infer

export const GroupSchema = type({
  'additionalGroupKeys?': type(EntityKeySchema)
    .array()
    .describe('Output only. Additional group keys associated with the Group.'),
  'createTime?': type('string').describe('Output only. The time when the `Group` was created.'),
  'description?': type('string').describe(
    'An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.',
  ),
  'displayName?': type('string').describe('The display name of the `Group`.'),
  'dynamicGroupMetadata?': DynamicGroupMetadataSchema.describe(
    'Optional. Dynamic group metadata like queries and status.',
  ),
  'groupKey?': EntityKeySchema.describe('Required. The `EntityKey` of the `Group`.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Required. One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value.',
  ),
  'name?': type('string').describe(
    'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
  ),
  'parent?': type('string').describe(
    'Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/{identity_source}` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/{customer_id}` for Google Groups. The `customer_id` must begin with "C" (for example, \'C046psxkn\'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)',
  ),
  'posixGroups?': type(PosixGroupSchema)
    .array()
    .describe('Optional. The POSIX groups associated with the `Group`.'),
  'updateTime?': type('string').describe(
    'Output only. The time when the `Group` was last updated.',
  ),
})
  .describe(
    'A group within the Cloud Identity Groups API. A `Group` is a collection of entities, where each entity is either a user, another group, or a service account.',
  )
  .configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const GetMembershipGraphResponseSchema = type({
  'adjacencyList?': type(MembershipAdjacencyListSchema)
    .array()
    .describe("The membership graph's path information represented as an adjacency list."),
  'groups?': type(GroupSchema)
    .array()
    .describe(
      "The resources representing each group in the adjacency list. Each group in this list can be correlated to a 'group' of the MembershipAdjacencyList using the 'name' of the Group resource.",
    ),
})
  .describe('The response message for MembershipsService.GetMembershipGraph.')
  .configure({ ref: 'GetMembershipGraphResponse' })

export type GetMembershipGraphResponse = typeof GetMembershipGraphResponseSchema.infer

export const GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema = type({
  'enabledUnknownSources?': type('boolean').describe(
    'Whether applications from unknown sources can be installed on device.',
  ),
  'ownerProfileAccount?': type('boolean').describe(
    'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
  ),
  'ownershipPrivilege?': type(
    "'OWNERSHIP_PRIVILEGE_UNSPECIFIED' | 'DEVICE_ADMINISTRATOR' | 'PROFILE_OWNER' | 'DEVICE_OWNER'",
  ).describe('Ownership privileges on device.'),
  'supportsWorkProfile?': type('boolean').describe(
    'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
  ),
})
  .describe('Resource representing the Android specific attributes of a Device.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1AndroidAttributes' })

export type GoogleAppsCloudidentityDevicesV1AndroidAttributes =
  typeof GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema.infer

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema = type({})
  .describe('Metadata for ApproveDeviceUser LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadata' })

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadata =
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1DeviceUserSchema = type({
  'compromisedState?': type(
    "'COMPROMISED_STATE_UNSPECIFIED' | 'COMPROMISED' | 'NOT_COMPROMISED'",
  ).describe('Compromised State of the DeviceUser object'),
  'createTime?': type('string').describe('When the user first signed in to the device'),
  'firstSyncTime?': type('string').describe(
    'Output only. Most recent time when user registered with this service.',
  ),
  'languageCode?': type('string').describe(
    'Output only. Default locale used on device, in IETF BCP-47 format.',
  ),
  'lastSyncTime?': type('string').describe(
    'Output only. Last time when user synced with policies.',
  ),
  'managementState?': type(
    "'MANAGEMENT_STATE_UNSPECIFIED' | 'WIPING' | 'WIPED' | 'APPROVED' | 'BLOCKED' | 'PENDING_APPROVAL' | 'UNENROLLED'",
  ).describe('Output only. Management state of the user on the device.'),
  'name?': type('string').describe(
    "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device}/deviceUsers/{device_user}`, where `device_user` uniquely identifies a user's use of a device.",
  ),
  'passwordState?': type(
    "'PASSWORD_STATE_UNSPECIFIED' | 'PASSWORD_SET' | 'PASSWORD_NOT_SET'",
  ).describe('Password state of the DeviceUser object'),
  'userAgent?': type('string').describe(
    'Output only. User agent on the device for this specific user',
  ),
  'userEmail?': type('string').describe('Email address of the user registered on the device.'),
})
  .describe(
    "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  )
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1DeviceUser' })

export type GoogleAppsCloudidentityDevicesV1DeviceUser =
  typeof GoogleAppsCloudidentityDevicesV1DeviceUserSchema.infer

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema = type({
  'deviceUser?': GoogleAppsCloudidentityDevicesV1DeviceUserSchema.describe(
    'Resultant DeviceUser object for the action.',
  ),
})
  .describe('Response message for approving the device to access user data.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponse' })

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponse =
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema.infer

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema = type({})
  .describe('Metadata for BlockDeviceUser LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadata' })

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadata =
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema = type({
  'deviceUser?': GoogleAppsCloudidentityDevicesV1DeviceUserSchema.describe(
    'Resultant DeviceUser object for the action.',
  ),
})
  .describe('Response message for blocking the device from accessing user data.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponse' })

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponse =
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema.infer

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema = type({})
  .describe('Metadata for CancelWipeDevice LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadata' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadata =
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1DeviceSchema = type({
  'androidSpecificAttributes?': GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema.describe(
    'Output only. Attributes specific to Android devices.',
  ),
  'assetTag?': type('string').describe('Asset tag of the device.'),
  'basebandVersion?': type('string').describe('Output only. Baseband version of the device.'),
  'bootloaderVersion?': type('string').describe(
    'Output only. Device bootloader version. Example: 0.6.7.',
  ),
  'brand?': type('string').describe('Output only. Device brand. Example: Samsung.'),
  'buildNumber?': type('string').describe('Output only. Build number of the device.'),
  'compromisedState?': type(
    "'COMPROMISED_STATE_UNSPECIFIED' | 'COMPROMISED' | 'UNCOMPROMISED'",
  ).describe('Output only. Represents whether the Device is compromised.'),
  'createTime?': type('string').describe(
    'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
  ),
  'deviceId?': type('string').describe('Unique identifier for the device.'),
  'deviceType?': type(
    "'DEVICE_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'GOOGLE_SYNC' | 'WINDOWS' | 'MAC_OS' | 'LINUX' | 'CHROME_OS'",
  ).describe('Output only. Type of device.'),
  'enabledDeveloperOptions?': type('boolean').describe(
    'Output only. Whether developer options is enabled on device.',
  ),
  'enabledUsbDebugging?': type('boolean').describe(
    'Output only. Whether USB debugging is enabled on device.',
  ),
  'encryptionState?': type(
    "'ENCRYPTION_STATE_UNSPECIFIED' | 'UNSUPPORTED_BY_DEVICE' | 'ENCRYPTED' | 'NOT_ENCRYPTED'",
  ).describe('Output only. Device encryption state.'),
  'imei?': type('string').describe(
    'Output only. IMEI number of device if GSM device; empty otherwise.',
  ),
  'kernelVersion?': type('string').describe('Output only. Kernel version of the device.'),
  'lastSyncTime?': type('string').describe(
    'Most recent time when device synced with this service.',
  ),
  'managementState?': type(
    "'MANAGEMENT_STATE_UNSPECIFIED' | 'APPROVED' | 'BLOCKED' | 'PENDING' | 'UNPROVISIONED' | 'WIPING' | 'WIPED'",
  ).describe('Output only. Management state of the device'),
  'manufacturer?': type('string').describe('Output only. Device manufacturer. Example: Motorola.'),
  'meid?': type('string').describe(
    'Output only. MEID number of device if CDMA device; empty otherwise.',
  ),
  'model?': type('string').describe('Output only. Model name of device. Example: Pixel 3.'),
  'name?': type('string').describe(
    'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device}`, where device is the unique id assigned to the Device.',
  ),
  'networkOperator?': type('string').describe(
    'Output only. Mobile or network operator of device, if available.',
  ),
  'osVersion?': type('string').describe(
    'Output only. OS version of the device. Example: Android 8.1.0.',
  ),
  'otherAccounts?': type('string[]').describe(
    'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
  ),
  'ownerType?': type("'DEVICE_OWNERSHIP_UNSPECIFIED' | 'COMPANY' | 'BYOD'").describe(
    'Output only. Whether the device is owned by the company or an individual',
  ),
  'releaseVersion?': type('string').describe('Output only. OS release version. Example: 6.0.'),
  'securityPatchTime?': type('string').describe(
    'Output only. OS security patch update time on device.',
  ),
  'serialNumber?': type('string').describe('Serial Number of device. Example: HT82V1A01076.'),
  'wifiMacAddresses?': type('string[]').describe('WiFi MAC addresses of device.'),
})
  .describe(
    ' A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  )
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1Device' })

export type GoogleAppsCloudidentityDevicesV1Device =
  typeof GoogleAppsCloudidentityDevicesV1DeviceSchema.infer

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema = type({
  'device?': GoogleAppsCloudidentityDevicesV1DeviceSchema.describe(
    'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
  ),
})
  .describe('Response message for cancelling an unfinished device wipe.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponse' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponse =
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema.infer

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema = type({})
  .describe('Metadata for CancelWipeDeviceUser LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadata' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadata =
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema = type({
  'deviceUser?': GoogleAppsCloudidentityDevicesV1DeviceUserSchema.describe(
    'Resultant DeviceUser object for the action.',
  ),
})
  .describe('Response message for cancelling an unfinished user account wipe.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponse' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponse =
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema.infer

export const GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema = type({
  'boolValue?': type('boolean').describe('Represents a boolean value.'),
  'numberValue?': type('number').describe('Represents a double value.'),
  'stringValue?': type('string').describe('Represents a string value.'),
})
  .describe('Additional custom attribute values may be one of these types')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1CustomAttributeValue' })

export type GoogleAppsCloudidentityDevicesV1CustomAttributeValue =
  typeof GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema.infer

export const GoogleAppsCloudidentityDevicesV1ClientStateSchema = type({
  'assetTags?': type('string[]').describe('The caller can specify asset tags for this resource'),
  'complianceState?': type(
    "'COMPLIANCE_STATE_UNSPECIFIED' | 'COMPLIANT' | 'NON_COMPLIANT'",
  ).describe('The compliance state of the resource as specified by the API client.'),
  'createTime?': type('string').describe(
    'Output only. The time the client state data was created.',
  ),
  'customId?': type('string').describe(
    'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
  ),
  'etag?': type('string').describe(
    'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
  ),
  'healthScore?': type(
    "'HEALTH_SCORE_UNSPECIFIED' | 'VERY_POOR' | 'POOR' | 'NEUTRAL' | 'GOOD' | 'VERY_GOOD'",
  ).describe(
    'The Health score of the resource. The Health score is the callers specification of the condition of the device from a usability point of view. For example, a third-party device management provider may specify a health score based on its compliance with organizational policies.',
  ),
  'keyValuePairs?': type({
    '[string]': GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema,
  }).describe(
    'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
  ),
  'lastUpdateTime?': type('string').describe(
    'Output only. The time the client state data was last updated.',
  ),
  'managed?': type("'MANAGED_STATE_UNSPECIFIED' | 'MANAGED' | 'UNMANAGED'").describe(
    'The management state of the resource as specified by the API client.',
  ),
  'name?': type('string').describe(
    "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device}/deviceUsers/{device_user}/clientState/{partner}`, where partner corresponds to the partner storing the data. For partners belonging to the \"BeyondCorp Alliance\", this is the partner ID specified to you by Google. For all other callers, this is a string of the form: `{customer}-suffix`, where `customer` is your customer ID. The *suffix* is any string the caller specifies. This string will be displayed verbatim in the administration console. This suffix is used in setting up Custom Access Levels in Context-Aware Access. Your organization's customer ID can be obtained from the URL: `GET https://www.googleapis.com/admin/directory/v1/customers/my_customer` The `id` field in the response contains the customer ID starting with the letter 'C'. The customer ID to be used in this API is the string after the letter 'C' (not including 'C')",
  ),
  'ownerType?': type(
    "'OWNER_TYPE_UNSPECIFIED' | 'OWNER_TYPE_CUSTOMER' | 'OWNER_TYPE_PARTNER'",
  ).describe('Output only. The owner of the ClientState'),
  'scoreReason?': type('string').describe('A descriptive cause of the health score.'),
})
  .describe(
    'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  )
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1ClientState' })

export type GoogleAppsCloudidentityDevicesV1ClientState =
  typeof GoogleAppsCloudidentityDevicesV1ClientStateSchema.infer

export const GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema = type({})
  .describe('Metadata for CreateDevice LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1CreateDeviceMetadata' })

export type GoogleAppsCloudidentityDevicesV1CreateDeviceMetadata =
  typeof GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema = type({})
  .describe('Metadata for DeleteDevice LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadata' })

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadata =
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema = type({})
  .describe('Metadata for DeleteDeviceUser LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadata' })

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadata =
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema = type({})
  .describe('Metadata for ListEndpointApps LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadata' })

export type GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadata =
  typeof GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema = type({})
  .describe('Metadata for SignoutDeviceUser LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadata' })

export type GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadata =
  typeof GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema = type({})
  .describe('Metadata for UpdateClientState LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadata' })

export type GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadata =
  typeof GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema = type({})
  .describe('Metadata for UpdateDevice LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadata' })

export type GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadata =
  typeof GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema = type({})
  .describe('Metadata for WipeDevice LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceMetadata' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceMetadata =
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema = type({
  'device?': GoogleAppsCloudidentityDevicesV1DeviceSchema.describe(
    'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
  ),
})
  .describe('Response message for wiping all data on the device.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceResponse' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceResponse =
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema.infer

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema = type({})
  .describe('Metadata for WipeDeviceUser LRO.')
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadata' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadata =
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema.infer

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema = type({
  'deviceUser?': GoogleAppsCloudidentityDevicesV1DeviceUserSchema.describe(
    'Resultant DeviceUser object for the action.',
  ),
})
  .describe("Response message for wiping the user's account from the device.")
  .configure({ ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponse' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponse =
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema.infer

export const TransitiveMembershipRoleSchema = type({
  'role?': type('string').describe(
    'TransitiveMembershipRole in string format. Currently supported TransitiveMembershipRoles: `"MEMBER"`, `"OWNER"`, and `"MANAGER"`.',
  ),
})
  .describe('Message representing the role of a TransitiveMembership.')
  .configure({ ref: 'TransitiveMembershipRole' })

export type TransitiveMembershipRole = typeof TransitiveMembershipRoleSchema.infer

export const GroupRelationSchema = type({
  'displayName?': type('string').describe('Display name for this group.'),
  'group?': type('string').describe('Resource name for this group.'),
  'groupKey?': EntityKeySchema.describe(
    'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels for Group resource.'),
  'relationType?': type(
    "'RELATION_TYPE_UNSPECIFIED' | 'DIRECT' | 'INDIRECT' | 'DIRECT_AND_INDIRECT'",
  ).describe('The relation between the member and the transitive group.'),
  'roles?': type(TransitiveMembershipRoleSchema)
    .array()
    .describe('Membership roles of the member for the group.'),
})
  .describe('Message representing a transitive group of a user or a group.')
  .configure({ ref: 'GroupRelation' })

export type GroupRelation = typeof GroupRelationSchema.infer

export const RsaPublicKeyInfoSchema = type({
  'keySize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Key size in bits (size of the modulus).',
  ),
})
  .describe('Information of a RSA public key.')
  .configure({ ref: 'RsaPublicKeyInfo' })

export type RsaPublicKeyInfo = typeof RsaPublicKeyInfoSchema.infer

export const IdpCredentialSchema = type({
  'dsaKeyInfo?': DsaPublicKeyInfoSchema.describe('Output only. Information of a DSA public key.'),
  'name?': type('string').describe(
    'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.',
  ),
  'rsaKeyInfo?': RsaPublicKeyInfoSchema.describe('Output only. Information of a RSA public key.'),
  'updateTime?': type('string').describe(
    'Output only. Time when the `IdpCredential` was last updated.',
  ),
})
  .describe('Credential for verifying signatures produced by the Identity Provider.')
  .configure({ ref: 'IdpCredential' })

export type IdpCredential = typeof IdpCredentialSchema.infer

export const SamlIdpConfigSchema = type({
  'changePasswordUri?': type('string').describe(
    'The **Change Password URL** of the identity provider. Users will be sent to this URL when changing their passwords at `myaccount.google.com`. This takes precedence over the change password URL configured at customer-level. Must use `HTTPS`.',
  ),
  'entityId?': type('string').describe(
    'Required. The SAML **Entity ID** of the identity provider.',
  ),
  'logoutRedirectUri?': type('string').describe(
    'The **Logout Redirect URL** (sign-out page URL) of the identity provider. When a user clicks the sign-out link on a Google page, they will be redirected to this URL. This is a pure redirect with no attached SAML `LogoutRequest` i.e. SAML single logout is not supported. Must use `HTTPS`.',
  ),
  'singleSignOnServiceUri?': type('string').describe(
    'Required. The `SingleSignOnService` endpoint location (sign-in page URL) of the identity provider. This is the URL where the `AuthnRequest` will be sent. Must use `HTTPS`. Assumed to accept the `HTTP-Redirect` binding.',
  ),
})
  .describe('SAML IDP (identity provider) configuration.')
  .configure({ ref: 'SamlIdpConfig' })

export type SamlIdpConfig = typeof SamlIdpConfigSchema.infer

export const SamlSpConfigSchema = type({
  'assertionConsumerServiceUri?': type('string').describe(
    'Output only. The SAML **Assertion Consumer Service (ACS) URL** to be used for the IDP-initiated login. Assumed to accept response messages via the `HTTP-POST` binding.',
  ),
  'entityId?': type('string').describe(
    'Output only. The SAML **Entity ID** for this service provider.',
  ),
})
  .describe('SAML SP (service provider) configuration.')
  .configure({ ref: 'SamlSpConfig' })

export type SamlSpConfig = typeof SamlSpConfigSchema.infer

export const InboundSamlSsoProfileSchema = type({
  'customer?': type('string').describe(
    'Immutable. The customer. For example: `customers/C0123abc`.',
  ),
  'displayName?': type('string').describe('Human-readable name of the SAML SSO profile.'),
  'idpConfig?': SamlIdpConfigSchema.describe('SAML identity provider configuration.'),
  'name?': type('string').describe(
    'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the SAML SSO profile.',
  ),
  'spConfig?': SamlSpConfigSchema.describe(
    'SAML service provider configuration for this SAML SSO profile. These are the service provider details provided by Google that should be configured on the corresponding identity provider.',
  ),
})
  .describe(
    'A [SAML 2.0](https://www.oasis-open.org/standards#samlv2.0) federation between a Google enterprise customer and a SAML identity provider.',
  )
  .configure({ ref: 'InboundSamlSsoProfile' })

export type InboundSamlSsoProfile = typeof InboundSamlSsoProfileSchema.infer

export const SamlSsoInfoSchema = type({
  'inboundSamlSsoProfile?': type('string').describe(
    'Required. Name of the `InboundSamlSsoProfile` to use. Must be of the form `inboundSamlSsoProfiles/{inbound_saml_sso_profile}`. ',
  ),
})
  .describe('Details that are applicable when `sso_mode` == `SAML_SSO`.')
  .configure({ ref: 'SamlSsoInfo' })

export type SamlSsoInfo = typeof SamlSsoInfoSchema.infer

export const SignInBehaviorSchema = type({
  'redirectCondition?': type("'REDIRECT_CONDITION_UNSPECIFIED' | 'NEVER'").describe(
    'When to redirect sign-ins to the IdP.',
  ),
})
  .describe('Controls sign-in behavior.')
  .configure({ ref: 'SignInBehavior' })

export type SignInBehavior = typeof SignInBehaviorSchema.infer

export const InboundSsoAssignmentSchema = type({
  'customer?': type('string').describe(
    'Immutable. The customer. For example: `customers/C0123abc`.',
  ),
  'name?': type('string').describe(
    'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Inbound SSO Assignment.',
  ),
  'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
  ),
  'samlSsoInfo?': SamlSsoInfoSchema.describe(
    'SAML SSO details. Must be set if and only if `sso_mode` is set to `SAML_SSO`.',
  ),
  'signInBehavior?': SignInBehaviorSchema.describe(
    'Assertions about users assigned to an IdP will always be accepted from that IdP. This controls whether/when Google should redirect a user to the IdP. Unset (defaults) is the recommended configuration.',
  ),
  'ssoMode?': type(
    "'SSO_MODE_UNSPECIFIED' | 'SSO_OFF' | 'SAML_SSO' | 'DOMAIN_WIDE_SAML_IF_ENABLED'",
  ).describe('Inbound SSO behavior.'),
  'targetGroup?': type('string').describe('Immutable. Must be of the form `groups/{group}`.'),
  'targetOrgUnit?': type('string').describe(
    'Immutable. Must be of the form `orgUnits/{org_unit}`.',
  ),
})
  .describe('Targets with "set" SSO assignments and their respective assignments.')
  .configure({ ref: 'InboundSsoAssignment' })

export type InboundSsoAssignment = typeof InboundSsoAssignmentSchema.infer

export const IsInvitableUserResponseSchema = type({
  'isInvitableUser?': type('boolean').describe('Returns true if the email address is invitable.'),
})
  .describe('Response for IsInvitableUser RPC.')
  .configure({ ref: 'IsInvitableUserResponse' })

export type IsInvitableUserResponse = typeof IsInvitableUserResponseSchema.infer

export const ListClientStatesResponseSchema = type({
  'clientStates?': type(ClientStateSchema)
    .array()
    .describe('Client states meeting the list restrictions.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. Empty if there are no more results.',
  ),
})
  .describe('Response message that is returned in LRO result of ListClientStates Operation.')
  .configure({ ref: 'ListClientStatesResponse' })

export type ListClientStatesResponse = typeof ListClientStatesResponseSchema.infer

export const ListDeviceUsersResponseSchema = type({
  'deviceUsers?': type(DeviceUserSchema).array().describe('Devices meeting the list restrictions.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. Empty if there are no more results.',
  ),
})
  .describe('Response message that is returned from the ListDeviceUsers method.')
  .configure({ ref: 'ListDeviceUsersResponse' })

export type ListDeviceUsersResponse = typeof ListDeviceUsersResponseSchema.infer

export const ListDevicesResponseSchema = type({
  'devices?': type(DeviceSchema).array().describe('Devices meeting the list restrictions.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. Empty if there are no more results.',
  ),
})
  .describe('Response message that is returned from the ListDevices method.')
  .configure({ ref: 'ListDevicesResponse' })

export type ListDevicesResponse = typeof ListDevicesResponseSchema.infer

export const ListGroupsResponseSchema = type({
  'groups?': type(GroupSchema)
    .array()
    .describe('The `Group` resources under the specified `parent`.'),
  'nextPageToken?': type('string').describe(
    'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
  ),
})
  .describe('The response message for GroupsService.ListGroups.')
  .configure({ ref: 'ListGroupsResponse' })

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const ListIdpCredentialsResponseSchema = type({
  'idpCredentials?': type(IdpCredentialSchema)
    .array()
    .describe('The IdpCredentials from the specified InboundSamlSsoProfile.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response of the InboundSamlSsoProfilesService.ListIdpCredentials method.')
  .configure({ ref: 'ListIdpCredentialsResponse' })

export type ListIdpCredentialsResponse = typeof ListIdpCredentialsResponseSchema.infer

export const ListInboundSamlSsoProfilesResponseSchema = type({
  'inboundSamlSsoProfiles?': type(InboundSamlSsoProfileSchema)
    .array()
    .describe('List of InboundSamlSsoProfiles.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response of the InboundSamlSsoProfilesService.ListInboundSamlSsoProfiles method.')
  .configure({ ref: 'ListInboundSamlSsoProfilesResponse' })

export type ListInboundSamlSsoProfilesResponse =
  typeof ListInboundSamlSsoProfilesResponseSchema.infer

export const ListInboundSsoAssignmentsResponseSchema = type({
  'inboundSsoAssignments?': type(InboundSsoAssignmentSchema).array().describe('The assignments.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response of the InboundSsoAssignmentsService.ListInboundSsoAssignments method.')
  .configure({ ref: 'ListInboundSsoAssignmentsResponse' })

export type ListInboundSsoAssignmentsResponse = typeof ListInboundSsoAssignmentsResponseSchema.infer

export const ListMembershipsResponseSchema = type({
  'memberships?': type(MembershipSchema)
    .array()
    .describe('The `Membership`s under the specified `parent`.'),
  'nextPageToken?': type('string').describe(
    'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
  ),
})
  .describe('The response message for MembershipsService.ListMemberships.')
  .configure({ ref: 'ListMembershipsResponse' })

export type ListMembershipsResponse = typeof ListMembershipsResponseSchema.infer

export const OrgMembershipSchema = type({
  'member?': type('string').describe(
    'Immutable. Org member id as full resource name. Format for shared drive resource: //drive.googleapis.com/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
  ),
  'memberUri?': type('string').describe(
    'Uri with which you can read the member. This follows https://aip.dev/122 Format for shared drive resource: https://drive.googleapis.com/drive/v3/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
  ),
  'name?': type('string').describe(
    'Required. Immutable. The [resource name](https://cloud.google.com/apis/design/resource_names) of the OrgMembership. Format: orgUnits/{$orgUnitId}/memberships/{$membership} The `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits). The `$membership` shall be of the form `{$entityType};{$memberId}`, where `$entityType` is the enum value of [OrgMembership.EntityType], and `memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource) for OrgMembership.EntityType.SHARED_DRIVE.',
  ),
  'type?': type("'ENTITY_TYPE_UNSPECIFIED' | 'SHARED_DRIVE'").describe(
    'Immutable. Entity type for the org member.',
  ),
})
  .describe(
    'A membership in an OrgUnit. An `OrgMembership` defines a relationship between an `OrgUnit` and an entity belonging to that `OrgUnit`, referred to as a "member".',
  )
  .configure({ ref: 'OrgMembership' })

export type OrgMembership = typeof OrgMembershipSchema.infer

export const ListOrgMembershipsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
  ),
  'orgMemberships?': type(OrgMembershipSchema)
    .array()
    .describe('The non-vacuous membership in an orgUnit.'),
})
  .describe('The response message for OrgMembershipsService.ListOrgMemberships.')
  .configure({ ref: 'ListOrgMembershipsResponse' })

export type ListOrgMembershipsResponse = typeof ListOrgMembershipsResponseSchema.infer

export const UserInvitationSchema = type({
  'mailsSentCount?': type('string').describe('Number of invitation emails sent to the user.'),
  'name?': type('string').describe(
    'Shall be of the form `customers/{customer}/userinvitations/{user_email_address}`.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'NOT_YET_SENT' | 'INVITED' | 'ACCEPTED' | 'DECLINED'",
  ).describe('State of the `UserInvitation`.'),
  'updateTime?': type('string').describe('Time when the `UserInvitation` was last updated.'),
})
  .describe(
    "The `UserInvitation` resource represents an email that can be sent to an unmanaged user account inviting them to join the customer's Google Workspace or Cloud Identity account. An unmanaged account shares an email address domain with the Google Workspace or Cloud Identity account but is not managed by it yet. If the user accepts the `UserInvitation`, the user account will become managed.",
  )
  .configure({ ref: 'UserInvitation' })

export type UserInvitation = typeof UserInvitationSchema.infer

export const ListUserInvitationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The token for the next page. If not empty, indicates that there may be more `UserInvitation` resources that match the listing request; this value can be used in a subsequent ListUserInvitationsRequest to get continued results with the current list call.',
  ),
  'userInvitations?': type(UserInvitationSchema)
    .array()
    .describe('The list of UserInvitation resources.'),
})
  .describe('Response message for UserInvitation listing request.')
  .configure({ ref: 'ListUserInvitationsResponse' })

export type ListUserInvitationsResponse = typeof ListUserInvitationsResponseSchema.infer

export const LookupGroupNameResponseSchema = type({
  'name?': type('string').describe(
    'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Group`.',
  ),
})
  .describe('The response message for GroupsService.LookupGroupName.')
  .configure({ ref: 'LookupGroupNameResponse' })

export type LookupGroupNameResponse = typeof LookupGroupNameResponseSchema.infer

export const LookupMembershipNameResponseSchema = type({
  'name?': type('string').describe(
    'The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Membership`. Must be of the form `groups/{group_id}/memberships/{membership_id}`.',
  ),
})
  .describe('The response message for MembershipsService.LookupMembershipName.')
  .configure({ ref: 'LookupMembershipNameResponse' })

export type LookupMembershipNameResponse = typeof LookupMembershipNameResponseSchema.infer

export const LookupSelfDeviceUsersResponseSchema = type({
  'customer?': type('string').describe(
    'The customer Id that may be passed back to other Devices API methods such as List, Get, etc.',
  ),
  'names?': type('string[]').describe(
    '[Resource names](https://cloud.google.com/apis/design/resource_names) of the DeviceUsers in the format: `devices/{device_id}/deviceUsers/{user_resource_id}`, where device_id is the unique ID assigned to a Device and user_resource_id is the unique user ID',
  ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. Empty if there are no more results.',
  ),
})
  .describe(
    "Response containing resource names of the DeviceUsers associated with the caller's credentials.",
  )
  .configure({ ref: 'LookupSelfDeviceUsersResponse' })

export type LookupSelfDeviceUsersResponse = typeof LookupSelfDeviceUsersResponseSchema.infer

export const MemberRelationSchema = type({
  'member?': type('string').describe('Resource name for this member.'),
  'preferredMemberKey?': type(EntityKeySchema)
    .array()
    .describe(
      'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
    ),
  'relationType?': type(
    "'RELATION_TYPE_UNSPECIFIED' | 'DIRECT' | 'INDIRECT' | 'DIRECT_AND_INDIRECT'",
  ).describe('The relation between the group and the transitive membership.'),
  'roles?': type(TransitiveMembershipRoleSchema)
    .array()
    .describe('The membership role details (i.e name of role and expiry time).'),
})
  .describe('Message representing a transitive membership of a group.')
  .configure({ ref: 'MemberRelation' })

export type MemberRelation = typeof MemberRelationSchema.infer

export const RestrictionEvaluationSchema = type({
  'state?': type(
    "'STATE_UNSPECIFIED' | 'EVALUATING' | 'COMPLIANT' | 'FORWARD_COMPLIANT' | 'NON_COMPLIANT'",
  ).describe('Output only. The current state of the restriction'),
})
  .describe('The evaluated state of this restriction.')
  .configure({ ref: 'RestrictionEvaluation' })

export type RestrictionEvaluation = typeof RestrictionEvaluationSchema.infer

export const MemberRestrictionSchema = type({
  'evaluation?': RestrictionEvaluationSchema.describe(
    'The evaluated state of this restriction on a group.',
  ),
  'query?': type('string').describe(
    'Member Restriction as defined by CEL expression. Supported restrictions are: `member.customer_id` and `member.type`. Valid values for `member.type` are `1`, `2` and `3`. They correspond to USER, SERVICE_ACCOUNT, and GROUP respectively. The value for `member.customer_id` only supports `groupCustomerId()` currently which means the customer id of the group will be used for restriction. Supported operators are `&&`, `||` and `==`, corresponding to AND, OR, and EQUAL. Examples: Allow only service accounts of given customer to be members. `member.type == 2 && member.customer_id == groupCustomerId()` Allow only users or groups to be members. `member.type == 1 || member.type == 3`',
  ),
})
  .describe('The definition of MemberRestriction')
  .configure({ ref: 'MemberRestriction' })

export type MemberRestriction = typeof MemberRestrictionSchema.infer

export const MembershipRelationSchema = type({
  'description?': type('string').describe(
    'An extended description to help users determine the purpose of a `Group`.',
  ),
  'displayName?': type('string').describe('The display name of the `Group`.'),
  'group?': type('string').describe(
    'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
  ),
  'groupKey?': EntityKeySchema.describe('The `EntityKey` of the `Group`.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value.',
  ),
  'membership?': type('string').describe(
    'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
  ),
  'roles?': type(MembershipRoleSchema)
    .array()
    .describe('The `MembershipRole`s that apply to the `Membership`.'),
})
  .describe('Message containing membership relation.')
  .configure({ ref: 'MembershipRelation' })

export type MembershipRelation = typeof MembershipRelationSchema.infer

export const UpdateMembershipRolesParamsSchema = type({
  'fieldMask?': type('string').describe(
    'The fully-qualified names of fields to update. May only contain the field `expiry_detail.expire_time`.',
  ),
  'membershipRole?': MembershipRoleSchema.describe(
    'The `MembershipRole`s to be updated. Only `MEMBER` `MembershipRoles` can currently be updated. May only contain a `MembershipRole` with `name` `MEMBER`.',
  ),
})
  .describe('The details of an update to a `MembershipRole`.')
  .configure({ ref: 'UpdateMembershipRolesParams' })

export type UpdateMembershipRolesParams = typeof UpdateMembershipRolesParamsSchema.infer

export const ModifyMembershipRolesRequestSchema = type({
  'addRoles?': type(MembershipRoleSchema)
    .array()
    .describe(
      'The `MembershipRole`s to be added. Adding or removing roles in the same request as updating roles is not supported. Must not be set if `update_roles_params` is set.',
    ),
  'removeRoles?': type('string[]').describe(
    'The `name`s of the `MembershipRole`s to be removed. Adding or removing roles in the same request as updating roles is not supported. It is not possible to remove the `MEMBER` `MembershipRole`. If you wish to delete a `Membership`, call MembershipsService.DeleteMembership instead. Must not contain `MEMBER`. Must not be set if `update_roles_params` is set.',
  ),
  'updateRolesParams?': type(UpdateMembershipRolesParamsSchema)
    .array()
    .describe(
      'The `MembershipRole`s to be updated. Updating roles in the same request as adding or removing roles is not supported. Must not be set if either `add_roles` or `remove_roles` is set.',
    ),
})
  .describe('The request message for MembershipsService.ModifyMembershipRoles.')
  .configure({ ref: 'ModifyMembershipRolesRequest' })

export type ModifyMembershipRolesRequest = typeof ModifyMembershipRolesRequestSchema.infer

export const ModifyMembershipRolesResponseSchema = type({
  'membership?': MembershipSchema.describe(
    'The `Membership` resource after modifying its `MembershipRole`s.',
  ),
})
  .describe('The response message for MembershipsService.ModifyMembershipRoles.')
  .configure({ ref: 'ModifyMembershipRolesResponse' })

export type ModifyMembershipRolesResponse = typeof ModifyMembershipRolesResponseSchema.infer

export const MoveOrgMembershipRequestSchema = type({
  'customer?': type('string').describe(
    'Required. Immutable. Customer on whose membership change is made. All authorization will happen on the role assignments of this customer. Format: customers/{$customerId} where `$customerId` is the `id` from the [Admin SDK `Customer` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers). You may also use `customers/my_customer` to specify your own organization.',
  ),
  'destinationOrgUnit?': type('string').describe(
    'Required. Immutable. OrgUnit where the membership will be moved to. Format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits).',
  ),
})
  .describe('The request message for OrgMembershipsService.MoveOrgMembership.')
  .configure({ ref: 'MoveOrgMembershipRequest' })

export type MoveOrgMembershipRequest = typeof MoveOrgMembershipRequestSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
})
  .describe(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  )
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
})
  .describe(
    'This resource represents a long-running operation that is the result of a network API call.',
  )
  .configure({ ref: 'Operation' })

export type Operation = typeof OperationSchema.infer

export const SearchDirectGroupsResponseSchema = type({
  'memberships?': type(MembershipRelationSchema)
    .array()
    .describe('List of direct groups satisfying the query.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
  ),
})
  .describe('The response message for MembershipsService.SearchDirectGroups.')
  .configure({ ref: 'SearchDirectGroupsResponse' })

export type SearchDirectGroupsResponse = typeof SearchDirectGroupsResponseSchema.infer

export const SearchGroupsResponseSchema = type({
  'groups?': type(GroupSchema)
    .array()
    .describe('The `Group` resources that match the search query.'),
  'nextPageToken?': type('string').describe(
    'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
  ),
})
  .describe('The response message for GroupsService.SearchGroups.')
  .configure({ ref: 'SearchGroupsResponse' })

export type SearchGroupsResponse = typeof SearchGroupsResponseSchema.infer

export const SearchTransitiveGroupsResponseSchema = type({
  'memberships?': type(GroupRelationSchema)
    .array()
    .describe('List of transitive groups satisfying the query.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
  ),
})
  .describe('The response message for MembershipsService.SearchTransitiveGroups.')
  .configure({ ref: 'SearchTransitiveGroupsResponse' })

export type SearchTransitiveGroupsResponse = typeof SearchTransitiveGroupsResponseSchema.infer

export const SearchTransitiveMembershipsResponseSchema = type({
  'memberships?': type(MemberRelationSchema)
    .array()
    .describe('List of transitive memberships satisfying the query.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results.',
  ),
})
  .describe('The response message for MembershipsService.SearchTransitiveMemberships.')
  .configure({ ref: 'SearchTransitiveMembershipsResponse' })

export type SearchTransitiveMembershipsResponse =
  typeof SearchTransitiveMembershipsResponseSchema.infer

export const SecuritySettingsSchema = type({
  'memberRestriction?': MemberRestrictionSchema.describe('The Member Restriction value'),
  'name?': type('string').describe(
    'Output only. The resource name of the security settings. Shall be of the form `groups/{group_id}/securitySettings`.',
  ),
})
  .describe('The definiion of security settings.')
  .configure({ ref: 'SecuritySettings' })

export type SecuritySettings = typeof SecuritySettingsSchema.infer

export const SendUserInvitationRequestSchema = type({})
  .describe('A request to send email for inviting target user corresponding to the UserInvitation.')
  .configure({ ref: 'SendUserInvitationRequest' })

export type SendUserInvitationRequest = typeof SendUserInvitationRequestSchema.infer

export const UpdateInboundSamlSsoProfileOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSamlSsoProfilesService.UpdateInboundSamlSsoProfile.')
  .configure({ ref: 'UpdateInboundSamlSsoProfileOperationMetadata' })

export type UpdateInboundSamlSsoProfileOperationMetadata =
  typeof UpdateInboundSamlSsoProfileOperationMetadataSchema.infer

export const UpdateInboundSsoAssignmentOperationMetadataSchema = type({})
  .describe('LRO response metadata for InboundSsoAssignmentsService.UpdateInboundSsoAssignment.')
  .configure({ ref: 'UpdateInboundSsoAssignmentOperationMetadata' })

export type UpdateInboundSsoAssignmentOperationMetadata =
  typeof UpdateInboundSsoAssignmentOperationMetadataSchema.infer

export const WipeDeviceRequestSchema = type({
  'customer?': type('string').describe(
    "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
  ),
  'removeResetLock?': type('boolean').describe(
    'Optional. Specifies if a user is able to factory reset a device after a Device Wipe. On iOS, this is called "Activation Lock", while on Android, this is known as "Factory Reset Protection". If true, this protection will be removed from the device, so that a user can successfully factory reset. If false, the setting is untouched on the device.',
  ),
})
  .describe('Request message for wiping all data on the device.')
  .configure({ ref: 'WipeDeviceRequest' })

export type WipeDeviceRequest = typeof WipeDeviceRequestSchema.infer

export const WipeDeviceResponseSchema = type({
  'device?': DeviceSchema.describe(
    'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
  ),
})
  .describe('Response message for wiping all data on the device.')
  .configure({ ref: 'WipeDeviceResponse' })

export type WipeDeviceResponse = typeof WipeDeviceResponseSchema.infer

export const WipeDeviceUserRequestSchema = type({
  'customer?': type('string').describe(
    "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
  ),
})
  .describe('Request message for starting an account wipe on device.')
  .configure({ ref: 'WipeDeviceUserRequest' })

export type WipeDeviceUserRequest = typeof WipeDeviceUserRequestSchema.infer

export const WipeDeviceUserResponseSchema = type({
  'deviceUser?': DeviceUserSchema.describe('Resultant DeviceUser object for the action.'),
})
  .describe("Response message for wiping the user's account from the device.")
  .configure({ ref: 'WipeDeviceUserResponse' })

export type WipeDeviceUserResponse = typeof WipeDeviceUserResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-identity.devices':
          'Private Service: https://www.googleapis.com/auth/cloud-identity.devices',
        'https://www.googleapis.com/auth/cloud-identity.devices.lookup': 'See your device details',
        'https://www.googleapis.com/auth/cloud-identity.devices.readonly':
          'Private Service: https://www.googleapis.com/auth/cloud-identity.devices.readonly',
        'https://www.googleapis.com/auth/cloud-identity.groups':
          'See, change, create, and delete any of the Cloud Identity Groups that you can access, including the members of each group',
        'https://www.googleapis.com/auth/cloud-identity.groups.readonly':
          'See any Cloud Identity Groups that you can access, including group members and their emails',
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
        'https://www.googleapis.com/auth/cloud-identity.devices':
          'Private Service: https://www.googleapis.com/auth/cloud-identity.devices',
        'https://www.googleapis.com/auth/cloud-identity.devices.lookup': 'See your device details',
        'https://www.googleapis.com/auth/cloud-identity.devices.readonly':
          'Private Service: https://www.googleapis.com/auth/cloud-identity.devices.readonly',
        'https://www.googleapis.com/auth/cloud-identity.groups':
          'See, change, create, and delete any of the Cloud Identity Groups that you can access, including the members of each group',
        'https://www.googleapis.com/auth/cloud-identity.groups.readonly':
          'See any Cloud Identity Groups that you can access, including group members and their emails',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
