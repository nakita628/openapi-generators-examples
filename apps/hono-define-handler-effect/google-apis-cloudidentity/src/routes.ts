import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AddIdpCredentialOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'LRO response metadata for InboundSamlSsoProfilesService.AddIdpCredential.',
})

export type AddIdpCredentialOperationMetadata = Schema.Schema.Type<
  typeof AddIdpCredentialOperationMetadataSchema
>

export const AddIdpCredentialRequestSchema = Schema.Struct({
  pemData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PEM encoded x509 certificate containing the public key for verifying IdP signatures.',
    }),
  ),
}).annotate({
  description:
    'The request for creating an IdpCredential with its associated payload. An InboundSamlSsoProfile can own up to 2 credentials.',
})

export type AddIdpCredentialRequest = Schema.Schema.Type<typeof AddIdpCredentialRequestSchema>

export const AndroidAttributesSchema = Schema.Struct({
  enabledUnknownSources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether applications from unknown sources can be installed on device.',
    }),
  ),
  ownerProfileAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
    }),
  ),
  ownershipPrivilege: Schema.optionalKey(
    Schema.Literals([
      'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
      'DEVICE_ADMINISTRATOR',
      'PROFILE_OWNER',
      'DEVICE_OWNER',
    ]).annotate({ description: 'Ownership privileges on device.' }),
  ),
  supportsWorkProfile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
    }),
  ),
}).annotate({ description: 'Resource representing the Android specific attributes of a Device.' })

export type AndroidAttributes = Schema.Schema.Type<typeof AndroidAttributesSchema>

export const ApproveDeviceUserRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
    }),
  ),
}).annotate({ description: 'Request message for approving the device to access user data.' })

export type ApproveDeviceUserRequest = Schema.Schema.Type<typeof ApproveDeviceUserRequestSchema>

export const DeviceUserSchema = Schema.Struct({
  compromisedState: Schema.optionalKey(
    Schema.Literals(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED']).annotate({
      description: 'Compromised State of the DeviceUser object',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the user first signed in to the device' }),
  ),
  firstSyncTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Most recent time when user registered with this service.',
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
      readOnly: true,
    }),
  ),
  lastSyncTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last time when user synced with policies.',
      readOnly: true,
    }),
  ),
  managementState: Schema.optionalKey(
    Schema.Literals([
      'MANAGEMENT_STATE_UNSPECIFIED',
      'WIPING',
      'WIPED',
      'APPROVED',
      'BLOCKED',
      'PENDING_APPROVAL',
      'UNENROLLED',
    ]).annotate({
      description: 'Output only. Management state of the user on the device.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device_id}/deviceUsers/{device_user_id}`, where `device_user_id` uniquely identifies a user's use of a device.",
      readOnly: true,
    }),
  ),
  passwordState: Schema.optionalKey(
    Schema.Literals(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET']).annotate({
      description: 'Password state of the DeviceUser object',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. User agent on the device for this specific user',
      readOnly: true,
    }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the user registered on the device.' }),
  ),
}).annotate({
  description:
    "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
})

export type DeviceUser = Schema.Schema.Type<typeof DeviceUserSchema>

export const ApproveDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    DeviceUserSchema.annotate({ description: 'Resultant DeviceUser object for the action.' }),
  ),
}).annotate({ description: 'Response message for approving the device to access user data.' })

export type ApproveDeviceUserResponse = Schema.Schema.Type<typeof ApproveDeviceUserResponseSchema>

export const BlockDeviceUserRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
    }),
  ),
}).annotate({ description: 'Request message for blocking account on device.' })

export type BlockDeviceUserRequest = Schema.Schema.Type<typeof BlockDeviceUserRequestSchema>

export const BlockDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    DeviceUserSchema.annotate({ description: 'Resultant DeviceUser object for the action.' }),
  ),
}).annotate({ description: 'Response message for blocking the device from accessing user data.' })

export type BlockDeviceUserResponse = Schema.Schema.Type<typeof BlockDeviceUserResponseSchema>

export const CancelUserInvitationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request to cancel sent invitation for target email in UserInvitation.',
})

export type CancelUserInvitationRequest = Schema.Schema.Type<
  typeof CancelUserInvitationRequestSchema
>

export const CancelWipeDeviceRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
    }),
  ),
}).annotate({ description: 'Request message for cancelling an unfinished device wipe.' })

export type CancelWipeDeviceRequest = Schema.Schema.Type<typeof CancelWipeDeviceRequestSchema>

export const CertificateTemplateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template id of the template. Example: "1.3.6.1.4.1.311.21.8.15608621.11768144.5720724.16068415.6889630.81.2472537.7784047".',
    }),
  ),
  majorVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Major version of the template. Example: 100.',
    }),
  ),
  minorVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minor version of the template. Example: 12.',
    }),
  ),
}).annotate({ description: 'CertificateTemplate (v3 Extension in X.509).' })

export type CertificateTemplate = Schema.Schema.Type<typeof CertificateTemplateSchema>

export const CertificateAttributesSchema = Schema.Struct({
  certificateTemplate: Schema.optionalKey(
    CertificateTemplateSchema.annotate({
      description: 'The X.509 extension for CertificateTemplate.',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The encoded certificate fingerprint.' }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the issuer of this certificate.' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serial number of the certificate, Example: "123456789".',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subject name of this certificate.' }),
  ),
  thumbprint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The certificate thumbprint.' }),
  ),
  validationState: Schema.optionalKey(
    Schema.Literals([
      'CERTIFICATE_VALIDATION_STATE_UNSPECIFIED',
      'VALIDATION_SUCCESSFUL',
      'VALIDATION_FAILED',
    ]).annotate({ description: 'Validation state of this certificate.' }),
  ),
  validityExpirationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Certificate not valid at or after this timestamp.' }),
  ),
  validityStartTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Certificate not valid before this timestamp.' }),
  ),
}).annotate({ description: 'Stores information about a certificate.' })

export type CertificateAttributes = Schema.Schema.Type<typeof CertificateAttributesSchema>

export const EndpointVerificationSpecificAttributesSchema = Schema.Struct({
  certificateAttributes: Schema.optionalKey(
    Schema.Array(CertificateAttributesSchema).annotate({ description: 'Details of certificates.' }),
  ),
}).annotate({
  description:
    'Resource representing the Endpoint Verification-specific attributes of a Device. https://cloud.google.com/endpoint-verification/docs/overview',
})

export type EndpointVerificationSpecificAttributes = Schema.Schema.Type<
  typeof EndpointVerificationSpecificAttributesSchema
>

export const DeviceSchema = Schema.Struct({
  androidSpecificAttributes: Schema.optionalKey(
    AndroidAttributesSchema.annotate({
      description: 'Output only. Attributes specific to Android devices.',
      readOnly: true,
    }),
  ),
  assetTag: Schema.optionalKey(Schema.String.annotate({ description: 'Asset tag of the device.' })),
  basebandVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Baseband version of the device.',
      readOnly: true,
    }),
  ),
  bootloaderVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Device bootloader version. Example: 0.6.7.',
      readOnly: true,
    }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Device brand. Example: Samsung.',
      readOnly: true,
    }),
  ),
  buildNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Build number of the device.',
      readOnly: true,
    }),
  ),
  clientTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'CLIENT_TYPE_UNSPECIFIED',
        'DRIVE_FS',
        'FUNDAMENTAL',
        'ENDPOINT_VERIFICATION',
        'WINDOWS_ADVANCED',
        'GOOGLE_CREDENTIALS_PROVIDER_FOR_WINDOWS',
      ]),
    ).annotate({ description: 'List of the clients the device is reporting to.' }),
  ),
  compromisedState: Schema.optionalKey(
    Schema.Literals(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED']).annotate({
      description: 'Output only. Represents whether the Device is compromised.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
      readOnly: true,
    }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the device.' }),
  ),
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_TYPE_UNSPECIFIED',
      'ANDROID',
      'IOS',
      'GOOGLE_SYNC',
      'WINDOWS',
      'MAC_OS',
      'LINUX',
      'CHROME_OS',
    ]).annotate({ description: 'Output only. Type of device.', readOnly: true }),
  ),
  enabledDeveloperOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether developer options is enabled on device.',
      readOnly: true,
    }),
  ),
  enabledUsbDebugging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether USB debugging is enabled on device.',
      readOnly: true,
    }),
  ),
  encryptionState: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_STATE_UNSPECIFIED',
      'UNSUPPORTED_BY_DEVICE',
      'ENCRYPTED',
      'NOT_ENCRYPTED',
    ]).annotate({ description: 'Output only. Device encryption state.', readOnly: true }),
  ),
  endpointVerificationSpecificAttributes: Schema.optionalKey(
    EndpointVerificationSpecificAttributesSchema.annotate({
      description: 'Output only. Attributes specific to Endpoint Verification devices.',
      readOnly: true,
    }),
  ),
  hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Host name of the device.' })),
  imei: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
      readOnly: true,
    }),
  ),
  kernelVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Kernel version of the device.',
      readOnly: true,
    }),
  ),
  lastSyncTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Most recent time when device synced with this service.',
    }),
  ),
  managementState: Schema.optionalKey(
    Schema.Literals([
      'MANAGEMENT_STATE_UNSPECIFIED',
      'APPROVED',
      'BLOCKED',
      'PENDING',
      'UNPROVISIONED',
      'WIPING',
      'WIPED',
    ]).annotate({ description: 'Output only. Management state of the device', readOnly: true }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Device manufacturer. Example: Motorola.',
      readOnly: true,
    }),
  ),
  meid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
      readOnly: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Model name of device. Example: Pixel 3.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device_id}`, where device_id is the unique id assigned to the Device.',
      readOnly: true,
    }),
  ),
  networkOperator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Mobile or network operator of device, if available.',
      readOnly: true,
    }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. OS version of the device. Example: Android 8.1.0.',
      readOnly: true,
    }),
  ),
  otherAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
      readOnly: true,
    }),
  ),
  ownerType: Schema.optionalKey(
    Schema.Literals(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD']).annotate({
      description: 'Output only. Whether the device is owned by the company or an individual',
      readOnly: true,
    }),
  ),
  releaseVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. OS release version. Example: 6.0.',
      readOnly: true,
    }),
  ),
  securityPatchTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. OS security patch update time on device.',
      readOnly: true,
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serial Number of device. Example: HT82V1A01076.' }),
  ),
  wifiMacAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'WiFi MAC addresses of device.' }),
  ),
}).annotate({
  description:
    'A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const CancelWipeDeviceResponseSchema = Schema.Struct({
  device: Schema.optionalKey(
    DeviceSchema.annotate({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }),
  ),
}).annotate({ description: 'Response message for cancelling an unfinished device wipe.' })

export type CancelWipeDeviceResponse = Schema.Schema.Type<typeof CancelWipeDeviceResponseSchema>

export const CancelWipeDeviceUserRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
    }),
  ),
}).annotate({ description: 'Request message for cancelling an unfinished user account wipe.' })

export type CancelWipeDeviceUserRequest = Schema.Schema.Type<
  typeof CancelWipeDeviceUserRequestSchema
>

export const CancelWipeDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    DeviceUserSchema.annotate({ description: 'Resultant DeviceUser object for the action.' }),
  ),
}).annotate({ description: 'Response message for cancelling an unfinished user account wipe.' })

export type CancelWipeDeviceUserResponse = Schema.Schema.Type<
  typeof CancelWipeDeviceUserResponseSchema
>

export const CheckTransitiveMembershipResponseSchema = Schema.Struct({
  hasMembership: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Response does not include the possible roles of a member since the behavior of this rpc is not all-or-nothing unlike the other rpcs. So, it may not be possible to list all the roles definitively, due to possible lack of authorization in some of the paths.',
    }),
  ),
}).annotate({
  description: 'The response message for MembershipsService.CheckTransitiveMembership.',
})

export type CheckTransitiveMembershipResponse = Schema.Schema.Type<
  typeof CheckTransitiveMembershipResponseSchema
>

export const CustomAttributeValueSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Represents a boolean value.' }),
  ),
  numberValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Represents a double value.' }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a string value.' }),
  ),
}).annotate({ description: 'Additional custom attribute values may be one of these types' })

export type CustomAttributeValue = Schema.Schema.Type<typeof CustomAttributeValueSchema>

export const ClientStateSchema = Schema.Struct({
  assetTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The caller can specify asset tags for this resource',
    }),
  ),
  complianceState: Schema.optionalKey(
    Schema.Literals(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT']).annotate({
      description: 'The compliance state of the resource as specified by the API client.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the client state data was created.',
      readOnly: true,
    }),
  ),
  customId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
    }),
  ),
  healthScore: Schema.optionalKey(
    Schema.Literals([
      'HEALTH_SCORE_UNSPECIFIED',
      'VERY_POOR',
      'POOR',
      'NEUTRAL',
      'GOOD',
      'VERY_GOOD',
    ]).annotate({ description: 'The Health score of the resource' }),
  ),
  keyValuePairs: Schema.optionalKey(
    Schema.Record(Schema.String, CustomAttributeValueSchema).annotate({
      description:
        'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
    }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the client state data was last updated.',
      readOnly: true,
    }),
  ),
  managed: Schema.optionalKey(
    Schema.Literals(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED']).annotate({
      description: 'The management state of the resource as specified by the API client.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device_id}/deviceUsers/{device_user_id}/clientState/{partner_id}`, where partner_id corresponds to the partner storing the data.',
      readOnly: true,
    }),
  ),
  ownerType: Schema.optionalKey(
    Schema.Literals([
      'OWNER_TYPE_UNSPECIFIED',
      'OWNER_TYPE_CUSTOMER',
      'OWNER_TYPE_PARTNER',
    ]).annotate({ description: 'Output only. The owner of the ClientState', readOnly: true }),
  ),
  scoreReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'A descriptive cause of the health score.' }),
  ),
}).annotate({
  description:
    'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
})

export type ClientState = Schema.Schema.Type<typeof ClientStateSchema>

export const CreateDeviceRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
    }),
  ),
  device: Schema.optionalKey(
    DeviceSchema.annotate({
      description:
        'Required. The device to be created. The name field within this device is ignored in the create method. A new name is created by the method, and returned within the response. Only the fields `device_type`, `serial_number` and `asset_tag` (if present) are used to create the device. All other fields are ignored. The `device_type` and `serial_number` fields are required.',
    }),
  ),
}).annotate({ description: 'Request message for creating a Company Owned device.' })

export type CreateDeviceRequest = Schema.Schema.Type<typeof CreateDeviceRequestSchema>

export const CreateInboundSamlSsoProfileOperationMetadataSchema = Schema.Struct({}).annotate({
  description:
    'LRO response metadata for InboundSamlSsoProfilesService.CreateInboundSamlSsoProfile.',
})

export type CreateInboundSamlSsoProfileOperationMetadata = Schema.Schema.Type<
  typeof CreateInboundSamlSsoProfileOperationMetadataSchema
>

export const CreateInboundSsoAssignmentOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'LRO response metadata for InboundSsoAssignmentsService.CreateInboundSsoAssignment.',
})

export type CreateInboundSsoAssignmentOperationMetadata = Schema.Schema.Type<
  typeof CreateInboundSsoAssignmentOperationMetadataSchema
>

export const DeleteIdpCredentialOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'LRO response metadata for InboundSamlSsoProfilesService.DeleteIdpCredential.',
})

export type DeleteIdpCredentialOperationMetadata = Schema.Schema.Type<
  typeof DeleteIdpCredentialOperationMetadataSchema
>

export const DeleteInboundSamlSsoProfileOperationMetadataSchema = Schema.Struct({}).annotate({
  description:
    'LRO response metadata for InboundSamlSsoProfilesService.DeleteInboundSamlSsoProfile.',
})

export type DeleteInboundSamlSsoProfileOperationMetadata = Schema.Schema.Type<
  typeof DeleteInboundSamlSsoProfileOperationMetadataSchema
>

export const DeleteInboundSsoAssignmentOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'LRO response metadata for InboundSsoAssignmentsService.DeleteInboundSsoAssignment.',
})

export type DeleteInboundSsoAssignmentOperationMetadata = Schema.Schema.Type<
  typeof DeleteInboundSsoAssignmentOperationMetadataSchema
>

export const DsaPublicKeyInfoSchema = Schema.Struct({
  keySize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Key size in bits (size of parameter P).',
    }),
  ),
}).annotate({ description: 'Information of a DSA public key.' })

export type DsaPublicKeyInfo = Schema.Schema.Type<typeof DsaPublicKeyInfoSchema>

export const DynamicGroupQuerySchema = Schema.Struct({
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Query that determines the memberships of the dynamic group. Examples: All users with at least one `organizations.department` of engineering. `user.organizations.exists(org, org.department=='engineering')` All users with at least one location that has `area` of `foo` and `building_id` of `bar`. `user.locations.exists(loc, loc.area=='foo' && loc.building_id=='bar')` All users with any variation of the name John Doe (case-insensitive queries add `equalsIgnoreCase()` to the value being queried). `user.name.value.equalsIgnoreCase('jOhn DoE')`",
    }),
  ),
  resourceType: Schema.optionalKey(Schema.Literals(['RESOURCE_TYPE_UNSPECIFIED', 'USER'])),
}).annotate({ description: 'Defines a query on a resource.' })

export type DynamicGroupQuery = Schema.Schema.Type<typeof DynamicGroupQuerySchema>

export const DynamicGroupStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'UP_TO_DATE',
      'UPDATING_MEMBERSHIPS',
      'INVALID_QUERY',
    ]).annotate({ description: 'Status of the dynamic group.' }),
  ),
  statusTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The latest time at which the dynamic group is guaranteed to be in the given status. If status is `UP_TO_DATE`, the latest time at which the dynamic group was confirmed to be up-to-date. If status is `UPDATING_MEMBERSHIPS`, the time at which dynamic group was created.',
    }),
  ),
}).annotate({ description: 'The current status of a dynamic group along with timestamp.' })

export type DynamicGroupStatus = Schema.Schema.Type<typeof DynamicGroupStatusSchema>

export const DynamicGroupMetadataSchema = Schema.Struct({
  queries: Schema.optionalKey(
    Schema.Array(DynamicGroupQuerySchema).annotate({
      description:
        'Memberships will be the union of all queries. Only one entry with USER resource is currently supported. Customers can create up to 100 dynamic groups.',
    }),
  ),
  status: Schema.optionalKey(
    DynamicGroupStatusSchema.annotate({
      description: 'Output only. Status of the dynamic group.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Dynamic group metadata like queries and status.' })

export type DynamicGroupMetadata = Schema.Schema.Type<typeof DynamicGroupMetadataSchema>

export const EntityKeySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the entity. For Google-managed entities, the `id` must be the email address of an existing group or user. For external-identity-mapped entities, the `id` must be a string conforming to the Identity Source's requirements. Must be unique within a `namespace`.",
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The namespace in which the entity exists. If not specified, the `EntityKey` represents a Google-managed entity such as a Google user or a Google Group. If specified, the `EntityKey` represents an external-identity-mapped group. The namespace must correspond to an identity source created in Admin Console and must be in the form of `identitysources/{identity_source_id}`.',
    }),
  ),
}).annotate({
  description:
    'A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s.',
})

export type EntityKey = Schema.Schema.Type<typeof EntityKeySchema>

export const ExpiryDetailSchema = Schema.Struct({
  expireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the `MembershipRole` will expire.' }),
  ),
}).annotate({ description: 'The `MembershipRole` expiry details.' })

export type ExpiryDetail = Schema.Schema.Type<typeof ExpiryDetailSchema>

export const MembershipRoleRestrictionEvaluationSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'COMPLIANT',
      'FORWARD_COMPLIANT',
      'NON_COMPLIANT',
      'EVALUATING',
    ]).annotate({
      description: 'Output only. The current state of the restriction',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The evaluated state of this restriction.' })

export type MembershipRoleRestrictionEvaluation = Schema.Schema.Type<
  typeof MembershipRoleRestrictionEvaluationSchema
>

export const RestrictionEvaluationsSchema = Schema.Struct({
  memberRestrictionEvaluation: Schema.optionalKey(
    MembershipRoleRestrictionEvaluationSchema.annotate({
      description:
        'Evaluation of the member restriction applied to this membership. Empty if the user lacks permission to view the restriction evaluation.',
    }),
  ),
}).annotate({
  description: 'Evaluations of restrictions applied to parent group on this membership.',
})

export type RestrictionEvaluations = Schema.Schema.Type<typeof RestrictionEvaluationsSchema>

export const MembershipRoleSchema = Schema.Struct({
  expiryDetail: Schema.optionalKey(
    ExpiryDetailSchema.annotate({
      description:
        'The expiry details of the `MembershipRole`. Expiry details are only supported for `MEMBER` `MembershipRoles`. May be set if `name` is `MEMBER`. Must not be set if `name` is any other value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the `MembershipRole`. Must be one of `OWNER`, `MANAGER`, `MEMBER`.',
    }),
  ),
  restrictionEvaluations: Schema.optionalKey(
    RestrictionEvaluationsSchema.annotate({
      description: 'Evaluations of restrictions applied to parent group on this membership.',
    }),
  ),
}).annotate({
  description:
    'A membership role within the Cloud Identity Groups API. A `MembershipRole` defines the privileges granted to a `Membership`.',
})

export type MembershipRole = Schema.Schema.Type<typeof MembershipRoleSchema>

export const MembershipSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the `Membership` was created.',
      readOnly: true,
    }),
  ),
  deliverySetting: Schema.optionalKey(
    Schema.Literals([
      'DELIVERY_SETTING_UNSPECIFIED',
      'ALL_MAIL',
      'DIGEST',
      'DAILY',
      'NONE',
      'DISABLED',
    ]).annotate({
      description: 'Output only. Delivery setting associated with the membership.',
      readOnly: true,
    }),
  ),
  memberKey: Schema.optionalKey(
    EntityKeySchema.annotate({
      description:
        'Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
      readOnly: true,
    }),
  ),
  preferredMemberKey: Schema.optionalKey(
    EntityKeySchema.annotate({
      description:
        'Required. Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(MembershipRoleSchema).annotate({
      description:
        'The `MembershipRole`s that apply to the `Membership`. If unspecified, defaults to a single `MembershipRole` with `name` `MEMBER`. Must not contain duplicate `MembershipRole`s with the same `name`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'USER',
      'SERVICE_ACCOUNT',
      'GROUP',
      'SHARED_DRIVE',
      'OTHER',
    ]).annotate({ description: 'Output only. The type of the membership.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the `Membership` was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A membership within the Cloud Identity Groups API. A `Membership` defines a relationship between a `Group` and an entity belonging to that `Group`, referred to as a "member".',
})

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const MembershipAdjacencyListSchema = Schema.Struct({
  edges: Schema.optionalKey(
    Schema.Array(MembershipSchema).annotate({
      description:
        'Each edge contains information about the member that belongs to this group. Note: Fields returned here will help identify the specific Membership resource (e.g name, preferred_member_key and role), but may not be a comprehensive list of all fields.',
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name of the group that the members belong to.',
    }),
  ),
}).annotate({ description: "Membership graph's path information as an adjacency list." })

export type MembershipAdjacencyList = Schema.Schema.Type<typeof MembershipAdjacencyListSchema>

export const PosixGroupSchema = Schema.Struct({
  gid: Schema.optionalKey(Schema.String.annotate({ description: 'GID of the POSIX group.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the POSIX group.' })),
  systemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System identifier for which group name and gid apply to. If not specified it will default to empty value.',
    }),
  ),
}).annotate({
  description: 'POSIX Group definition to represent a group in a POSIX compliant system.',
})

export type PosixGroup = Schema.Schema.Type<typeof PosixGroupSchema>

export const GroupSchema = Schema.Struct({
  additionalGroupKeys: Schema.optionalKey(
    Schema.Array(EntityKeySchema).annotate({
      description: 'Output only. Additional group keys associated with the Group.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the `Group` was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the `Group`.' }),
  ),
  dynamicGroupMetadata: Schema.optionalKey(
    DynamicGroupMetadataSchema.annotate({
      description: 'Optional. Dynamic group metadata like queries and status.',
    }),
  ),
  groupKey: Schema.optionalKey(
    EntityKeySchema.annotate({ description: 'Required. The `EntityKey` of the `Group`.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Required. One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/{identity_source}` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/{customer_id}` for Google Groups. The `customer_id` must begin with "C" (for example, \'C046psxkn\'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)',
    }),
  ),
  posixGroups: Schema.optionalKey(
    Schema.Array(PosixGroupSchema).annotate({
      description: 'Optional. The POSIX groups associated with the `Group`.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the `Group` was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A group within the Cloud Identity Groups API. A `Group` is a collection of entities, where each entity is either a user, another group, or a service account.',
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GetMembershipGraphResponseSchema = Schema.Struct({
  adjacencyList: Schema.optionalKey(
    Schema.Array(MembershipAdjacencyListSchema).annotate({
      description: "The membership graph's path information represented as an adjacency list.",
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(GroupSchema).annotate({
      description:
        "The resources representing each group in the adjacency list. Each group in this list can be correlated to a 'group' of the MembershipAdjacencyList using the 'name' of the Group resource.",
    }),
  ),
}).annotate({ description: 'The response message for MembershipsService.GetMembershipGraph.' })

export type GetMembershipGraphResponse = Schema.Schema.Type<typeof GetMembershipGraphResponseSchema>

export const GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema = Schema.Struct({
  enabledUnknownSources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether applications from unknown sources can be installed on device.',
    }),
  ),
  ownerProfileAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
    }),
  ),
  ownershipPrivilege: Schema.optionalKey(
    Schema.Literals([
      'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
      'DEVICE_ADMINISTRATOR',
      'PROFILE_OWNER',
      'DEVICE_OWNER',
    ]).annotate({ description: 'Ownership privileges on device.' }),
  ),
  supportsWorkProfile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
    }),
  ),
}).annotate({ description: 'Resource representing the Android specific attributes of a Device.' })

export type GoogleAppsCloudidentityDevicesV1AndroidAttributes = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for ApproveDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceUserSchema = Schema.Struct({
  compromisedState: Schema.optionalKey(
    Schema.Literals(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED']).annotate({
      description: 'Compromised State of the DeviceUser object',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the user first signed in to the device' }),
  ),
  firstSyncTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Most recent time when user registered with this service.',
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
      readOnly: true,
    }),
  ),
  lastSyncTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last time when user synced with policies.',
      readOnly: true,
    }),
  ),
  managementState: Schema.optionalKey(
    Schema.Literals([
      'MANAGEMENT_STATE_UNSPECIFIED',
      'WIPING',
      'WIPED',
      'APPROVED',
      'BLOCKED',
      'PENDING_APPROVAL',
      'UNENROLLED',
    ]).annotate({
      description: 'Output only. Management state of the user on the device.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device}/deviceUsers/{device_user}`, where `device_user` uniquely identifies a user's use of a device.",
      readOnly: true,
    }),
  ),
  passwordState: Schema.optionalKey(
    Schema.Literals(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET']).annotate({
      description: 'Password state of the DeviceUser object',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. User agent on the device for this specific user',
      readOnly: true,
    }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the user registered on the device.' }),
  ),
}).annotate({
  description:
    "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
})

export type GoogleAppsCloudidentityDevicesV1DeviceUser = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1DeviceUserSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    GoogleAppsCloudidentityDevicesV1DeviceUserSchema.annotate({
      description: 'Resultant DeviceUser object for the action.',
    }),
  ),
}).annotate({ description: 'Response message for approving the device to access user data.' })

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponse = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for BlockDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    GoogleAppsCloudidentityDevicesV1DeviceUserSchema.annotate({
      description: 'Resultant DeviceUser object for the action.',
    }),
  ),
}).annotate({ description: 'Response message for blocking the device from accessing user data.' })

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponse = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for CancelWipeDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceSchema = Schema.Struct({
  androidSpecificAttributes: Schema.optionalKey(
    GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema.annotate({
      description: 'Output only. Attributes specific to Android devices.',
      readOnly: true,
    }),
  ),
  assetTag: Schema.optionalKey(Schema.String.annotate({ description: 'Asset tag of the device.' })),
  basebandVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Baseband version of the device.',
      readOnly: true,
    }),
  ),
  bootloaderVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Device bootloader version. Example: 0.6.7.',
      readOnly: true,
    }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Device brand. Example: Samsung.',
      readOnly: true,
    }),
  ),
  buildNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Build number of the device.',
      readOnly: true,
    }),
  ),
  compromisedState: Schema.optionalKey(
    Schema.Literals(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED']).annotate({
      description: 'Output only. Represents whether the Device is compromised.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
      readOnly: true,
    }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the device.' }),
  ),
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_TYPE_UNSPECIFIED',
      'ANDROID',
      'IOS',
      'GOOGLE_SYNC',
      'WINDOWS',
      'MAC_OS',
      'LINUX',
      'CHROME_OS',
    ]).annotate({ description: 'Output only. Type of device.', readOnly: true }),
  ),
  enabledDeveloperOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether developer options is enabled on device.',
      readOnly: true,
    }),
  ),
  enabledUsbDebugging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether USB debugging is enabled on device.',
      readOnly: true,
    }),
  ),
  encryptionState: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_STATE_UNSPECIFIED',
      'UNSUPPORTED_BY_DEVICE',
      'ENCRYPTED',
      'NOT_ENCRYPTED',
    ]).annotate({ description: 'Output only. Device encryption state.', readOnly: true }),
  ),
  imei: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
      readOnly: true,
    }),
  ),
  kernelVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Kernel version of the device.',
      readOnly: true,
    }),
  ),
  lastSyncTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Most recent time when device synced with this service.',
    }),
  ),
  managementState: Schema.optionalKey(
    Schema.Literals([
      'MANAGEMENT_STATE_UNSPECIFIED',
      'APPROVED',
      'BLOCKED',
      'PENDING',
      'UNPROVISIONED',
      'WIPING',
      'WIPED',
    ]).annotate({ description: 'Output only. Management state of the device', readOnly: true }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Device manufacturer. Example: Motorola.',
      readOnly: true,
    }),
  ),
  meid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
      readOnly: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Model name of device. Example: Pixel 3.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device}`, where device is the unique id assigned to the Device.',
      readOnly: true,
    }),
  ),
  networkOperator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Mobile or network operator of device, if available.',
      readOnly: true,
    }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. OS version of the device. Example: Android 8.1.0.',
      readOnly: true,
    }),
  ),
  otherAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
      readOnly: true,
    }),
  ),
  ownerType: Schema.optionalKey(
    Schema.Literals(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD']).annotate({
      description: 'Output only. Whether the device is owned by the company or an individual',
      readOnly: true,
    }),
  ),
  releaseVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. OS release version. Example: 6.0.',
      readOnly: true,
    }),
  ),
  securityPatchTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. OS security patch update time on device.',
      readOnly: true,
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serial Number of device. Example: HT82V1A01076.' }),
  ),
  wifiMacAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'WiFi MAC addresses of device.' }),
  ),
}).annotate({
  description:
    ' A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
})

export type GoogleAppsCloudidentityDevicesV1Device = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1DeviceSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema = Schema.Struct({
  device: Schema.optionalKey(
    GoogleAppsCloudidentityDevicesV1DeviceSchema.annotate({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }),
  ),
}).annotate({ description: 'Response message for cancelling an unfinished device wipe.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponse = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for CancelWipeDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    GoogleAppsCloudidentityDevicesV1DeviceUserSchema.annotate({
      description: 'Resultant DeviceUser object for the action.',
    }),
  ),
}).annotate({ description: 'Response message for cancelling an unfinished user account wipe.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponse = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Represents a boolean value.' }),
  ),
  numberValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Represents a double value.' }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a string value.' }),
  ),
}).annotate({ description: 'Additional custom attribute values may be one of these types' })

export type GoogleAppsCloudidentityDevicesV1CustomAttributeValue = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema
>

export const GoogleAppsCloudidentityDevicesV1ClientStateSchema = Schema.Struct({
  assetTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The caller can specify asset tags for this resource',
    }),
  ),
  complianceState: Schema.optionalKey(
    Schema.Literals(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT']).annotate({
      description: 'The compliance state of the resource as specified by the API client.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the client state data was created.',
      readOnly: true,
    }),
  ),
  customId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
    }),
  ),
  healthScore: Schema.optionalKey(
    Schema.Literals([
      'HEALTH_SCORE_UNSPECIFIED',
      'VERY_POOR',
      'POOR',
      'NEUTRAL',
      'GOOD',
      'VERY_GOOD',
    ]).annotate({
      description:
        'The Health score of the resource. The Health score is the callers specification of the condition of the device from a usability point of view. For example, a third-party device management provider may specify a health score based on its compliance with organizational policies.',
    }),
  ),
  keyValuePairs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema,
    ).annotate({
      description:
        'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
    }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the client state data was last updated.',
      readOnly: true,
    }),
  ),
  managed: Schema.optionalKey(
    Schema.Literals(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED']).annotate({
      description: 'The management state of the resource as specified by the API client.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device}/deviceUsers/{device_user}/clientState/{partner}`, where partner corresponds to the partner storing the data. For partners belonging to the \"BeyondCorp Alliance\", this is the partner ID specified to you by Google. For all other callers, this is a string of the form: `{customer}-suffix`, where `customer` is your customer ID. The *suffix* is any string the caller specifies. This string will be displayed verbatim in the administration console. This suffix is used in setting up Custom Access Levels in Context-Aware Access. Your organization's customer ID can be obtained from the URL: `GET https://www.googleapis.com/admin/directory/v1/customers/my_customer` The `id` field in the response contains the customer ID starting with the letter 'C'. The customer ID to be used in this API is the string after the letter 'C' (not including 'C')",
      readOnly: true,
    }),
  ),
  ownerType: Schema.optionalKey(
    Schema.Literals([
      'OWNER_TYPE_UNSPECIFIED',
      'OWNER_TYPE_CUSTOMER',
      'OWNER_TYPE_PARTNER',
    ]).annotate({ description: 'Output only. The owner of the ClientState', readOnly: true }),
  ),
  scoreReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'A descriptive cause of the health score.' }),
  ),
}).annotate({
  description:
    'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
})

export type GoogleAppsCloudidentityDevicesV1ClientState = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1ClientStateSchema
>

export const GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for CreateDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1CreateDeviceMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for DeleteDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for DeleteDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for ListEndpointApps LRO.' })

export type GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for SignoutDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for UpdateClientState LRO.' })

export type GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for UpdateDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema = Schema.Struct({}).annotate({
  description: 'Metadata for WipeDevice LRO.',
})

export type GoogleAppsCloudidentityDevicesV1WipeDeviceMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema = Schema.Struct({
  device: Schema.optionalKey(
    GoogleAppsCloudidentityDevicesV1DeviceSchema.annotate({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }),
  ),
}).annotate({ description: 'Response message for wiping all data on the device.' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceResponse = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for WipeDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadata = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    GoogleAppsCloudidentityDevicesV1DeviceUserSchema.annotate({
      description: 'Resultant DeviceUser object for the action.',
    }),
  ),
}).annotate({ description: "Response message for wiping the user's account from the device." })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponse = Schema.Schema.Type<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema
>

export const TransitiveMembershipRoleSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TransitiveMembershipRole in string format. Currently supported TransitiveMembershipRoles: `"MEMBER"`, `"OWNER"`, and `"MANAGER"`.',
    }),
  ),
}).annotate({ description: 'Message representing the role of a TransitiveMembership.' })

export type TransitiveMembershipRole = Schema.Schema.Type<typeof TransitiveMembershipRoleSchema>

export const GroupRelationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name for this group.' }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name for this group.' }),
  ),
  groupKey: Schema.optionalKey(
    EntityKeySchema.annotate({
      description:
        'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels for Group resource.',
    }),
  ),
  relationType: Schema.optionalKey(
    Schema.Literals([
      'RELATION_TYPE_UNSPECIFIED',
      'DIRECT',
      'INDIRECT',
      'DIRECT_AND_INDIRECT',
    ]).annotate({ description: 'The relation between the member and the transitive group.' }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(TransitiveMembershipRoleSchema).annotate({
      description: 'Membership roles of the member for the group.',
    }),
  ),
}).annotate({ description: 'Message representing a transitive group of a user or a group.' })

export type GroupRelation = Schema.Schema.Type<typeof GroupRelationSchema>

export const RsaPublicKeyInfoSchema = Schema.Struct({
  keySize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Key size in bits (size of the modulus).',
    }),
  ),
}).annotate({ description: 'Information of a RSA public key.' })

export type RsaPublicKeyInfo = Schema.Schema.Type<typeof RsaPublicKeyInfoSchema>

export const IdpCredentialSchema = Schema.Struct({
  dsaKeyInfo: Schema.optionalKey(
    DsaPublicKeyInfoSchema.annotate({
      description: 'Output only. Information of a DSA public key.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.',
      readOnly: true,
    }),
  ),
  rsaKeyInfo: Schema.optionalKey(
    RsaPublicKeyInfoSchema.annotate({
      description: 'Output only. Information of a RSA public key.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the `IdpCredential` was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Credential for verifying signatures produced by the Identity Provider.',
})

export type IdpCredential = Schema.Schema.Type<typeof IdpCredentialSchema>

export const SamlIdpConfigSchema = Schema.Struct({
  changePasswordUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The **Change Password URL** of the identity provider. Users will be sent to this URL when changing their passwords at `myaccount.google.com`. This takes precedence over the change password URL configured at customer-level. Must use `HTTPS`.',
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The SAML **Entity ID** of the identity provider.',
    }),
  ),
  logoutRedirectUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The **Logout Redirect URL** (sign-out page URL) of the identity provider. When a user clicks the sign-out link on a Google page, they will be redirected to this URL. This is a pure redirect with no attached SAML `LogoutRequest` i.e. SAML single logout is not supported. Must use `HTTPS`.',
    }),
  ),
  singleSignOnServiceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `SingleSignOnService` endpoint location (sign-in page URL) of the identity provider. This is the URL where the `AuthnRequest` will be sent. Must use `HTTPS`. Assumed to accept the `HTTP-Redirect` binding.',
    }),
  ),
}).annotate({ description: 'SAML IDP (identity provider) configuration.' })

export type SamlIdpConfig = Schema.Schema.Type<typeof SamlIdpConfigSchema>

export const SamlSpConfigSchema = Schema.Struct({
  assertionConsumerServiceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The SAML **Assertion Consumer Service (ACS) URL** to be used for the IDP-initiated login. Assumed to accept response messages via the `HTTP-POST` binding.',
      readOnly: true,
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The SAML **Entity ID** for this service provider.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'SAML SP (service provider) configuration.' })

export type SamlSpConfig = Schema.Schema.Type<typeof SamlSpConfigSchema>

export const InboundSamlSsoProfileSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The customer. For example: `customers/C0123abc`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable name of the SAML SSO profile.' }),
  ),
  idpConfig: Schema.optionalKey(
    SamlIdpConfigSchema.annotate({ description: 'SAML identity provider configuration.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the SAML SSO profile.',
      readOnly: true,
    }),
  ),
  spConfig: Schema.optionalKey(
    SamlSpConfigSchema.annotate({
      description:
        'SAML service provider configuration for this SAML SSO profile. These are the service provider details provided by Google that should be configured on the corresponding identity provider.',
    }),
  ),
}).annotate({
  description:
    'A [SAML 2.0](https://www.oasis-open.org/standards#samlv2.0) federation between a Google enterprise customer and a SAML identity provider.',
})

export type InboundSamlSsoProfile = Schema.Schema.Type<typeof InboundSamlSsoProfileSchema>

export const SamlSsoInfoSchema = Schema.Struct({
  inboundSamlSsoProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the `InboundSamlSsoProfile` to use. Must be of the form `inboundSamlSsoProfiles/{inbound_saml_sso_profile}`. ',
    }),
  ),
}).annotate({ description: 'Details that are applicable when `sso_mode` == `SAML_SSO`.' })

export type SamlSsoInfo = Schema.Schema.Type<typeof SamlSsoInfoSchema>

export const SignInBehaviorSchema = Schema.Struct({
  redirectCondition: Schema.optionalKey(
    Schema.Literals(['REDIRECT_CONDITION_UNSPECIFIED', 'NEVER']).annotate({
      description: 'When to redirect sign-ins to the IdP.',
    }),
  ),
}).annotate({ description: 'Controls sign-in behavior.' })

export type SignInBehavior = Schema.Schema.Type<typeof SignInBehaviorSchema>

export const InboundSsoAssignmentSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The customer. For example: `customers/C0123abc`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Inbound SSO Assignment.',
      readOnly: true,
    }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
    }),
  ),
  samlSsoInfo: Schema.optionalKey(
    SamlSsoInfoSchema.annotate({
      description: 'SAML SSO details. Must be set if and only if `sso_mode` is set to `SAML_SSO`.',
    }),
  ),
  signInBehavior: Schema.optionalKey(
    SignInBehaviorSchema.annotate({
      description:
        'Assertions about users assigned to an IdP will always be accepted from that IdP. This controls whether/when Google should redirect a user to the IdP. Unset (defaults) is the recommended configuration.',
    }),
  ),
  ssoMode: Schema.optionalKey(
    Schema.Literals([
      'SSO_MODE_UNSPECIFIED',
      'SSO_OFF',
      'SAML_SSO',
      'DOMAIN_WIDE_SAML_IF_ENABLED',
    ]).annotate({ description: 'Inbound SSO behavior.' }),
  ),
  targetGroup: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. Must be of the form `groups/{group}`.' }),
  ),
  targetOrgUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. Must be of the form `orgUnits/{org_unit}`.',
    }),
  ),
}).annotate({ description: 'Targets with "set" SSO assignments and their respective assignments.' })

export type InboundSsoAssignment = Schema.Schema.Type<typeof InboundSsoAssignmentSchema>

export const IsInvitableUserResponseSchema = Schema.Struct({
  isInvitableUser: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Returns true if the email address is invitable.' }),
  ),
}).annotate({ description: 'Response for IsInvitableUser RPC.' })

export type IsInvitableUserResponse = Schema.Schema.Type<typeof IsInvitableUserResponseSchema>

export const ListClientStatesResponseSchema = Schema.Struct({
  clientStates: Schema.optionalKey(
    Schema.Array(ClientStateSchema).annotate({
      description: 'Client states meeting the list restrictions.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. Empty if there are no more results.',
    }),
  ),
}).annotate({
  description: 'Response message that is returned in LRO result of ListClientStates Operation.',
})

export type ListClientStatesResponse = Schema.Schema.Type<typeof ListClientStatesResponseSchema>

export const ListDeviceUsersResponseSchema = Schema.Struct({
  deviceUsers: Schema.optionalKey(
    Schema.Array(DeviceUserSchema).annotate({
      description: 'Devices meeting the list restrictions.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. Empty if there are no more results.',
    }),
  ),
}).annotate({ description: 'Response message that is returned from the ListDeviceUsers method.' })

export type ListDeviceUsersResponse = Schema.Schema.Type<typeof ListDeviceUsersResponseSchema>

export const ListDevicesResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(DeviceSchema).annotate({ description: 'Devices meeting the list restrictions.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. Empty if there are no more results.',
    }),
  ),
}).annotate({ description: 'Response message that is returned from the ListDevices method.' })

export type ListDevicesResponse = Schema.Schema.Type<typeof ListDevicesResponseSchema>

export const ListGroupsResponseSchema = Schema.Struct({
  groups: Schema.optionalKey(
    Schema.Array(GroupSchema).annotate({
      description: 'The `Group` resources under the specified `parent`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
    }),
  ),
}).annotate({ description: 'The response message for GroupsService.ListGroups.' })

export type ListGroupsResponse = Schema.Schema.Type<typeof ListGroupsResponseSchema>

export const ListIdpCredentialsResponseSchema = Schema.Struct({
  idpCredentials: Schema.optionalKey(
    Schema.Array(IdpCredentialSchema).annotate({
      description: 'The IdpCredentials from the specified InboundSamlSsoProfile.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({
  description: 'Response of the InboundSamlSsoProfilesService.ListIdpCredentials method.',
})

export type ListIdpCredentialsResponse = Schema.Schema.Type<typeof ListIdpCredentialsResponseSchema>

export const ListInboundSamlSsoProfilesResponseSchema = Schema.Struct({
  inboundSamlSsoProfiles: Schema.optionalKey(
    Schema.Array(InboundSamlSsoProfileSchema).annotate({
      description: 'List of InboundSamlSsoProfiles.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({
  description: 'Response of the InboundSamlSsoProfilesService.ListInboundSamlSsoProfiles method.',
})

export type ListInboundSamlSsoProfilesResponse = Schema.Schema.Type<
  typeof ListInboundSamlSsoProfilesResponseSchema
>

export const ListInboundSsoAssignmentsResponseSchema = Schema.Struct({
  inboundSsoAssignments: Schema.optionalKey(
    Schema.Array(InboundSsoAssignmentSchema).annotate({ description: 'The assignments.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({
  description: 'Response of the InboundSsoAssignmentsService.ListInboundSsoAssignments method.',
})

export type ListInboundSsoAssignmentsResponse = Schema.Schema.Type<
  typeof ListInboundSsoAssignmentsResponseSchema
>

export const ListMembershipsResponseSchema = Schema.Struct({
  memberships: Schema.optionalKey(
    Schema.Array(MembershipSchema).annotate({
      description: 'The `Membership`s under the specified `parent`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
    }),
  ),
}).annotate({ description: 'The response message for MembershipsService.ListMemberships.' })

export type ListMembershipsResponse = Schema.Schema.Type<typeof ListMembershipsResponseSchema>

export const OrgMembershipSchema = Schema.Struct({
  member: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Org member id as full resource name. Format for shared drive resource: //drive.googleapis.com/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
    }),
  ),
  memberUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uri with which you can read the member. This follows https://aip.dev/122 Format for shared drive resource: https://drive.googleapis.com/drive/v3/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The [resource name](https://cloud.google.com/apis/design/resource_names) of the OrgMembership. Format: orgUnits/{$orgUnitId}/memberships/{$membership} The `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits). The `$membership` shall be of the form `{$entityType};{$memberId}`, where `$entityType` is the enum value of [OrgMembership.EntityType], and `memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource) for OrgMembership.EntityType.SHARED_DRIVE.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ENTITY_TYPE_UNSPECIFIED', 'SHARED_DRIVE']).annotate({
      description: 'Immutable. Entity type for the org member.',
    }),
  ),
}).annotate({
  description:
    'A membership in an OrgUnit. An `OrgMembership` defines a relationship between an `OrgUnit` and an entity belonging to that `OrgUnit`, referred to as a "member".',
})

export type OrgMembership = Schema.Schema.Type<typeof OrgMembershipSchema>

export const ListOrgMembershipsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    }),
  ),
  orgMemberships: Schema.optionalKey(
    Schema.Array(OrgMembershipSchema).annotate({
      description: 'The non-vacuous membership in an orgUnit.',
    }),
  ),
}).annotate({ description: 'The response message for OrgMembershipsService.ListOrgMemberships.' })

export type ListOrgMembershipsResponse = Schema.Schema.Type<typeof ListOrgMembershipsResponseSchema>

export const UserInvitationSchema = Schema.Struct({
  mailsSentCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of invitation emails sent to the user.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Shall be of the form `customers/{customer}/userinvitations/{user_email_address}`.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'NOT_YET_SENT',
      'INVITED',
      'ACCEPTED',
      'DECLINED',
    ]).annotate({ description: 'State of the `UserInvitation`.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the `UserInvitation` was last updated.' }),
  ),
}).annotate({
  description:
    "The `UserInvitation` resource represents an email that can be sent to an unmanaged user account inviting them to join the customer's Google Workspace or Cloud Identity account. An unmanaged account shares an email address domain with the Google Workspace or Cloud Identity account but is not managed by it yet. If the user accepts the `UserInvitation`, the user account will become managed.",
})

export type UserInvitation = Schema.Schema.Type<typeof UserInvitationSchema>

export const ListUserInvitationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token for the next page. If not empty, indicates that there may be more `UserInvitation` resources that match the listing request; this value can be used in a subsequent ListUserInvitationsRequest to get continued results with the current list call.',
    }),
  ),
  userInvitations: Schema.optionalKey(
    Schema.Array(UserInvitationSchema).annotate({
      description: 'The list of UserInvitation resources.',
    }),
  ),
}).annotate({ description: 'Response message for UserInvitation listing request.' })

export type ListUserInvitationsResponse = Schema.Schema.Type<
  typeof ListUserInvitationsResponseSchema
>

export const LookupGroupNameResponseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Group`.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The response message for GroupsService.LookupGroupName.' })

export type LookupGroupNameResponse = Schema.Schema.Type<typeof LookupGroupNameResponseSchema>

export const LookupMembershipNameResponseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Membership`. Must be of the form `groups/{group_id}/memberships/{membership_id}`.',
    }),
  ),
}).annotate({ description: 'The response message for MembershipsService.LookupMembershipName.' })

export type LookupMembershipNameResponse = Schema.Schema.Type<
  typeof LookupMembershipNameResponseSchema
>

export const LookupSelfDeviceUsersResponseSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The customer Id that may be passed back to other Devices API methods such as List, Get, etc.',
    }),
  ),
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[Resource names](https://cloud.google.com/apis/design/resource_names) of the DeviceUsers in the format: `devices/{device_id}/deviceUsers/{user_resource_id}`, where device_id is the unique ID assigned to a Device and user_resource_id is the unique user ID',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. Empty if there are no more results.',
    }),
  ),
}).annotate({
  description:
    "Response containing resource names of the DeviceUsers associated with the caller's credentials.",
})

export type LookupSelfDeviceUsersResponse = Schema.Schema.Type<
  typeof LookupSelfDeviceUsersResponseSchema
>

export const MemberRelationSchema = Schema.Struct({
  member: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name for this member.' }),
  ),
  preferredMemberKey: Schema.optionalKey(
    Schema.Array(EntityKeySchema).annotate({
      description:
        'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
    }),
  ),
  relationType: Schema.optionalKey(
    Schema.Literals([
      'RELATION_TYPE_UNSPECIFIED',
      'DIRECT',
      'INDIRECT',
      'DIRECT_AND_INDIRECT',
    ]).annotate({ description: 'The relation between the group and the transitive membership.' }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(TransitiveMembershipRoleSchema).annotate({
      description: 'The membership role details (i.e name of role and expiry time).',
    }),
  ),
}).annotate({ description: 'Message representing a transitive membership of a group.' })

export type MemberRelation = Schema.Schema.Type<typeof MemberRelationSchema>

export const RestrictionEvaluationSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'EVALUATING',
      'COMPLIANT',
      'FORWARD_COMPLIANT',
      'NON_COMPLIANT',
    ]).annotate({
      description: 'Output only. The current state of the restriction',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The evaluated state of this restriction.' })

export type RestrictionEvaluation = Schema.Schema.Type<typeof RestrictionEvaluationSchema>

export const MemberRestrictionSchema = Schema.Struct({
  evaluation: Schema.optionalKey(
    RestrictionEvaluationSchema.annotate({
      description: 'The evaluated state of this restriction on a group.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Member Restriction as defined by CEL expression. Supported restrictions are: `member.customer_id` and `member.type`. Valid values for `member.type` are `1`, `2` and `3`. They correspond to USER, SERVICE_ACCOUNT, and GROUP respectively. The value for `member.customer_id` only supports `groupCustomerId()` currently which means the customer id of the group will be used for restriction. Supported operators are `&&`, `||` and `==`, corresponding to AND, OR, and EQUAL. Examples: Allow only service accounts of given customer to be members. `member.type == 2 && member.customer_id == groupCustomerId()` Allow only users or groups to be members. `member.type == 1 || member.type == 3`',
    }),
  ),
}).annotate({ description: 'The definition of MemberRestriction' })

export type MemberRestriction = Schema.Schema.Type<typeof MemberRestrictionSchema>

export const MembershipRelationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An extended description to help users determine the purpose of a `Group`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the `Group`.' }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
    }),
  ),
  groupKey: Schema.optionalKey(
    EntityKeySchema.annotate({ description: 'The `EntityKey` of the `Group`.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value.',
    }),
  ),
  membership: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(MembershipRoleSchema).annotate({
      description: 'The `MembershipRole`s that apply to the `Membership`.',
    }),
  ),
}).annotate({ description: 'Message containing membership relation.' })

export type MembershipRelation = Schema.Schema.Type<typeof MembershipRelationSchema>

export const UpdateMembershipRolesParamsSchema = Schema.Struct({
  fieldMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified names of fields to update. May only contain the field `expiry_detail.expire_time`.',
    }),
  ),
  membershipRole: Schema.optionalKey(
    MembershipRoleSchema.annotate({
      description:
        'The `MembershipRole`s to be updated. Only `MEMBER` `MembershipRoles` can currently be updated. May only contain a `MembershipRole` with `name` `MEMBER`.',
    }),
  ),
}).annotate({ description: 'The details of an update to a `MembershipRole`.' })

export type UpdateMembershipRolesParams = Schema.Schema.Type<
  typeof UpdateMembershipRolesParamsSchema
>

export const ModifyMembershipRolesRequestSchema = Schema.Struct({
  addRoles: Schema.optionalKey(
    Schema.Array(MembershipRoleSchema).annotate({
      description:
        'The `MembershipRole`s to be added. Adding or removing roles in the same request as updating roles is not supported. Must not be set if `update_roles_params` is set.',
    }),
  ),
  removeRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The `name`s of the `MembershipRole`s to be removed. Adding or removing roles in the same request as updating roles is not supported. It is not possible to remove the `MEMBER` `MembershipRole`. If you wish to delete a `Membership`, call MembershipsService.DeleteMembership instead. Must not contain `MEMBER`. Must not be set if `update_roles_params` is set.',
    }),
  ),
  updateRolesParams: Schema.optionalKey(
    Schema.Array(UpdateMembershipRolesParamsSchema).annotate({
      description:
        'The `MembershipRole`s to be updated. Updating roles in the same request as adding or removing roles is not supported. Must not be set if either `add_roles` or `remove_roles` is set.',
    }),
  ),
}).annotate({ description: 'The request message for MembershipsService.ModifyMembershipRoles.' })

export type ModifyMembershipRolesRequest = Schema.Schema.Type<
  typeof ModifyMembershipRolesRequestSchema
>

export const ModifyMembershipRolesResponseSchema = Schema.Struct({
  membership: Schema.optionalKey(
    MembershipSchema.annotate({
      description: 'The `Membership` resource after modifying its `MembershipRole`s.',
    }),
  ),
}).annotate({ description: 'The response message for MembershipsService.ModifyMembershipRoles.' })

export type ModifyMembershipRolesResponse = Schema.Schema.Type<
  typeof ModifyMembershipRolesResponseSchema
>

export const MoveOrgMembershipRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Customer on whose membership change is made. All authorization will happen on the role assignments of this customer. Format: customers/{$customerId} where `$customerId` is the `id` from the [Admin SDK `Customer` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers). You may also use `customers/my_customer` to specify your own organization.',
    }),
  ),
  destinationOrgUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. OrgUnit where the membership will be moved to. Format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits).',
    }),
  ),
}).annotate({ description: 'The request message for OrgMembershipsService.MoveOrgMembership.' })

export type MoveOrgMembershipRequest = Schema.Schema.Type<typeof MoveOrgMembershipRequestSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const SearchDirectGroupsResponseSchema = Schema.Struct({
  memberships: Schema.optionalKey(
    Schema.Array(MembershipRelationSchema).annotate({
      description: 'List of direct groups satisfying the query.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
    }),
  ),
}).annotate({ description: 'The response message for MembershipsService.SearchDirectGroups.' })

export type SearchDirectGroupsResponse = Schema.Schema.Type<typeof SearchDirectGroupsResponseSchema>

export const SearchGroupsResponseSchema = Schema.Struct({
  groups: Schema.optionalKey(
    Schema.Array(GroupSchema).annotate({
      description: 'The `Group` resources that match the search query.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
    }),
  ),
}).annotate({ description: 'The response message for GroupsService.SearchGroups.' })

export type SearchGroupsResponse = Schema.Schema.Type<typeof SearchGroupsResponseSchema>

export const SearchTransitiveGroupsResponseSchema = Schema.Struct({
  memberships: Schema.optionalKey(
    Schema.Array(GroupRelationSchema).annotate({
      description: 'List of transitive groups satisfying the query.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
    }),
  ),
}).annotate({ description: 'The response message for MembershipsService.SearchTransitiveGroups.' })

export type SearchTransitiveGroupsResponse = Schema.Schema.Type<
  typeof SearchTransitiveGroupsResponseSchema
>

export const SearchTransitiveMembershipsResponseSchema = Schema.Struct({
  memberships: Schema.optionalKey(
    Schema.Array(MemberRelationSchema).annotate({
      description: 'List of transitive memberships satisfying the query.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results.',
    }),
  ),
}).annotate({
  description: 'The response message for MembershipsService.SearchTransitiveMemberships.',
})

export type SearchTransitiveMembershipsResponse = Schema.Schema.Type<
  typeof SearchTransitiveMembershipsResponseSchema
>

export const SecuritySettingsSchema = Schema.Struct({
  memberRestriction: Schema.optionalKey(
    MemberRestrictionSchema.annotate({ description: 'The Member Restriction value' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the security settings. Shall be of the form `groups/{group_id}/securitySettings`.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The definiion of security settings.' })

export type SecuritySettings = Schema.Schema.Type<typeof SecuritySettingsSchema>

export const SendUserInvitationRequestSchema = Schema.Struct({}).annotate({
  description:
    'A request to send email for inviting target user corresponding to the UserInvitation.',
})

export type SendUserInvitationRequest = Schema.Schema.Type<typeof SendUserInvitationRequestSchema>

export const UpdateInboundSamlSsoProfileOperationMetadataSchema = Schema.Struct({}).annotate({
  description:
    'LRO response metadata for InboundSamlSsoProfilesService.UpdateInboundSamlSsoProfile.',
})

export type UpdateInboundSamlSsoProfileOperationMetadata = Schema.Schema.Type<
  typeof UpdateInboundSamlSsoProfileOperationMetadataSchema
>

export const UpdateInboundSsoAssignmentOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'LRO response metadata for InboundSsoAssignmentsService.UpdateInboundSsoAssignment.',
})

export type UpdateInboundSsoAssignmentOperationMetadata = Schema.Schema.Type<
  typeof UpdateInboundSsoAssignmentOperationMetadataSchema
>

export const WipeDeviceRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
    }),
  ),
  removeResetLock: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Specifies if a user is able to factory reset a device after a Device Wipe. On iOS, this is called "Activation Lock", while on Android, this is known as "Factory Reset Protection". If true, this protection will be removed from the device, so that a user can successfully factory reset. If false, the setting is untouched on the device.',
    }),
  ),
}).annotate({ description: 'Request message for wiping all data on the device.' })

export type WipeDeviceRequest = Schema.Schema.Type<typeof WipeDeviceRequestSchema>

export const WipeDeviceResponseSchema = Schema.Struct({
  device: Schema.optionalKey(
    DeviceSchema.annotate({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }),
  ),
}).annotate({ description: 'Response message for wiping all data on the device.' })

export type WipeDeviceResponse = Schema.Schema.Type<typeof WipeDeviceResponseSchema>

export const WipeDeviceUserRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
    }),
  ),
}).annotate({ description: 'Request message for starting an account wipe on device.' })

export type WipeDeviceUserRequest = Schema.Schema.Type<typeof WipeDeviceUserRequestSchema>

export const WipeDeviceUserResponseSchema = Schema.Struct({
  deviceUser: Schema.optionalKey(
    DeviceUserSchema.annotate({ description: 'Resultant DeviceUser object for the action.' }),
  ),
}).annotate({ description: "Response message for wiping the user's account from the device." })

export type WipeDeviceUserResponse = Schema.Schema.Type<typeof WipeDeviceUserResponseSchema>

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

export const getV1beta1DevicesHandler = defineHandler({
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
      customer: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
      view: Schema.optionalKey(
        Schema.Literals(['VIEW_UNSPECIFIED', 'COMPANY_INVENTORY', 'USER_ASSIGNED_DEVICES']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDevicesResponseSchema),
})

export const postV1beta1DevicesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1GroupsHandler = defineHandler({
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
      parent: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGroupsResponseSchema),
})

export const postV1beta1GroupsHandler = defineHandler({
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
      initialGroupConfig: Schema.optionalKey(
        Schema.Literals(['INITIAL_GROUP_CONFIG_UNSPECIFIED', 'WITH_INITIAL_OWNER', 'EMPTY']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1GroupsLookupHandler = defineHandler({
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
      'groupKey.id': Schema.optionalKey(Schema.String),
      'groupKey.namespace': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LookupGroupNameResponseSchema),
})

export const getV1beta1GroupsSearchHandler = defineHandler({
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
      orderBy: Schema.optionalKey(Schema.String),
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
      query: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchGroupsResponseSchema),
})

export const getV1beta1InboundSamlSsoProfilesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListInboundSamlSsoProfilesResponseSchema),
})

export const postV1beta1InboundSamlSsoProfilesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(InboundSamlSsoProfileSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1InboundSsoAssignmentsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListInboundSsoAssignmentsResponseSchema),
})

export const postV1beta1InboundSsoAssignmentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(InboundSsoAssignmentSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameHandler = defineHandler({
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InboundSsoAssignmentSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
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
      customer: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1beta1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(InboundSsoAssignmentSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameApproveHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ApproveDeviceUserRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameBlockHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BlockDeviceUserRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CancelUserInvitationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameCancelWipeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CancelWipeDeviceUserRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameIsInvitableUserHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IsInvitableUserResponseSchema),
})

export const postV1beta1NameModifyMembershipRolesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ModifyMembershipRolesRequestSchema),
  response: Schema.toStandardSchemaV1(ModifyMembershipRolesResponseSchema),
})

export const postV1beta1NameMoveHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(MoveOrgMembershipRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSendHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SendUserInvitationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameWipeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(WipeDeviceUserRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentDeviceUsersHandler = defineHandler({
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
      customer: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListDeviceUsersResponseSchema),
})

export const getV1beta1ParentIdpCredentialsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListIdpCredentialsResponseSchema),
})

export const postV1beta1ParentIdpCredentialsAddHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(AddIdpCredentialRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentMembershipsHandler = defineHandler({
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
      customer: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOrgMembershipsResponseSchema),
})

export const postV1beta1ParentMembershipsHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(MembershipSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentMembershipsCheckTransitiveMembershipHandler = defineHandler({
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
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransitiveMembershipResponseSchema),
})

export const getV1beta1ParentMembershipsGetMembershipGraphHandler = defineHandler({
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
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentMembershipsLookupHandler = defineHandler({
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
      'memberKey.id': Schema.optionalKey(Schema.String),
      'memberKey.namespace': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LookupMembershipNameResponseSchema),
})

export const getV1beta1ParentMembershipsSearchDirectGroupsHandler = defineHandler({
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
      orderBy: Schema.optionalKey(Schema.String),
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
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchDirectGroupsResponseSchema),
})

export const getV1beta1ParentMembershipsSearchTransitiveGroupsHandler = defineHandler({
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
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchTransitiveGroupsResponseSchema),
})

export const getV1beta1ParentMembershipsSearchTransitiveMembershipsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(SearchTransitiveMembershipsResponseSchema),
})

export const getV1beta1ParentUserinvitationsHandler = defineHandler({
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
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListUserInvitationsResponseSchema),
})

export const getV1beta1ParentLookupHandler = defineHandler({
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
      androidId: Schema.optionalKey(Schema.String),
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
      rawResourceId: Schema.optionalKey(Schema.String),
      userId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LookupSelfDeviceUsersResponseSchema),
})
