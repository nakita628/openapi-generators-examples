import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddIdpCredentialOperationMetadataSchema = z
  .object({})
  .meta({
    description: 'LRO response metadata for InboundSamlSsoProfilesService.AddIdpCredential.',
  })

export type AddIdpCredentialOperationMetadata = z.infer<
  typeof AddIdpCredentialOperationMetadataSchema
>

export const AddIdpCredentialRequestSchema = z
  .object({
    pemData: z
      .string()
      .meta({
        description:
          'PEM encoded x509 certificate containing the public key for verifying IdP signatures.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request for creating an IdpCredential with its associated payload. An InboundSamlSsoProfile can own up to 2 credentials.',
  })

export type AddIdpCredentialRequest = z.infer<typeof AddIdpCredentialRequestSchema>

export const AndroidAttributesSchema = z
  .object({
    enabledUnknownSources: z
      .boolean()
      .meta({
        description: 'Whether applications from unknown sources can be installed on device.',
      })
      .exactOptional(),
    ownerProfileAccount: z
      .boolean()
      .meta({
        description:
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
      })
      .exactOptional(),
    ownershipPrivilege: z
      .enum([
        'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
        'DEVICE_ADMINISTRATOR',
        'PROFILE_OWNER',
        'DEVICE_OWNER',
      ])
      .meta({ description: 'Ownership privileges on device.' })
      .exactOptional(),
    supportsWorkProfile: z
      .boolean()
      .meta({
        description:
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource representing the Android specific attributes of a Device.' })

export type AndroidAttributes = z.infer<typeof AndroidAttributesSchema>

export const ApproveDeviceUserRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for approving the device to access user data.' })

export type ApproveDeviceUserRequest = z.infer<typeof ApproveDeviceUserRequestSchema>

export const DeviceUserSchema = z
  .object({
    compromisedState: z
      .enum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED'])
      .meta({ description: 'Compromised State of the DeviceUser object' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'When the user first signed in to the device' })
      .exactOptional(),
    firstSyncTime: z
      .string()
      .meta({
        description: 'Output only. Most recent time when user registered with this service.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
        readOnly: true,
      })
      .exactOptional(),
    lastSyncTime: z
      .string()
      .meta({
        description: 'Output only. Last time when user synced with policies.',
        readOnly: true,
      })
      .exactOptional(),
    managementState: z
      .enum([
        'MANAGEMENT_STATE_UNSPECIFIED',
        'WIPING',
        'WIPED',
        'APPROVED',
        'BLOCKED',
        'PENDING_APPROVAL',
        'UNENROLLED',
      ])
      .meta({
        description: 'Output only. Management state of the user on the device.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device_id}/deviceUsers/{device_user_id}`, where `device_user_id` uniquely identifies a user's use of a device.",
        readOnly: true,
      })
      .exactOptional(),
    passwordState: z
      .enum(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET'])
      .meta({ description: 'Password state of the DeviceUser object' })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({
        description: 'Output only. User agent on the device for this specific user',
        readOnly: true,
      })
      .exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'Email address of the user registered on the device.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  })

export type DeviceUser = z.infer<typeof DeviceUserSchema>

export const ApproveDeviceUserResponseSchema = z
  .object({
    deviceUser: DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for approving the device to access user data.' })

export type ApproveDeviceUserResponse = z.infer<typeof ApproveDeviceUserResponseSchema>

export const BlockDeviceUserRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for blocking account on device.' })

export type BlockDeviceUserRequest = z.infer<typeof BlockDeviceUserRequestSchema>

export const BlockDeviceUserResponseSchema = z
  .object({
    deviceUser: DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for blocking the device from accessing user data.' })

export type BlockDeviceUserResponse = z.infer<typeof BlockDeviceUserResponseSchema>

export const CancelUserInvitationRequestSchema = z
  .object({})
  .meta({ description: 'Request to cancel sent invitation for target email in UserInvitation.' })

export type CancelUserInvitationRequest = z.infer<typeof CancelUserInvitationRequestSchema>

export const CancelWipeDeviceRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for cancelling an unfinished device wipe.' })

export type CancelWipeDeviceRequest = z.infer<typeof CancelWipeDeviceRequestSchema>

export const CertificateTemplateSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The template id of the template. Example: "1.3.6.1.4.1.311.21.8.15608621.11768144.5720724.16068415.6889630.81.2472537.7784047".',
      })
      .exactOptional(),
    majorVersion: z
      .int32()
      .meta({ description: 'The Major version of the template. Example: 100.' })
      .exactOptional(),
    minorVersion: z
      .int32()
      .meta({ description: 'The minor version of the template. Example: 12.' })
      .exactOptional(),
  })
  .meta({ description: 'CertificateTemplate (v3 Extension in X.509).' })

export type CertificateTemplate = z.infer<typeof CertificateTemplateSchema>

export const CertificateAttributesSchema = z
  .object({
    certificateTemplate: CertificateTemplateSchema.meta({
      description: 'The X.509 extension for CertificateTemplate.',
    }).exactOptional(),
    fingerprint: z
      .string()
      .meta({ description: 'The encoded certificate fingerprint.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The name of the issuer of this certificate.' })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'Serial number of the certificate, Example: "123456789".' })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject name of this certificate.' })
      .exactOptional(),
    thumbprint: z.string().meta({ description: 'The certificate thumbprint.' }).exactOptional(),
    validationState: z
      .enum([
        'CERTIFICATE_VALIDATION_STATE_UNSPECIFIED',
        'VALIDATION_SUCCESSFUL',
        'VALIDATION_FAILED',
      ])
      .meta({ description: 'Validation state of this certificate.' })
      .exactOptional(),
    validityExpirationTime: z
      .string()
      .meta({ description: 'Certificate not valid at or after this timestamp.' })
      .exactOptional(),
    validityStartTime: z
      .string()
      .meta({ description: 'Certificate not valid before this timestamp.' })
      .exactOptional(),
  })
  .meta({ description: 'Stores information about a certificate.' })

export type CertificateAttributes = z.infer<typeof CertificateAttributesSchema>

export const EndpointVerificationSpecificAttributesSchema = z
  .object({
    certificateAttributes: z
      .array(CertificateAttributesSchema)
      .meta({ description: 'Details of certificates.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Resource representing the Endpoint Verification-specific attributes of a Device. https://cloud.google.com/endpoint-verification/docs/overview',
  })

export type EndpointVerificationSpecificAttributes = z.infer<
  typeof EndpointVerificationSpecificAttributesSchema
>

export const DeviceSchema = z
  .object({
    androidSpecificAttributes: AndroidAttributesSchema.meta({
      description: 'Output only. Attributes specific to Android devices.',
      readOnly: true,
    }).exactOptional(),
    assetTag: z.string().meta({ description: 'Asset tag of the device.' }).exactOptional(),
    basebandVersion: z
      .string()
      .meta({ description: 'Output only. Baseband version of the device.', readOnly: true })
      .exactOptional(),
    bootloaderVersion: z
      .string()
      .meta({
        description: 'Output only. Device bootloader version. Example: 0.6.7.',
        readOnly: true,
      })
      .exactOptional(),
    brand: z
      .string()
      .meta({ description: 'Output only. Device brand. Example: Samsung.', readOnly: true })
      .exactOptional(),
    buildNumber: z
      .string()
      .meta({ description: 'Output only. Build number of the device.', readOnly: true })
      .exactOptional(),
    clientTypes: z
      .array(
        z.enum([
          'CLIENT_TYPE_UNSPECIFIED',
          'DRIVE_FS',
          'FUNDAMENTAL',
          'ENDPOINT_VERIFICATION',
          'WINDOWS_ADVANCED',
          'GOOGLE_CREDENTIALS_PROVIDER_FOR_WINDOWS',
        ]),
      )
      .meta({ description: 'List of the clients the device is reporting to.' })
      .exactOptional(),
    compromisedState: z
      .enum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED'])
      .meta({
        description: 'Output only. Represents whether the Device is compromised.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        readOnly: true,
      })
      .exactOptional(),
    deviceId: z.string().meta({ description: 'Unique identifier for the device.' }).exactOptional(),
    deviceType: z
      .enum([
        'DEVICE_TYPE_UNSPECIFIED',
        'ANDROID',
        'IOS',
        'GOOGLE_SYNC',
        'WINDOWS',
        'MAC_OS',
        'LINUX',
        'CHROME_OS',
      ])
      .meta({ description: 'Output only. Type of device.', readOnly: true })
      .exactOptional(),
    enabledDeveloperOptions: z
      .boolean()
      .meta({
        description: 'Output only. Whether developer options is enabled on device.',
        readOnly: true,
      })
      .exactOptional(),
    enabledUsbDebugging: z
      .boolean()
      .meta({
        description: 'Output only. Whether USB debugging is enabled on device.',
        readOnly: true,
      })
      .exactOptional(),
    encryptionState: z
      .enum(['ENCRYPTION_STATE_UNSPECIFIED', 'UNSUPPORTED_BY_DEVICE', 'ENCRYPTED', 'NOT_ENCRYPTED'])
      .meta({ description: 'Output only. Device encryption state.', readOnly: true })
      .exactOptional(),
    endpointVerificationSpecificAttributes: EndpointVerificationSpecificAttributesSchema.meta({
      description: 'Output only. Attributes specific to Endpoint Verification devices.',
      readOnly: true,
    }).exactOptional(),
    hostname: z.string().meta({ description: 'Host name of the device.' }).exactOptional(),
    imei: z
      .string()
      .meta({
        description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
        readOnly: true,
      })
      .exactOptional(),
    kernelVersion: z
      .string()
      .meta({ description: 'Output only. Kernel version of the device.', readOnly: true })
      .exactOptional(),
    lastSyncTime: z
      .string()
      .meta({ description: 'Most recent time when device synced with this service.' })
      .exactOptional(),
    managementState: z
      .enum([
        'MANAGEMENT_STATE_UNSPECIFIED',
        'APPROVED',
        'BLOCKED',
        'PENDING',
        'UNPROVISIONED',
        'WIPING',
        'WIPED',
      ])
      .meta({ description: 'Output only. Management state of the device', readOnly: true })
      .exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'Output only. Device manufacturer. Example: Motorola.', readOnly: true })
      .exactOptional(),
    meid: z
      .string()
      .meta({
        description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
        readOnly: true,
      })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Output only. Model name of device. Example: Pixel 3.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device_id}`, where device_id is the unique id assigned to the Device.',
        readOnly: true,
      })
      .exactOptional(),
    networkOperator: z
      .string()
      .meta({
        description: 'Output only. Mobile or network operator of device, if available.',
        readOnly: true,
      })
      .exactOptional(),
    osVersion: z
      .string()
      .meta({
        description: 'Output only. OS version of the device. Example: Android 8.1.0.',
        readOnly: true,
      })
      .exactOptional(),
    otherAccounts: z
      .array(z.string())
      .meta({
        description:
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        readOnly: true,
      })
      .exactOptional(),
    ownerType: z
      .enum(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD'])
      .meta({
        description: 'Output only. Whether the device is owned by the company or an individual',
        readOnly: true,
      })
      .exactOptional(),
    releaseVersion: z
      .string()
      .meta({ description: 'Output only. OS release version. Example: 6.0.', readOnly: true })
      .exactOptional(),
    securityPatchTime: z
      .string()
      .meta({
        description: 'Output only. OS security patch update time on device.',
        readOnly: true,
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'Serial Number of device. Example: HT82V1A01076.' })
      .exactOptional(),
    wifiMacAddresses: z
      .array(z.string())
      .meta({ description: 'WiFi MAC addresses of device.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  })

export type Device = z.infer<typeof DeviceSchema>

export const CancelWipeDeviceResponseSchema = z
  .object({
    device: DeviceSchema.meta({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for cancelling an unfinished device wipe.' })

export type CancelWipeDeviceResponse = z.infer<typeof CancelWipeDeviceResponseSchema>

export const CancelWipeDeviceUserRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for cancelling an unfinished user account wipe.' })

export type CancelWipeDeviceUserRequest = z.infer<typeof CancelWipeDeviceUserRequestSchema>

export const CancelWipeDeviceUserResponseSchema = z
  .object({
    deviceUser: DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for cancelling an unfinished user account wipe.' })

export type CancelWipeDeviceUserResponse = z.infer<typeof CancelWipeDeviceUserResponseSchema>

export const CheckTransitiveMembershipResponseSchema = z
  .object({
    hasMembership: z
      .boolean()
      .meta({
        description:
          'Response does not include the possible roles of a member since the behavior of this rpc is not all-or-nothing unlike the other rpcs. So, it may not be possible to list all the roles definitively, due to possible lack of authorization in some of the paths.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.CheckTransitiveMembership.' })

export type CheckTransitiveMembershipResponse = z.infer<
  typeof CheckTransitiveMembershipResponseSchema
>

export const CustomAttributeValueSchema = z
  .object({
    boolValue: z.boolean().meta({ description: 'Represents a boolean value.' }).exactOptional(),
    numberValue: z.number().meta({ description: 'Represents a double value.' }).exactOptional(),
    stringValue: z.string().meta({ description: 'Represents a string value.' }).exactOptional(),
  })
  .meta({ description: 'Additional custom attribute values may be one of these types' })

export type CustomAttributeValue = z.infer<typeof CustomAttributeValueSchema>

export const ClientStateSchema = z
  .object({
    assetTags: z
      .array(z.string())
      .meta({ description: 'The caller can specify asset tags for this resource' })
      .exactOptional(),
    complianceState: z
      .enum(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT'])
      .meta({ description: 'The compliance state of the resource as specified by the API client.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time the client state data was created.',
        readOnly: true,
      })
      .exactOptional(),
    customId: z
      .string()
      .meta({
        description:
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
      })
      .exactOptional(),
    healthScore: z
      .enum(['HEALTH_SCORE_UNSPECIFIED', 'VERY_POOR', 'POOR', 'NEUTRAL', 'GOOD', 'VERY_GOOD'])
      .meta({ description: 'The Health score of the resource' })
      .exactOptional(),
    keyValuePairs: z
      .record(z.string(), CustomAttributeValueSchema)
      .meta({
        description:
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
      })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({
        description: 'Output only. The time the client state data was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    managed: z
      .enum(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED'])
      .meta({ description: 'The management state of the resource as specified by the API client.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device_id}/deviceUsers/{device_user_id}/clientState/{partner_id}`, where partner_id corresponds to the partner storing the data.',
        readOnly: true,
      })
      .exactOptional(),
    ownerType: z
      .enum(['OWNER_TYPE_UNSPECIFIED', 'OWNER_TYPE_CUSTOMER', 'OWNER_TYPE_PARTNER'])
      .meta({ description: 'Output only. The owner of the ClientState', readOnly: true })
      .exactOptional(),
    scoreReason: z
      .string()
      .meta({ description: 'A descriptive cause of the health score.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  })

export type ClientState = z.infer<typeof ClientStateSchema>

export const CreateDeviceRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      })
      .exactOptional(),
    device: DeviceSchema.meta({
      description:
        'Required. The device to be created. The name field within this device is ignored in the create method. A new name is created by the method, and returned within the response. Only the fields `device_type`, `serial_number` and `asset_tag` (if present) are used to create the device. All other fields are ignored. The `device_type` and `serial_number` fields are required.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for creating a Company Owned device.' })

export type CreateDeviceRequest = z.infer<typeof CreateDeviceRequestSchema>

export const CreateInboundSamlSsoProfileOperationMetadataSchema = z
  .object({})
  .meta({
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.CreateInboundSamlSsoProfile.',
  })

export type CreateInboundSamlSsoProfileOperationMetadata = z.infer<
  typeof CreateInboundSamlSsoProfileOperationMetadataSchema
>

export const CreateInboundSsoAssignmentOperationMetadataSchema = z
  .object({})
  .meta({
    description:
      'LRO response metadata for InboundSsoAssignmentsService.CreateInboundSsoAssignment.',
  })

export type CreateInboundSsoAssignmentOperationMetadata = z.infer<
  typeof CreateInboundSsoAssignmentOperationMetadataSchema
>

export const DeleteIdpCredentialOperationMetadataSchema = z
  .object({})
  .meta({
    description: 'LRO response metadata for InboundSamlSsoProfilesService.DeleteIdpCredential.',
  })

export type DeleteIdpCredentialOperationMetadata = z.infer<
  typeof DeleteIdpCredentialOperationMetadataSchema
>

export const DeleteInboundSamlSsoProfileOperationMetadataSchema = z
  .object({})
  .meta({
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.DeleteInboundSamlSsoProfile.',
  })

export type DeleteInboundSamlSsoProfileOperationMetadata = z.infer<
  typeof DeleteInboundSamlSsoProfileOperationMetadataSchema
>

export const DeleteInboundSsoAssignmentOperationMetadataSchema = z
  .object({})
  .meta({
    description:
      'LRO response metadata for InboundSsoAssignmentsService.DeleteInboundSsoAssignment.',
  })

export type DeleteInboundSsoAssignmentOperationMetadata = z.infer<
  typeof DeleteInboundSsoAssignmentOperationMetadataSchema
>

export const DsaPublicKeyInfoSchema = z
  .object({
    keySize: z
      .int32()
      .meta({ description: 'Key size in bits (size of parameter P).' })
      .exactOptional(),
  })
  .meta({ description: 'Information of a DSA public key.' })

export type DsaPublicKeyInfo = z.infer<typeof DsaPublicKeyInfoSchema>

export const DynamicGroupQuerySchema = z
  .object({
    query: z
      .string()
      .meta({
        description:
          "Query that determines the memberships of the dynamic group. Examples: All users with at least one `organizations.department` of engineering. `user.organizations.exists(org, org.department=='engineering')` All users with at least one location that has `area` of `foo` and `building_id` of `bar`. `user.locations.exists(loc, loc.area=='foo' && loc.building_id=='bar')` All users with any variation of the name John Doe (case-insensitive queries add `equalsIgnoreCase()` to the value being queried). `user.name.value.equalsIgnoreCase('jOhn DoE')`",
      })
      .exactOptional(),
    resourceType: z.enum(['RESOURCE_TYPE_UNSPECIFIED', 'USER']).exactOptional(),
  })
  .meta({ description: 'Defines a query on a resource.' })

export type DynamicGroupQuery = z.infer<typeof DynamicGroupQuerySchema>

export const DynamicGroupStatusSchema = z
  .object({
    status: z
      .enum(['STATUS_UNSPECIFIED', 'UP_TO_DATE', 'UPDATING_MEMBERSHIPS', 'INVALID_QUERY'])
      .meta({ description: 'Status of the dynamic group.' })
      .exactOptional(),
    statusTime: z
      .string()
      .meta({
        description:
          'The latest time at which the dynamic group is guaranteed to be in the given status. If status is `UP_TO_DATE`, the latest time at which the dynamic group was confirmed to be up-to-date. If status is `UPDATING_MEMBERSHIPS`, the time at which dynamic group was created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The current status of a dynamic group along with timestamp.' })

export type DynamicGroupStatus = z.infer<typeof DynamicGroupStatusSchema>

export const DynamicGroupMetadataSchema = z
  .object({
    queries: z
      .array(DynamicGroupQuerySchema)
      .meta({
        description:
          'Memberships will be the union of all queries. Only one entry with USER resource is currently supported. Customers can create up to 100 dynamic groups.',
      })
      .exactOptional(),
    status: DynamicGroupStatusSchema.meta({
      description: 'Output only. Status of the dynamic group.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Dynamic group metadata like queries and status.' })

export type DynamicGroupMetadata = z.infer<typeof DynamicGroupMetadataSchema>

export const EntityKeySchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "The ID of the entity. For Google-managed entities, the `id` must be the email address of an existing group or user. For external-identity-mapped entities, the `id` must be a string conforming to the Identity Source's requirements. Must be unique within a `namespace`.",
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'The namespace in which the entity exists. If not specified, the `EntityKey` represents a Google-managed entity such as a Google user or a Google Group. If specified, the `EntityKey` represents an external-identity-mapped group. The namespace must correspond to an identity source created in Admin Console and must be in the form of `identitysources/{identity_source_id}`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s.',
  })

export type EntityKey = z.infer<typeof EntityKeySchema>

export const ExpiryDetailSchema = z
  .object({
    expireTime: z
      .string()
      .meta({ description: 'The time at which the `MembershipRole` will expire.' })
      .exactOptional(),
  })
  .meta({ description: 'The `MembershipRole` expiry details.' })

export type ExpiryDetail = z.infer<typeof ExpiryDetailSchema>

export const MembershipRoleRestrictionEvaluationSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'COMPLIANT', 'FORWARD_COMPLIANT', 'NON_COMPLIANT', 'EVALUATING'])
      .meta({ description: 'Output only. The current state of the restriction', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The evaluated state of this restriction.' })

export type MembershipRoleRestrictionEvaluation = z.infer<
  typeof MembershipRoleRestrictionEvaluationSchema
>

export const RestrictionEvaluationsSchema = z
  .object({
    memberRestrictionEvaluation: MembershipRoleRestrictionEvaluationSchema.meta({
      description:
        'Evaluation of the member restriction applied to this membership. Empty if the user lacks permission to view the restriction evaluation.',
    }).exactOptional(),
  })
  .meta({ description: 'Evaluations of restrictions applied to parent group on this membership.' })

export type RestrictionEvaluations = z.infer<typeof RestrictionEvaluationsSchema>

export const MembershipRoleSchema = z
  .object({
    expiryDetail: ExpiryDetailSchema.meta({
      description:
        'The expiry details of the `MembershipRole`. Expiry details are only supported for `MEMBER` `MembershipRoles`. May be set if `name` is `MEMBER`. Must not be set if `name` is any other value.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the `MembershipRole`. Must be one of `OWNER`, `MANAGER`, `MEMBER`.',
      })
      .exactOptional(),
    restrictionEvaluations: RestrictionEvaluationsSchema.meta({
      description: 'Evaluations of restrictions applied to parent group on this membership.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A membership role within the Cloud Identity Groups API. A `MembershipRole` defines the privileges granted to a `Membership`.',
  })

export type MembershipRole = z.infer<typeof MembershipRoleSchema>

export const MembershipSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the `Membership` was created.',
        readOnly: true,
      })
      .exactOptional(),
    deliverySetting: z
      .enum(['DELIVERY_SETTING_UNSPECIFIED', 'ALL_MAIL', 'DIGEST', 'DAILY', 'NONE', 'DISABLED'])
      .meta({
        description: 'Output only. Delivery setting associated with the membership.',
        readOnly: true,
      })
      .exactOptional(),
    memberKey: EntityKeySchema.meta({
      description:
        'Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
        readOnly: true,
      })
      .exactOptional(),
    preferredMemberKey: EntityKeySchema.meta({
      description:
        'Required. Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
    }).exactOptional(),
    roles: z
      .array(MembershipRoleSchema)
      .meta({
        description:
          'The `MembershipRole`s that apply to the `Membership`. If unspecified, defaults to a single `MembershipRole` with `name` `MEMBER`. Must not contain duplicate `MembershipRole`s with the same `name`.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'USER', 'SERVICE_ACCOUNT', 'GROUP', 'SHARED_DRIVE', 'OTHER'])
      .meta({ description: 'Output only. The type of the membership.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the `Membership` was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A membership within the Cloud Identity Groups API. A `Membership` defines a relationship between a `Group` and an entity belonging to that `Group`, referred to as a "member".',
  })

export type Membership = z.infer<typeof MembershipSchema>

export const MembershipAdjacencyListSchema = z
  .object({
    edges: z
      .array(MembershipSchema)
      .meta({
        description:
          'Each edge contains information about the member that belongs to this group. Note: Fields returned here will help identify the specific Membership resource (e.g name, preferred_member_key and role), but may not be a comprehensive list of all fields.',
      })
      .exactOptional(),
    group: z
      .string()
      .meta({ description: 'Resource name of the group that the members belong to.' })
      .exactOptional(),
  })
  .meta({ description: "Membership graph's path information as an adjacency list." })

export type MembershipAdjacencyList = z.infer<typeof MembershipAdjacencyListSchema>

export const PosixGroupSchema = z
  .object({
    gid: z.string().meta({ description: 'GID of the POSIX group.' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the POSIX group.' }).exactOptional(),
    systemId: z
      .string()
      .meta({
        description:
          'System identifier for which group name and gid apply to. If not specified it will default to empty value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'POSIX Group definition to represent a group in a POSIX compliant system.' })

export type PosixGroup = z.infer<typeof PosixGroupSchema>

export const GroupSchema = z
  .object({
    additionalGroupKeys: z
      .array(EntityKeySchema)
      .meta({
        description: 'Output only. Additional group keys associated with the Group.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the `Group` was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the `Group`.' })
      .exactOptional(),
    dynamicGroupMetadata: DynamicGroupMetadataSchema.meta({
      description: 'Optional. Dynamic group metadata like queries and status.',
    }).exactOptional(),
    groupKey: EntityKeySchema.meta({
      description: 'Required. The `EntityKey` of the `Group`.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Required. One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
        readOnly: true,
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/{identity_source}` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/{customer_id}` for Google Groups. The `customer_id` must begin with "C" (for example, \'C046psxkn\'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)',
      })
      .exactOptional(),
    posixGroups: z
      .array(PosixGroupSchema)
      .meta({ description: 'Optional. The POSIX groups associated with the `Group`.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the `Group` was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A group within the Cloud Identity Groups API. A `Group` is a collection of entities, where each entity is either a user, another group, or a service account.',
  })

export type Group = z.infer<typeof GroupSchema>

export const GetMembershipGraphResponseSchema = z
  .object({
    adjacencyList: z
      .array(MembershipAdjacencyListSchema)
      .meta({
        description: "The membership graph's path information represented as an adjacency list.",
      })
      .exactOptional(),
    groups: z
      .array(GroupSchema)
      .meta({
        description:
          "The resources representing each group in the adjacency list. Each group in this list can be correlated to a 'group' of the MembershipAdjacencyList using the 'name' of the Group resource.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.GetMembershipGraph.' })

export type GetMembershipGraphResponse = z.infer<typeof GetMembershipGraphResponseSchema>

export const GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema = z
  .object({
    enabledUnknownSources: z
      .boolean()
      .meta({
        description: 'Whether applications from unknown sources can be installed on device.',
      })
      .exactOptional(),
    ownerProfileAccount: z
      .boolean()
      .meta({
        description:
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
      })
      .exactOptional(),
    ownershipPrivilege: z
      .enum([
        'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
        'DEVICE_ADMINISTRATOR',
        'PROFILE_OWNER',
        'DEVICE_OWNER',
      ])
      .meta({ description: 'Ownership privileges on device.' })
      .exactOptional(),
    supportsWorkProfile: z
      .boolean()
      .meta({
        description:
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource representing the Android specific attributes of a Device.' })

export type GoogleAppsCloudidentityDevicesV1AndroidAttributes = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for ApproveDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceUserSchema = z
  .object({
    compromisedState: z
      .enum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED'])
      .meta({ description: 'Compromised State of the DeviceUser object' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'When the user first signed in to the device' })
      .exactOptional(),
    firstSyncTime: z
      .string()
      .meta({
        description: 'Output only. Most recent time when user registered with this service.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
        readOnly: true,
      })
      .exactOptional(),
    lastSyncTime: z
      .string()
      .meta({
        description: 'Output only. Last time when user synced with policies.',
        readOnly: true,
      })
      .exactOptional(),
    managementState: z
      .enum([
        'MANAGEMENT_STATE_UNSPECIFIED',
        'WIPING',
        'WIPED',
        'APPROVED',
        'BLOCKED',
        'PENDING_APPROVAL',
        'UNENROLLED',
      ])
      .meta({
        description: 'Output only. Management state of the user on the device.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device}/deviceUsers/{device_user}`, where `device_user` uniquely identifies a user's use of a device.",
        readOnly: true,
      })
      .exactOptional(),
    passwordState: z
      .enum(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET'])
      .meta({ description: 'Password state of the DeviceUser object' })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({
        description: 'Output only. User agent on the device for this specific user',
        readOnly: true,
      })
      .exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'Email address of the user registered on the device.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  })

export type GoogleAppsCloudidentityDevicesV1DeviceUser = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1DeviceUserSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema = z
  .object({
    deviceUser: GoogleAppsCloudidentityDevicesV1DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for approving the device to access user data.' })

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponse = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for BlockDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema = z
  .object({
    deviceUser: GoogleAppsCloudidentityDevicesV1DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for blocking the device from accessing user data.' })

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponse = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for CancelWipeDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceSchema = z
  .object({
    androidSpecificAttributes: GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema.meta({
      description: 'Output only. Attributes specific to Android devices.',
      readOnly: true,
    }).exactOptional(),
    assetTag: z.string().meta({ description: 'Asset tag of the device.' }).exactOptional(),
    basebandVersion: z
      .string()
      .meta({ description: 'Output only. Baseband version of the device.', readOnly: true })
      .exactOptional(),
    bootloaderVersion: z
      .string()
      .meta({
        description: 'Output only. Device bootloader version. Example: 0.6.7.',
        readOnly: true,
      })
      .exactOptional(),
    brand: z
      .string()
      .meta({ description: 'Output only. Device brand. Example: Samsung.', readOnly: true })
      .exactOptional(),
    buildNumber: z
      .string()
      .meta({ description: 'Output only. Build number of the device.', readOnly: true })
      .exactOptional(),
    compromisedState: z
      .enum(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED'])
      .meta({
        description: 'Output only. Represents whether the Device is compromised.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        readOnly: true,
      })
      .exactOptional(),
    deviceId: z.string().meta({ description: 'Unique identifier for the device.' }).exactOptional(),
    deviceType: z
      .enum([
        'DEVICE_TYPE_UNSPECIFIED',
        'ANDROID',
        'IOS',
        'GOOGLE_SYNC',
        'WINDOWS',
        'MAC_OS',
        'LINUX',
        'CHROME_OS',
      ])
      .meta({ description: 'Output only. Type of device.', readOnly: true })
      .exactOptional(),
    enabledDeveloperOptions: z
      .boolean()
      .meta({
        description: 'Output only. Whether developer options is enabled on device.',
        readOnly: true,
      })
      .exactOptional(),
    enabledUsbDebugging: z
      .boolean()
      .meta({
        description: 'Output only. Whether USB debugging is enabled on device.',
        readOnly: true,
      })
      .exactOptional(),
    encryptionState: z
      .enum(['ENCRYPTION_STATE_UNSPECIFIED', 'UNSUPPORTED_BY_DEVICE', 'ENCRYPTED', 'NOT_ENCRYPTED'])
      .meta({ description: 'Output only. Device encryption state.', readOnly: true })
      .exactOptional(),
    imei: z
      .string()
      .meta({
        description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
        readOnly: true,
      })
      .exactOptional(),
    kernelVersion: z
      .string()
      .meta({ description: 'Output only. Kernel version of the device.', readOnly: true })
      .exactOptional(),
    lastSyncTime: z
      .string()
      .meta({ description: 'Most recent time when device synced with this service.' })
      .exactOptional(),
    managementState: z
      .enum([
        'MANAGEMENT_STATE_UNSPECIFIED',
        'APPROVED',
        'BLOCKED',
        'PENDING',
        'UNPROVISIONED',
        'WIPING',
        'WIPED',
      ])
      .meta({ description: 'Output only. Management state of the device', readOnly: true })
      .exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'Output only. Device manufacturer. Example: Motorola.', readOnly: true })
      .exactOptional(),
    meid: z
      .string()
      .meta({
        description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
        readOnly: true,
      })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Output only. Model name of device. Example: Pixel 3.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device}`, where device is the unique id assigned to the Device.',
        readOnly: true,
      })
      .exactOptional(),
    networkOperator: z
      .string()
      .meta({
        description: 'Output only. Mobile or network operator of device, if available.',
        readOnly: true,
      })
      .exactOptional(),
    osVersion: z
      .string()
      .meta({
        description: 'Output only. OS version of the device. Example: Android 8.1.0.',
        readOnly: true,
      })
      .exactOptional(),
    otherAccounts: z
      .array(z.string())
      .meta({
        description:
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        readOnly: true,
      })
      .exactOptional(),
    ownerType: z
      .enum(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD'])
      .meta({
        description: 'Output only. Whether the device is owned by the company or an individual',
        readOnly: true,
      })
      .exactOptional(),
    releaseVersion: z
      .string()
      .meta({ description: 'Output only. OS release version. Example: 6.0.', readOnly: true })
      .exactOptional(),
    securityPatchTime: z
      .string()
      .meta({
        description: 'Output only. OS security patch update time on device.',
        readOnly: true,
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'Serial Number of device. Example: HT82V1A01076.' })
      .exactOptional(),
    wifiMacAddresses: z
      .array(z.string())
      .meta({ description: 'WiFi MAC addresses of device.' })
      .exactOptional(),
  })
  .meta({
    description:
      ' A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  })

export type GoogleAppsCloudidentityDevicesV1Device = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1DeviceSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema = z
  .object({
    device: GoogleAppsCloudidentityDevicesV1DeviceSchema.meta({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for cancelling an unfinished device wipe.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponse = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for CancelWipeDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema = z
  .object({
    deviceUser: GoogleAppsCloudidentityDevicesV1DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for cancelling an unfinished user account wipe.' })

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponse = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema = z
  .object({
    boolValue: z.boolean().meta({ description: 'Represents a boolean value.' }).exactOptional(),
    numberValue: z.number().meta({ description: 'Represents a double value.' }).exactOptional(),
    stringValue: z.string().meta({ description: 'Represents a string value.' }).exactOptional(),
  })
  .meta({ description: 'Additional custom attribute values may be one of these types' })

export type GoogleAppsCloudidentityDevicesV1CustomAttributeValue = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema
>

export const GoogleAppsCloudidentityDevicesV1ClientStateSchema = z
  .object({
    assetTags: z
      .array(z.string())
      .meta({ description: 'The caller can specify asset tags for this resource' })
      .exactOptional(),
    complianceState: z
      .enum(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT'])
      .meta({ description: 'The compliance state of the resource as specified by the API client.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time the client state data was created.',
        readOnly: true,
      })
      .exactOptional(),
    customId: z
      .string()
      .meta({
        description:
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
      })
      .exactOptional(),
    healthScore: z
      .enum(['HEALTH_SCORE_UNSPECIFIED', 'VERY_POOR', 'POOR', 'NEUTRAL', 'GOOD', 'VERY_GOOD'])
      .meta({
        description:
          'The Health score of the resource. The Health score is the callers specification of the condition of the device from a usability point of view. For example, a third-party device management provider may specify a health score based on its compliance with organizational policies.',
      })
      .exactOptional(),
    keyValuePairs: z
      .record(z.string(), GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema)
      .meta({
        description:
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
      })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({
        description: 'Output only. The time the client state data was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    managed: z
      .enum(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED'])
      .meta({ description: 'The management state of the resource as specified by the API client.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device}/deviceUsers/{device_user}/clientState/{partner}`, where partner corresponds to the partner storing the data. For partners belonging to the \"BeyondCorp Alliance\", this is the partner ID specified to you by Google. For all other callers, this is a string of the form: `{customer}-suffix`, where `customer` is your customer ID. The *suffix* is any string the caller specifies. This string will be displayed verbatim in the administration console. This suffix is used in setting up Custom Access Levels in Context-Aware Access. Your organization's customer ID can be obtained from the URL: `GET https://www.googleapis.com/admin/directory/v1/customers/my_customer` The `id` field in the response contains the customer ID starting with the letter 'C'. The customer ID to be used in this API is the string after the letter 'C' (not including 'C')",
        readOnly: true,
      })
      .exactOptional(),
    ownerType: z
      .enum(['OWNER_TYPE_UNSPECIFIED', 'OWNER_TYPE_CUSTOMER', 'OWNER_TYPE_PARTNER'])
      .meta({ description: 'Output only. The owner of the ClientState', readOnly: true })
      .exactOptional(),
    scoreReason: z
      .string()
      .meta({ description: 'A descriptive cause of the health score.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  })

export type GoogleAppsCloudidentityDevicesV1ClientState = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1ClientStateSchema
>

export const GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for CreateDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1CreateDeviceMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for DeleteDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for DeleteDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for ListEndpointApps LRO.' })

export type GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for SignoutDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for UpdateClientState LRO.' })

export type GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for UpdateDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for WipeDevice LRO.' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema = z
  .object({
    device: GoogleAppsCloudidentityDevicesV1DeviceSchema.meta({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for wiping all data on the device.' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceResponse = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for WipeDeviceUser LRO.' })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadata = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema = z
  .object({
    deviceUser: GoogleAppsCloudidentityDevicesV1DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: "Response message for wiping the user's account from the device." })

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponse = z.infer<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema
>

export const TransitiveMembershipRoleSchema = z
  .object({
    role: z
      .string()
      .meta({
        description:
          'TransitiveMembershipRole in string format. Currently supported TransitiveMembershipRoles: `"MEMBER"`, `"OWNER"`, and `"MANAGER"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message representing the role of a TransitiveMembership.' })

export type TransitiveMembershipRole = z.infer<typeof TransitiveMembershipRoleSchema>

export const GroupRelationSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name for this group.' }).exactOptional(),
    group: z.string().meta({ description: 'Resource name for this group.' }).exactOptional(),
    groupKey: EntityKeySchema.meta({
      description:
        'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels for Group resource.' })
      .exactOptional(),
    relationType: z
      .enum(['RELATION_TYPE_UNSPECIFIED', 'DIRECT', 'INDIRECT', 'DIRECT_AND_INDIRECT'])
      .meta({ description: 'The relation between the member and the transitive group.' })
      .exactOptional(),
    roles: z
      .array(TransitiveMembershipRoleSchema)
      .meta({ description: 'Membership roles of the member for the group.' })
      .exactOptional(),
  })
  .meta({ description: 'Message representing a transitive group of a user or a group.' })

export type GroupRelation = z.infer<typeof GroupRelationSchema>

export const RsaPublicKeyInfoSchema = z
  .object({
    keySize: z
      .int32()
      .meta({ description: 'Key size in bits (size of the modulus).' })
      .exactOptional(),
  })
  .meta({ description: 'Information of a RSA public key.' })

export type RsaPublicKeyInfo = z.infer<typeof RsaPublicKeyInfoSchema>

export const IdpCredentialSchema = z
  .object({
    dsaKeyInfo: DsaPublicKeyInfoSchema.meta({
      description: 'Output only. Information of a DSA public key.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.',
        readOnly: true,
      })
      .exactOptional(),
    rsaKeyInfo: RsaPublicKeyInfoSchema.meta({
      description: 'Output only. Information of a RSA public key.',
      readOnly: true,
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Time when the `IdpCredential` was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Credential for verifying signatures produced by the Identity Provider.' })

export type IdpCredential = z.infer<typeof IdpCredentialSchema>

export const SamlIdpConfigSchema = z
  .object({
    changePasswordUri: z
      .string()
      .meta({
        description:
          'The **Change Password URL** of the identity provider. Users will be sent to this URL when changing their passwords at `myaccount.google.com`. This takes precedence over the change password URL configured at customer-level. Must use `HTTPS`.',
      })
      .exactOptional(),
    entityId: z
      .string()
      .meta({ description: 'Required. The SAML **Entity ID** of the identity provider.' })
      .exactOptional(),
    logoutRedirectUri: z
      .string()
      .meta({
        description:
          'The **Logout Redirect URL** (sign-out page URL) of the identity provider. When a user clicks the sign-out link on a Google page, they will be redirected to this URL. This is a pure redirect with no attached SAML `LogoutRequest` i.e. SAML single logout is not supported. Must use `HTTPS`.',
      })
      .exactOptional(),
    singleSignOnServiceUri: z
      .string()
      .meta({
        description:
          'Required. The `SingleSignOnService` endpoint location (sign-in page URL) of the identity provider. This is the URL where the `AuthnRequest` will be sent. Must use `HTTPS`. Assumed to accept the `HTTP-Redirect` binding.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SAML IDP (identity provider) configuration.' })

export type SamlIdpConfig = z.infer<typeof SamlIdpConfigSchema>

export const SamlSpConfigSchema = z
  .object({
    assertionConsumerServiceUri: z
      .string()
      .meta({
        description:
          'Output only. The SAML **Assertion Consumer Service (ACS) URL** to be used for the IDP-initiated login. Assumed to accept response messages via the `HTTP-POST` binding.',
        readOnly: true,
      })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description: 'Output only. The SAML **Entity ID** for this service provider.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SAML SP (service provider) configuration.' })

export type SamlSpConfig = z.infer<typeof SamlSpConfigSchema>

export const InboundSamlSsoProfileSchema = z
  .object({
    customer: z
      .string()
      .meta({ description: 'Immutable. The customer. For example: `customers/C0123abc`.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Human-readable name of the SAML SSO profile.' })
      .exactOptional(),
    idpConfig: SamlIdpConfigSchema.meta({
      description: 'SAML identity provider configuration.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the SAML SSO profile.',
        readOnly: true,
      })
      .exactOptional(),
    spConfig: SamlSpConfigSchema.meta({
      description:
        'SAML service provider configuration for this SAML SSO profile. These are the service provider details provided by Google that should be configured on the corresponding identity provider.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A [SAML 2.0](https://www.oasis-open.org/standards#samlv2.0) federation between a Google enterprise customer and a SAML identity provider.',
  })

export type InboundSamlSsoProfile = z.infer<typeof InboundSamlSsoProfileSchema>

export const SamlSsoInfoSchema = z
  .object({
    inboundSamlSsoProfile: z
      .string()
      .meta({
        description:
          'Required. Name of the `InboundSamlSsoProfile` to use. Must be of the form `inboundSamlSsoProfiles/{inbound_saml_sso_profile}`. ',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details that are applicable when `sso_mode` == `SAML_SSO`.' })

export type SamlSsoInfo = z.infer<typeof SamlSsoInfoSchema>

export const SignInBehaviorSchema = z
  .object({
    redirectCondition: z
      .enum(['REDIRECT_CONDITION_UNSPECIFIED', 'NEVER'])
      .meta({ description: 'When to redirect sign-ins to the IdP.' })
      .exactOptional(),
  })
  .meta({ description: 'Controls sign-in behavior.' })

export type SignInBehavior = z.infer<typeof SignInBehaviorSchema>

export const InboundSsoAssignmentSchema = z
  .object({
    customer: z
      .string()
      .meta({ description: 'Immutable. The customer. For example: `customers/C0123abc`.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Inbound SSO Assignment.',
        readOnly: true,
      })
      .exactOptional(),
    rank: z
      .int32()
      .meta({
        description:
          'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
      })
      .exactOptional(),
    samlSsoInfo: SamlSsoInfoSchema.meta({
      description: 'SAML SSO details. Must be set if and only if `sso_mode` is set to `SAML_SSO`.',
    }).exactOptional(),
    signInBehavior: SignInBehaviorSchema.meta({
      description:
        'Assertions about users assigned to an IdP will always be accepted from that IdP. This controls whether/when Google should redirect a user to the IdP. Unset (defaults) is the recommended configuration.',
    }).exactOptional(),
    ssoMode: z
      .enum(['SSO_MODE_UNSPECIFIED', 'SSO_OFF', 'SAML_SSO', 'DOMAIN_WIDE_SAML_IF_ENABLED'])
      .meta({ description: 'Inbound SSO behavior.' })
      .exactOptional(),
    targetGroup: z
      .string()
      .meta({ description: 'Immutable. Must be of the form `groups/{group}`.' })
      .exactOptional(),
    targetOrgUnit: z
      .string()
      .meta({ description: 'Immutable. Must be of the form `orgUnits/{org_unit}`.' })
      .exactOptional(),
  })
  .meta({ description: 'Targets with "set" SSO assignments and their respective assignments.' })

export type InboundSsoAssignment = z.infer<typeof InboundSsoAssignmentSchema>

export const IsInvitableUserResponseSchema = z
  .object({
    isInvitableUser: z
      .boolean()
      .meta({ description: 'Returns true if the email address is invitable.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for IsInvitableUser RPC.' })

export type IsInvitableUserResponse = z.infer<typeof IsInvitableUserResponseSchema>

export const ListClientStatesResponseSchema = z
  .object({
    clientStates: z
      .array(ClientStateSchema)
      .meta({ description: 'Client states meeting the list restrictions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response message that is returned in LRO result of ListClientStates Operation.',
  })

export type ListClientStatesResponse = z.infer<typeof ListClientStatesResponseSchema>

export const ListDeviceUsersResponseSchema = z
  .object({
    deviceUsers: z
      .array(DeviceUserSchema)
      .meta({ description: 'Devices meeting the list restrictions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message that is returned from the ListDeviceUsers method.' })

export type ListDeviceUsersResponse = z.infer<typeof ListDeviceUsersResponseSchema>

export const ListDevicesResponseSchema = z
  .object({
    devices: z
      .array(DeviceSchema)
      .meta({ description: 'Devices meeting the list restrictions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message that is returned from the ListDevices method.' })

export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>

export const ListGroupsResponseSchema = z
  .object({
    groups: z
      .array(GroupSchema)
      .meta({ description: 'The `Group` resources under the specified `parent`.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for GroupsService.ListGroups.' })

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const ListIdpCredentialsResponseSchema = z
  .object({
    idpCredentials: z
      .array(IdpCredentialSchema)
      .meta({ description: 'The IdpCredentials from the specified InboundSamlSsoProfile.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response of the InboundSamlSsoProfilesService.ListIdpCredentials method.' })

export type ListIdpCredentialsResponse = z.infer<typeof ListIdpCredentialsResponseSchema>

export const ListInboundSamlSsoProfilesResponseSchema = z
  .object({
    inboundSamlSsoProfiles: z
      .array(InboundSamlSsoProfileSchema)
      .meta({ description: 'List of InboundSamlSsoProfiles.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response of the InboundSamlSsoProfilesService.ListInboundSamlSsoProfiles method.',
  })

export type ListInboundSamlSsoProfilesResponse = z.infer<
  typeof ListInboundSamlSsoProfilesResponseSchema
>

export const ListInboundSsoAssignmentsResponseSchema = z
  .object({
    inboundSsoAssignments: z
      .array(InboundSsoAssignmentSchema)
      .meta({ description: 'The assignments.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response of the InboundSsoAssignmentsService.ListInboundSsoAssignments method.',
  })

export type ListInboundSsoAssignmentsResponse = z.infer<
  typeof ListInboundSsoAssignmentsResponseSchema
>

export const ListMembershipsResponseSchema = z
  .object({
    memberships: z
      .array(MembershipSchema)
      .meta({ description: 'The `Membership`s under the specified `parent`.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.ListMemberships.' })

export type ListMembershipsResponse = z.infer<typeof ListMembershipsResponseSchema>

export const OrgMembershipSchema = z
  .object({
    member: z
      .string()
      .meta({
        description:
          'Immutable. Org member id as full resource name. Format for shared drive resource: //drive.googleapis.com/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
      })
      .exactOptional(),
    memberUri: z
      .string()
      .meta({
        description:
          'Uri with which you can read the member. This follows https://aip.dev/122 Format for shared drive resource: https://drive.googleapis.com/drive/v3/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Immutable. The [resource name](https://cloud.google.com/apis/design/resource_names) of the OrgMembership. Format: orgUnits/{$orgUnitId}/memberships/{$membership} The `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits). The `$membership` shall be of the form `{$entityType};{$memberId}`, where `$entityType` is the enum value of [OrgMembership.EntityType], and `memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource) for OrgMembership.EntityType.SHARED_DRIVE.',
      })
      .exactOptional(),
    type: z
      .enum(['ENTITY_TYPE_UNSPECIFIED', 'SHARED_DRIVE'])
      .meta({ description: 'Immutable. Entity type for the org member.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A membership in an OrgUnit. An `OrgMembership` defines a relationship between an `OrgUnit` and an entity belonging to that `OrgUnit`, referred to as a "member".',
  })

export type OrgMembership = z.infer<typeof OrgMembershipSchema>

export const ListOrgMembershipsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      })
      .exactOptional(),
    orgMemberships: z
      .array(OrgMembershipSchema)
      .meta({ description: 'The non-vacuous membership in an orgUnit.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for OrgMembershipsService.ListOrgMemberships.' })

export type ListOrgMembershipsResponse = z.infer<typeof ListOrgMembershipsResponseSchema>

export const UserInvitationSchema = z
  .object({
    mailsSentCount: z
      .string()
      .meta({ description: 'Number of invitation emails sent to the user.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Shall be of the form `customers/{customer}/userinvitations/{user_email_address}`.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NOT_YET_SENT', 'INVITED', 'ACCEPTED', 'DECLINED'])
      .meta({ description: 'State of the `UserInvitation`.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Time when the `UserInvitation` was last updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      "The `UserInvitation` resource represents an email that can be sent to an unmanaged user account inviting them to join the customer's Google Workspace or Cloud Identity account. An unmanaged account shares an email address domain with the Google Workspace or Cloud Identity account but is not managed by it yet. If the user accepts the `UserInvitation`, the user account will become managed.",
  })

export type UserInvitation = z.infer<typeof UserInvitationSchema>

export const ListUserInvitationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token for the next page. If not empty, indicates that there may be more `UserInvitation` resources that match the listing request; this value can be used in a subsequent ListUserInvitationsRequest to get continued results with the current list call.',
      })
      .exactOptional(),
    userInvitations: z
      .array(UserInvitationSchema)
      .meta({ description: 'The list of UserInvitation resources.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserInvitation listing request.' })

export type ListUserInvitationsResponse = z.infer<typeof ListUserInvitationsResponseSchema>

export const LookupGroupNameResponseSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Group`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for GroupsService.LookupGroupName.' })

export type LookupGroupNameResponse = z.infer<typeof LookupGroupNameResponseSchema>

export const LookupMembershipNameResponseSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Membership`. Must be of the form `groups/{group_id}/memberships/{membership_id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.LookupMembershipName.' })

export type LookupMembershipNameResponse = z.infer<typeof LookupMembershipNameResponseSchema>

export const LookupSelfDeviceUsersResponseSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          'The customer Id that may be passed back to other Devices API methods such as List, Get, etc.',
      })
      .exactOptional(),
    names: z
      .array(z.string())
      .meta({
        description:
          '[Resource names](https://cloud.google.com/apis/design/resource_names) of the DeviceUsers in the format: `devices/{device_id}/deviceUsers/{user_resource_id}`, where device_id is the unique ID assigned to a Device and user_resource_id is the unique user ID',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Response containing resource names of the DeviceUsers associated with the caller's credentials.",
  })

export type LookupSelfDeviceUsersResponse = z.infer<typeof LookupSelfDeviceUsersResponseSchema>

export const MemberRelationSchema = z
  .object({
    member: z.string().meta({ description: 'Resource name for this member.' }).exactOptional(),
    preferredMemberKey: z
      .array(EntityKeySchema)
      .meta({
        description:
          'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
      })
      .exactOptional(),
    relationType: z
      .enum(['RELATION_TYPE_UNSPECIFIED', 'DIRECT', 'INDIRECT', 'DIRECT_AND_INDIRECT'])
      .meta({ description: 'The relation between the group and the transitive membership.' })
      .exactOptional(),
    roles: z
      .array(TransitiveMembershipRoleSchema)
      .meta({ description: 'The membership role details (i.e name of role and expiry time).' })
      .exactOptional(),
  })
  .meta({ description: 'Message representing a transitive membership of a group.' })

export type MemberRelation = z.infer<typeof MemberRelationSchema>

export const RestrictionEvaluationSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'EVALUATING', 'COMPLIANT', 'FORWARD_COMPLIANT', 'NON_COMPLIANT'])
      .meta({ description: 'Output only. The current state of the restriction', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The evaluated state of this restriction.' })

export type RestrictionEvaluation = z.infer<typeof RestrictionEvaluationSchema>

export const MemberRestrictionSchema = z
  .object({
    evaluation: RestrictionEvaluationSchema.meta({
      description: 'The evaluated state of this restriction on a group.',
    }).exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Member Restriction as defined by CEL expression. Supported restrictions are: `member.customer_id` and `member.type`. Valid values for `member.type` are `1`, `2` and `3`. They correspond to USER, SERVICE_ACCOUNT, and GROUP respectively. The value for `member.customer_id` only supports `groupCustomerId()` currently which means the customer id of the group will be used for restriction. Supported operators are `&&`, `||` and `==`, corresponding to AND, OR, and EQUAL. Examples: Allow only service accounts of given customer to be members. `member.type == 2 && member.customer_id == groupCustomerId()` Allow only users or groups to be members. `member.type == 1 || member.type == 3`',
      })
      .exactOptional(),
  })
  .meta({ description: 'The definition of MemberRestriction' })

export type MemberRestriction = z.infer<typeof MemberRestrictionSchema>

export const MembershipRelationSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'An extended description to help users determine the purpose of a `Group`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the `Group`.' })
      .exactOptional(),
    group: z
      .string()
      .meta({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
      })
      .exactOptional(),
    groupKey: EntityKeySchema.meta({
      description: 'The `EntityKey` of the `Group`.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value.',
      })
      .exactOptional(),
    membership: z
      .string()
      .meta({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
      })
      .exactOptional(),
    roles: z
      .array(MembershipRoleSchema)
      .meta({ description: 'The `MembershipRole`s that apply to the `Membership`.' })
      .exactOptional(),
  })
  .meta({ description: 'Message containing membership relation.' })

export type MembershipRelation = z.infer<typeof MembershipRelationSchema>

export const UpdateMembershipRolesParamsSchema = z
  .object({
    fieldMask: z
      .string()
      .meta({
        description:
          'The fully-qualified names of fields to update. May only contain the field `expiry_detail.expire_time`.',
      })
      .exactOptional(),
    membershipRole: MembershipRoleSchema.meta({
      description:
        'The `MembershipRole`s to be updated. Only `MEMBER` `MembershipRoles` can currently be updated. May only contain a `MembershipRole` with `name` `MEMBER`.',
    }).exactOptional(),
  })
  .meta({ description: 'The details of an update to a `MembershipRole`.' })

export type UpdateMembershipRolesParams = z.infer<typeof UpdateMembershipRolesParamsSchema>

export const ModifyMembershipRolesRequestSchema = z
  .object({
    addRoles: z
      .array(MembershipRoleSchema)
      .meta({
        description:
          'The `MembershipRole`s to be added. Adding or removing roles in the same request as updating roles is not supported. Must not be set if `update_roles_params` is set.',
      })
      .exactOptional(),
    removeRoles: z
      .array(z.string())
      .meta({
        description:
          'The `name`s of the `MembershipRole`s to be removed. Adding or removing roles in the same request as updating roles is not supported. It is not possible to remove the `MEMBER` `MembershipRole`. If you wish to delete a `Membership`, call MembershipsService.DeleteMembership instead. Must not contain `MEMBER`. Must not be set if `update_roles_params` is set.',
      })
      .exactOptional(),
    updateRolesParams: z
      .array(UpdateMembershipRolesParamsSchema)
      .meta({
        description:
          'The `MembershipRole`s to be updated. Updating roles in the same request as adding or removing roles is not supported. Must not be set if either `add_roles` or `remove_roles` is set.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for MembershipsService.ModifyMembershipRoles.' })

export type ModifyMembershipRolesRequest = z.infer<typeof ModifyMembershipRolesRequestSchema>

export const ModifyMembershipRolesResponseSchema = z
  .object({
    membership: MembershipSchema.meta({
      description: 'The `Membership` resource after modifying its `MembershipRole`s.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.ModifyMembershipRoles.' })

export type ModifyMembershipRolesResponse = z.infer<typeof ModifyMembershipRolesResponseSchema>

export const MoveOrgMembershipRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          'Required. Immutable. Customer on whose membership change is made. All authorization will happen on the role assignments of this customer. Format: customers/{$customerId} where `$customerId` is the `id` from the [Admin SDK `Customer` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers). You may also use `customers/my_customer` to specify your own organization.',
      })
      .exactOptional(),
    destinationOrgUnit: z
      .string()
      .meta({
        description:
          'Required. Immutable. OrgUnit where the membership will be moved to. Format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for OrgMembershipsService.MoveOrgMembership.' })

export type MoveOrgMembershipRequest = z.infer<typeof MoveOrgMembershipRequestSchema>

export const StatusSchema = z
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

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const SearchDirectGroupsResponseSchema = z
  .object({
    memberships: z
      .array(MembershipRelationSchema)
      .meta({ description: 'List of direct groups satisfying the query.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.SearchDirectGroups.' })

export type SearchDirectGroupsResponse = z.infer<typeof SearchDirectGroupsResponseSchema>

export const SearchGroupsResponseSchema = z
  .object({
    groups: z
      .array(GroupSchema)
      .meta({ description: 'The `Group` resources that match the search query.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for GroupsService.SearchGroups.' })

export type SearchGroupsResponse = z.infer<typeof SearchGroupsResponseSchema>

export const SearchTransitiveGroupsResponseSchema = z
  .object({
    memberships: z
      .array(GroupRelationSchema)
      .meta({ description: 'List of transitive groups satisfying the query.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.SearchTransitiveGroups.' })

export type SearchTransitiveGroupsResponse = z.infer<typeof SearchTransitiveGroupsResponseSchema>

export const SearchTransitiveMembershipsResponseSchema = z
  .object({
    memberships: z
      .array(MemberRelationSchema)
      .meta({ description: 'List of transitive memberships satisfying the query.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for MembershipsService.SearchTransitiveMemberships.' })

export type SearchTransitiveMembershipsResponse = z.infer<
  typeof SearchTransitiveMembershipsResponseSchema
>

export const SecuritySettingsSchema = z
  .object({
    memberRestriction: MemberRestrictionSchema.meta({
      description: 'The Member Restriction value',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the security settings. Shall be of the form `groups/{group_id}/securitySettings`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The definiion of security settings.' })

export type SecuritySettings = z.infer<typeof SecuritySettingsSchema>

export const SendUserInvitationRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to send email for inviting target user corresponding to the UserInvitation.',
  })

export type SendUserInvitationRequest = z.infer<typeof SendUserInvitationRequestSchema>

export const UpdateInboundSamlSsoProfileOperationMetadataSchema = z
  .object({})
  .meta({
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.UpdateInboundSamlSsoProfile.',
  })

export type UpdateInboundSamlSsoProfileOperationMetadata = z.infer<
  typeof UpdateInboundSamlSsoProfileOperationMetadataSchema
>

export const UpdateInboundSsoAssignmentOperationMetadataSchema = z
  .object({})
  .meta({
    description:
      'LRO response metadata for InboundSsoAssignmentsService.UpdateInboundSsoAssignment.',
  })

export type UpdateInboundSsoAssignmentOperationMetadata = z.infer<
  typeof UpdateInboundSsoAssignmentOperationMetadataSchema
>

export const WipeDeviceRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      })
      .exactOptional(),
    removeResetLock: z
      .boolean()
      .meta({
        description:
          'Optional. Specifies if a user is able to factory reset a device after a Device Wipe. On iOS, this is called "Activation Lock", while on Android, this is known as "Factory Reset Protection". If true, this protection will be removed from the device, so that a user can successfully factory reset. If false, the setting is untouched on the device.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for wiping all data on the device.' })

export type WipeDeviceRequest = z.infer<typeof WipeDeviceRequestSchema>

export const WipeDeviceResponseSchema = z
  .object({
    device: DeviceSchema.meta({
      description:
        'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for wiping all data on the device.' })

export type WipeDeviceResponse = z.infer<typeof WipeDeviceResponseSchema>

export const WipeDeviceUserRequestSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for starting an account wipe on device.' })

export type WipeDeviceUserRequest = z.infer<typeof WipeDeviceUserRequestSchema>

export const WipeDeviceUserResponseSchema = z
  .object({
    deviceUser: DeviceUserSchema.meta({
      description: 'Resultant DeviceUser object for the action.',
    }).exactOptional(),
  })
  .meta({ description: "Response message for wiping the user's account from the device." })

export type WipeDeviceUserResponse = z.infer<typeof WipeDeviceUserResponseSchema>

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
    customer: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum(['VIEW_UNSPECIFIED', 'COMPANY_INVENTORY', 'USER_ASSIGNED_DEVICES'])
      .exactOptional(),
  }),
  response: ListDevicesResponseSchema,
})

export const postV1beta1DevicesHandler = defineHandler({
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
  json: CreateDeviceRequestSchema,
  response: OperationSchema,
})

export const getV1beta1GroupsHandler = defineHandler({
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
    parent: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: ListGroupsResponseSchema,
})

export const postV1beta1GroupsHandler = defineHandler({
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
    initialGroupConfig: z
      .enum(['INITIAL_GROUP_CONFIG_UNSPECIFIED', 'WITH_INITIAL_OWNER', 'EMPTY'])
      .exactOptional(),
  }),
  json: GroupSchema,
  response: OperationSchema,
})

export const getV1beta1GroupsLookupHandler = defineHandler({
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
    'groupKey.id': z.string().exactOptional(),
    'groupKey.namespace': z.string().exactOptional(),
  }),
  response: LookupGroupNameResponseSchema,
})

export const getV1beta1GroupsSearchHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
    view: z.enum(['BASIC', 'FULL']).exactOptional(),
  }),
  response: SearchGroupsResponseSchema,
})

export const getV1beta1InboundSamlSsoProfilesHandler = defineHandler({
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
  response: ListInboundSamlSsoProfilesResponseSchema,
})

export const postV1beta1InboundSamlSsoProfilesHandler = defineHandler({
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
  json: InboundSamlSsoProfileSchema,
  response: OperationSchema,
})

export const getV1beta1InboundSsoAssignmentsHandler = defineHandler({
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
  response: ListInboundSsoAssignmentsResponseSchema,
})

export const postV1beta1InboundSsoAssignmentsHandler = defineHandler({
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
  json: InboundSsoAssignmentSchema,
  response: OperationSchema,
})

export const getV1beta1NameHandler = defineHandler({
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
    readMask: z.string().exactOptional(),
  }),
  response: InboundSsoAssignmentSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
    customer: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
  json: InboundSsoAssignmentSchema,
  response: OperationSchema,
})

export const postV1beta1NameApproveHandler = defineHandler({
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
  json: ApproveDeviceUserRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameBlockHandler = defineHandler({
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
  json: BlockDeviceUserRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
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
  json: CancelUserInvitationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameCancelWipeHandler = defineHandler({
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
  json: CancelWipeDeviceUserRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameIsInvitableUserHandler = defineHandler({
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
  response: IsInvitableUserResponseSchema,
})

export const postV1beta1NameModifyMembershipRolesHandler = defineHandler({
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
  json: ModifyMembershipRolesRequestSchema,
  response: ModifyMembershipRolesResponseSchema,
})

export const postV1beta1NameMoveHandler = defineHandler({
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
  json: MoveOrgMembershipRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSendHandler = defineHandler({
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
  json: SendUserInvitationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameWipeHandler = defineHandler({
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
  json: WipeDeviceUserRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentDeviceUsersHandler = defineHandler({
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
    customer: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDeviceUsersResponseSchema,
})

export const getV1beta1ParentIdpCredentialsHandler = defineHandler({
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
  response: ListIdpCredentialsResponseSchema,
})

export const postV1beta1ParentIdpCredentialsAddHandler = defineHandler({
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
  }),
  json: AddIdpCredentialRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentMembershipsHandler = defineHandler({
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
    customer: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z.union([z.literal('BASIC'), z.literal('FULL')]).exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOrgMembershipsResponseSchema,
})

export const postV1beta1ParentMembershipsHandler = defineHandler({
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
  }),
  json: MembershipSchema,
  response: OperationSchema,
})

export const getV1beta1ParentMembershipsCheckTransitiveMembershipHandler = defineHandler({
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
    query: z.string().exactOptional(),
  }),
  response: CheckTransitiveMembershipResponseSchema,
})

export const getV1beta1ParentMembershipsGetMembershipGraphHandler = defineHandler({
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
    query: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getV1beta1ParentMembershipsLookupHandler = defineHandler({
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
    'memberKey.id': z.string().exactOptional(),
    'memberKey.namespace': z.string().exactOptional(),
  }),
  response: LookupMembershipNameResponseSchema,
})

export const getV1beta1ParentMembershipsSearchDirectGroupsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: SearchDirectGroupsResponseSchema,
})

export const getV1beta1ParentMembershipsSearchTransitiveGroupsHandler = defineHandler({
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
    query: z.string().exactOptional(),
  }),
  response: SearchTransitiveGroupsResponseSchema,
})

export const getV1beta1ParentMembershipsSearchTransitiveMembershipsHandler = defineHandler({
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
  response: SearchTransitiveMembershipsResponseSchema,
})

export const getV1beta1ParentUserinvitationsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListUserInvitationsResponseSchema,
})

export const getV1beta1ParentLookupHandler = defineHandler({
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
    androidId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    rawResourceId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  }),
  response: LookupSelfDeviceUsersResponseSchema,
})
