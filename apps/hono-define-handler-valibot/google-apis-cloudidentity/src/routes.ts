import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddIdpCredentialOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('LRO response metadata for InboundSamlSsoProfilesService.AddIdpCredential.'),
)

export type AddIdpCredentialOperationMetadata = v.InferOutput<
  typeof AddIdpCredentialOperationMetadataSchema
>

export const AddIdpCredentialRequestSchema = v.pipe(
  v.partial(
    v.object({
      pemData: v.pipe(
        v.string(),
        v.description(
          'PEM encoded x509 certificate containing the public key for verifying IdP signatures.',
        ),
      ),
    }),
  ),
  v.description(
    'The request for creating an IdpCredential with its associated payload. An InboundSamlSsoProfile can own up to 2 credentials.',
  ),
)

export type AddIdpCredentialRequest = v.InferOutput<typeof AddIdpCredentialRequestSchema>

export const AndroidAttributesSchema = v.pipe(
  v.partial(
    v.object({
      enabledUnknownSources: v.pipe(
        v.boolean(),
        v.description('Whether applications from unknown sources can be installed on device.'),
      ),
      ownerProfileAccount: v.pipe(
        v.boolean(),
        v.description(
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
        ),
      ),
      ownershipPrivilege: v.pipe(
        v.picklist([
          'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
          'DEVICE_ADMINISTRATOR',
          'PROFILE_OWNER',
          'DEVICE_OWNER',
        ]),
        v.description('Ownership privileges on device.'),
      ),
      supportsWorkProfile: v.pipe(
        v.boolean(),
        v.description(
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
        ),
      ),
    }),
  ),
  v.description('Resource representing the Android specific attributes of a Device.'),
)

export type AndroidAttributes = v.InferOutput<typeof AndroidAttributesSchema>

export const ApproveDeviceUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
        ),
      ),
    }),
  ),
  v.description('Request message for approving the device to access user data.'),
)

export type ApproveDeviceUserRequest = v.InferOutput<typeof ApproveDeviceUserRequestSchema>

export const DeviceUserSchema = v.pipe(
  v.partial(
    v.object({
      compromisedState: v.pipe(
        v.picklist(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED']),
        v.description('Compromised State of the DeviceUser object'),
      ),
      createTime: v.pipe(v.string(), v.description('When the user first signed in to the device')),
      firstSyncTime: v.pipe(
        v.string(),
        v.description('Output only. Most recent time when user registered with this service.'),
        v.metadata({ readOnly: true }),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description('Output only. Default locale used on device, in IETF BCP-47 format.'),
        v.metadata({ readOnly: true }),
      ),
      lastSyncTime: v.pipe(
        v.string(),
        v.description('Output only. Last time when user synced with policies.'),
        v.metadata({ readOnly: true }),
      ),
      managementState: v.pipe(
        v.picklist([
          'MANAGEMENT_STATE_UNSPECIFIED',
          'WIPING',
          'WIPED',
          'APPROVED',
          'BLOCKED',
          'PENDING_APPROVAL',
          'UNENROLLED',
        ]),
        v.description('Output only. Management state of the user on the device.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device_id}/deviceUsers/{device_user_id}`, where `device_user_id` uniquely identifies a user's use of a device.",
        ),
        v.metadata({ readOnly: true }),
      ),
      passwordState: v.pipe(
        v.picklist(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET']),
        v.description('Password state of the DeviceUser object'),
      ),
      userAgent: v.pipe(
        v.string(),
        v.description('Output only. User agent on the device for this specific user'),
        v.metadata({ readOnly: true }),
      ),
      userEmail: v.pipe(
        v.string(),
        v.description('Email address of the user registered on the device.'),
      ),
    }),
  ),
  v.description(
    "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  ),
)

export type DeviceUser = v.InferOutput<typeof DeviceUserSchema>

export const ApproveDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description('Response message for approving the device to access user data.'),
)

export type ApproveDeviceUserResponse = v.InferOutput<typeof ApproveDeviceUserResponseSchema>

export const BlockDeviceUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
        ),
      ),
    }),
  ),
  v.description('Request message for blocking account on device.'),
)

export type BlockDeviceUserRequest = v.InferOutput<typeof BlockDeviceUserRequestSchema>

export const BlockDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description('Response message for blocking the device from accessing user data.'),
)

export type BlockDeviceUserResponse = v.InferOutput<typeof BlockDeviceUserResponseSchema>

export const CancelUserInvitationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to cancel sent invitation for target email in UserInvitation.'),
)

export type CancelUserInvitationRequest = v.InferOutput<typeof CancelUserInvitationRequestSchema>

export const CancelWipeDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
        ),
      ),
    }),
  ),
  v.description('Request message for cancelling an unfinished device wipe.'),
)

export type CancelWipeDeviceRequest = v.InferOutput<typeof CancelWipeDeviceRequestSchema>

export const CertificateTemplateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The template id of the template. Example: "1.3.6.1.4.1.311.21.8.15608621.11768144.5720724.16068415.6889630.81.2472537.7784047".',
        ),
      ),
      majorVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Major version of the template. Example: 100.'),
      ),
      minorVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minor version of the template. Example: 12.'),
      ),
    }),
  ),
  v.description('CertificateTemplate (v3 Extension in X.509).'),
)

export type CertificateTemplate = v.InferOutput<typeof CertificateTemplateSchema>

export const CertificateAttributesSchema = v.pipe(
  v.partial(
    v.object({
      certificateTemplate: v.pipe(
        CertificateTemplateSchema,
        v.description('The X.509 extension for CertificateTemplate.'),
      ),
      fingerprint: v.pipe(v.string(), v.description('The encoded certificate fingerprint.')),
      issuer: v.pipe(v.string(), v.description('The name of the issuer of this certificate.')),
      serialNumber: v.pipe(
        v.string(),
        v.description('Serial number of the certificate, Example: "123456789".'),
      ),
      subject: v.pipe(v.string(), v.description('The subject name of this certificate.')),
      thumbprint: v.pipe(v.string(), v.description('The certificate thumbprint.')),
      validationState: v.pipe(
        v.picklist([
          'CERTIFICATE_VALIDATION_STATE_UNSPECIFIED',
          'VALIDATION_SUCCESSFUL',
          'VALIDATION_FAILED',
        ]),
        v.description('Validation state of this certificate.'),
      ),
      validityExpirationTime: v.pipe(
        v.string(),
        v.description('Certificate not valid at or after this timestamp.'),
      ),
      validityStartTime: v.pipe(
        v.string(),
        v.description('Certificate not valid before this timestamp.'),
      ),
    }),
  ),
  v.description('Stores information about a certificate.'),
)

export type CertificateAttributes = v.InferOutput<typeof CertificateAttributesSchema>

export const EndpointVerificationSpecificAttributesSchema = v.pipe(
  v.partial(
    v.object({
      certificateAttributes: v.pipe(
        v.array(CertificateAttributesSchema),
        v.description('Details of certificates.'),
      ),
    }),
  ),
  v.description(
    'Resource representing the Endpoint Verification-specific attributes of a Device. https://cloud.google.com/endpoint-verification/docs/overview',
  ),
)

export type EndpointVerificationSpecificAttributes = v.InferOutput<
  typeof EndpointVerificationSpecificAttributesSchema
>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      androidSpecificAttributes: v.pipe(
        AndroidAttributesSchema,
        v.description('Output only. Attributes specific to Android devices.'),
        v.metadata({ readOnly: true }),
      ),
      assetTag: v.pipe(v.string(), v.description('Asset tag of the device.')),
      basebandVersion: v.pipe(
        v.string(),
        v.description('Output only. Baseband version of the device.'),
        v.metadata({ readOnly: true }),
      ),
      bootloaderVersion: v.pipe(
        v.string(),
        v.description('Output only. Device bootloader version. Example: 0.6.7.'),
        v.metadata({ readOnly: true }),
      ),
      brand: v.pipe(
        v.string(),
        v.description('Output only. Device brand. Example: Samsung.'),
        v.metadata({ readOnly: true }),
      ),
      buildNumber: v.pipe(
        v.string(),
        v.description('Output only. Build number of the device.'),
        v.metadata({ readOnly: true }),
      ),
      clientTypes: v.pipe(
        v.array(
          v.picklist([
            'CLIENT_TYPE_UNSPECIFIED',
            'DRIVE_FS',
            'FUNDAMENTAL',
            'ENDPOINT_VERIFICATION',
            'WINDOWS_ADVANCED',
            'GOOGLE_CREDENTIALS_PROVIDER_FOR_WINDOWS',
          ]),
        ),
        v.description('List of the clients the device is reporting to.'),
      ),
      compromisedState: v.pipe(
        v.picklist(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED']),
        v.description('Output only. Represents whether the Device is compromised.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deviceId: v.pipe(v.string(), v.description('Unique identifier for the device.')),
      deviceType: v.pipe(
        v.picklist([
          'DEVICE_TYPE_UNSPECIFIED',
          'ANDROID',
          'IOS',
          'GOOGLE_SYNC',
          'WINDOWS',
          'MAC_OS',
          'LINUX',
          'CHROME_OS',
        ]),
        v.description('Output only. Type of device.'),
        v.metadata({ readOnly: true }),
      ),
      enabledDeveloperOptions: v.pipe(
        v.boolean(),
        v.description('Output only. Whether developer options is enabled on device.'),
        v.metadata({ readOnly: true }),
      ),
      enabledUsbDebugging: v.pipe(
        v.boolean(),
        v.description('Output only. Whether USB debugging is enabled on device.'),
        v.metadata({ readOnly: true }),
      ),
      encryptionState: v.pipe(
        v.picklist([
          'ENCRYPTION_STATE_UNSPECIFIED',
          'UNSUPPORTED_BY_DEVICE',
          'ENCRYPTED',
          'NOT_ENCRYPTED',
        ]),
        v.description('Output only. Device encryption state.'),
        v.metadata({ readOnly: true }),
      ),
      endpointVerificationSpecificAttributes: v.pipe(
        EndpointVerificationSpecificAttributesSchema,
        v.description('Output only. Attributes specific to Endpoint Verification devices.'),
        v.metadata({ readOnly: true }),
      ),
      hostname: v.pipe(v.string(), v.description('Host name of the device.')),
      imei: v.pipe(
        v.string(),
        v.description('Output only. IMEI number of device if GSM device; empty otherwise.'),
        v.metadata({ readOnly: true }),
      ),
      kernelVersion: v.pipe(
        v.string(),
        v.description('Output only. Kernel version of the device.'),
        v.metadata({ readOnly: true }),
      ),
      lastSyncTime: v.pipe(
        v.string(),
        v.description('Most recent time when device synced with this service.'),
      ),
      managementState: v.pipe(
        v.picklist([
          'MANAGEMENT_STATE_UNSPECIFIED',
          'APPROVED',
          'BLOCKED',
          'PENDING',
          'UNPROVISIONED',
          'WIPING',
          'WIPED',
        ]),
        v.description('Output only. Management state of the device'),
        v.metadata({ readOnly: true }),
      ),
      manufacturer: v.pipe(
        v.string(),
        v.description('Output only. Device manufacturer. Example: Motorola.'),
        v.metadata({ readOnly: true }),
      ),
      meid: v.pipe(
        v.string(),
        v.description('Output only. MEID number of device if CDMA device; empty otherwise.'),
        v.metadata({ readOnly: true }),
      ),
      model: v.pipe(
        v.string(),
        v.description('Output only. Model name of device. Example: Pixel 3.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device_id}`, where device_id is the unique id assigned to the Device.',
        ),
        v.metadata({ readOnly: true }),
      ),
      networkOperator: v.pipe(
        v.string(),
        v.description('Output only. Mobile or network operator of device, if available.'),
        v.metadata({ readOnly: true }),
      ),
      osVersion: v.pipe(
        v.string(),
        v.description('Output only. OS version of the device. Example: Android 8.1.0.'),
        v.metadata({ readOnly: true }),
      ),
      otherAccounts: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        ),
        v.metadata({ readOnly: true }),
      ),
      ownerType: v.pipe(
        v.picklist(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD']),
        v.description('Output only. Whether the device is owned by the company or an individual'),
        v.metadata({ readOnly: true }),
      ),
      releaseVersion: v.pipe(
        v.string(),
        v.description('Output only. OS release version. Example: 6.0.'),
        v.metadata({ readOnly: true }),
      ),
      securityPatchTime: v.pipe(
        v.string(),
        v.description('Output only. OS security patch update time on device.'),
        v.metadata({ readOnly: true }),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description('Serial Number of device. Example: HT82V1A01076.'),
      ),
      wifiMacAddresses: v.pipe(v.array(v.string()), v.description('WiFi MAC addresses of device.')),
    }),
  ),
  v.description(
    'A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  ),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const CancelWipeDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      device: v.pipe(
        DeviceSchema,
        v.description(
          'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
        ),
      ),
    }),
  ),
  v.description('Response message for cancelling an unfinished device wipe.'),
)

export type CancelWipeDeviceResponse = v.InferOutput<typeof CancelWipeDeviceResponseSchema>

export const CancelWipeDeviceUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
        ),
      ),
    }),
  ),
  v.description('Request message for cancelling an unfinished user account wipe.'),
)

export type CancelWipeDeviceUserRequest = v.InferOutput<typeof CancelWipeDeviceUserRequestSchema>

export const CancelWipeDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description('Response message for cancelling an unfinished user account wipe.'),
)

export type CancelWipeDeviceUserResponse = v.InferOutput<typeof CancelWipeDeviceUserResponseSchema>

export const CheckTransitiveMembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      hasMembership: v.pipe(
        v.boolean(),
        v.description(
          'Response does not include the possible roles of a member since the behavior of this rpc is not all-or-nothing unlike the other rpcs. So, it may not be possible to list all the roles definitively, due to possible lack of authorization in some of the paths.',
        ),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.CheckTransitiveMembership.'),
)

export type CheckTransitiveMembershipResponse = v.InferOutput<
  typeof CheckTransitiveMembershipResponseSchema
>

export const CustomAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(v.boolean(), v.description('Represents a boolean value.')),
      numberValue: v.pipe(v.number(), v.description('Represents a double value.')),
      stringValue: v.pipe(v.string(), v.description('Represents a string value.')),
    }),
  ),
  v.description('Additional custom attribute values may be one of these types'),
)

export type CustomAttributeValue = v.InferOutput<typeof CustomAttributeValueSchema>

export const ClientStateSchema = v.pipe(
  v.partial(
    v.object({
      assetTags: v.pipe(
        v.array(v.string()),
        v.description('The caller can specify asset tags for this resource'),
      ),
      complianceState: v.pipe(
        v.picklist(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT']),
        v.description('The compliance state of the resource as specified by the API client.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the client state data was created.'),
        v.metadata({ readOnly: true }),
      ),
      customId: v.pipe(
        v.string(),
        v.description(
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
        ),
      ),
      healthScore: v.pipe(
        v.picklist([
          'HEALTH_SCORE_UNSPECIFIED',
          'VERY_POOR',
          'POOR',
          'NEUTRAL',
          'GOOD',
          'VERY_GOOD',
        ]),
        v.description('The Health score of the resource'),
      ),
      keyValuePairs: v.pipe(
        v.record(v.string(), CustomAttributeValueSchema),
        v.description(
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
        ),
      ),
      lastUpdateTime: v.pipe(
        v.string(),
        v.description('Output only. The time the client state data was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      managed: v.pipe(
        v.picklist(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED']),
        v.description('The management state of the resource as specified by the API client.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device_id}/deviceUsers/{device_user_id}/clientState/{partner_id}`, where partner_id corresponds to the partner storing the data.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ownerType: v.pipe(
        v.picklist(['OWNER_TYPE_UNSPECIFIED', 'OWNER_TYPE_CUSTOMER', 'OWNER_TYPE_PARTNER']),
        v.description('Output only. The owner of the ClientState'),
        v.metadata({ readOnly: true }),
      ),
      scoreReason: v.pipe(v.string(), v.description('A descriptive cause of the health score.')),
    }),
  ),
  v.description(
    'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  ),
)

export type ClientState = v.InferOutput<typeof ClientStateSchema>

export const CreateDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
        ),
      ),
      device: v.pipe(
        DeviceSchema,
        v.description(
          'Required. The device to be created. The name field within this device is ignored in the create method. A new name is created by the method, and returned within the response. Only the fields `device_type`, `serial_number` and `asset_tag` (if present) are used to create the device. All other fields are ignored. The `device_type` and `serial_number` fields are required.',
        ),
      ),
    }),
  ),
  v.description('Request message for creating a Company Owned device.'),
)

export type CreateDeviceRequest = v.InferOutput<typeof CreateDeviceRequestSchema>

export const CreateInboundSamlSsoProfileOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'LRO response metadata for InboundSamlSsoProfilesService.CreateInboundSamlSsoProfile.',
  ),
)

export type CreateInboundSamlSsoProfileOperationMetadata = v.InferOutput<
  typeof CreateInboundSamlSsoProfileOperationMetadataSchema
>

export const CreateInboundSsoAssignmentOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'LRO response metadata for InboundSsoAssignmentsService.CreateInboundSsoAssignment.',
  ),
)

export type CreateInboundSsoAssignmentOperationMetadata = v.InferOutput<
  typeof CreateInboundSsoAssignmentOperationMetadataSchema
>

export const DeleteIdpCredentialOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('LRO response metadata for InboundSamlSsoProfilesService.DeleteIdpCredential.'),
)

export type DeleteIdpCredentialOperationMetadata = v.InferOutput<
  typeof DeleteIdpCredentialOperationMetadataSchema
>

export const DeleteInboundSamlSsoProfileOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'LRO response metadata for InboundSamlSsoProfilesService.DeleteInboundSamlSsoProfile.',
  ),
)

export type DeleteInboundSamlSsoProfileOperationMetadata = v.InferOutput<
  typeof DeleteInboundSamlSsoProfileOperationMetadataSchema
>

export const DeleteInboundSsoAssignmentOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'LRO response metadata for InboundSsoAssignmentsService.DeleteInboundSsoAssignment.',
  ),
)

export type DeleteInboundSsoAssignmentOperationMetadata = v.InferOutput<
  typeof DeleteInboundSsoAssignmentOperationMetadataSchema
>

export const DsaPublicKeyInfoSchema = v.pipe(
  v.partial(
    v.object({
      keySize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Key size in bits (size of parameter P).'),
      ),
    }),
  ),
  v.description('Information of a DSA public key.'),
)

export type DsaPublicKeyInfo = v.InferOutput<typeof DsaPublicKeyInfoSchema>

export const DynamicGroupQuerySchema = v.pipe(
  v.partial(
    v.object({
      query: v.pipe(
        v.string(),
        v.description(
          "Query that determines the memberships of the dynamic group. Examples: All users with at least one `organizations.department` of engineering. `user.organizations.exists(org, org.department=='engineering')` All users with at least one location that has `area` of `foo` and `building_id` of `bar`. `user.locations.exists(loc, loc.area=='foo' && loc.building_id=='bar')` All users with any variation of the name John Doe (case-insensitive queries add `equalsIgnoreCase()` to the value being queried). `user.name.value.equalsIgnoreCase('jOhn DoE')`",
        ),
      ),
      resourceType: v.picklist(['RESOURCE_TYPE_UNSPECIFIED', 'USER']),
    }),
  ),
  v.description('Defines a query on a resource.'),
)

export type DynamicGroupQuery = v.InferOutput<typeof DynamicGroupQuerySchema>

export const DynamicGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['STATUS_UNSPECIFIED', 'UP_TO_DATE', 'UPDATING_MEMBERSHIPS', 'INVALID_QUERY']),
        v.description('Status of the dynamic group.'),
      ),
      statusTime: v.pipe(
        v.string(),
        v.description(
          'The latest time at which the dynamic group is guaranteed to be in the given status. If status is `UP_TO_DATE`, the latest time at which the dynamic group was confirmed to be up-to-date. If status is `UPDATING_MEMBERSHIPS`, the time at which dynamic group was created.',
        ),
      ),
    }),
  ),
  v.description('The current status of a dynamic group along with timestamp.'),
)

export type DynamicGroupStatus = v.InferOutput<typeof DynamicGroupStatusSchema>

export const DynamicGroupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      queries: v.pipe(
        v.array(DynamicGroupQuerySchema),
        v.description(
          'Memberships will be the union of all queries. Only one entry with USER resource is currently supported. Customers can create up to 100 dynamic groups.',
        ),
      ),
      status: v.pipe(
        DynamicGroupStatusSchema,
        v.description('Output only. Status of the dynamic group.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Dynamic group metadata like queries and status.'),
)

export type DynamicGroupMetadata = v.InferOutput<typeof DynamicGroupMetadataSchema>

export const EntityKeySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          "The ID of the entity. For Google-managed entities, the `id` must be the email address of an existing group or user. For external-identity-mapped entities, the `id` must be a string conforming to the Identity Source's requirements. Must be unique within a `namespace`.",
        ),
      ),
      namespace: v.pipe(
        v.string(),
        v.description(
          'The namespace in which the entity exists. If not specified, the `EntityKey` represents a Google-managed entity such as a Google user or a Google Group. If specified, the `EntityKey` represents an external-identity-mapped group. The namespace must correspond to an identity source created in Admin Console and must be in the form of `identitysources/{identity_source_id}`.',
        ),
      ),
    }),
  ),
  v.description(
    'A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s.',
  ),
)

export type EntityKey = v.InferOutput<typeof EntityKeySchema>

export const ExpiryDetailSchema = v.pipe(
  v.partial(
    v.object({
      expireTime: v.pipe(
        v.string(),
        v.description('The time at which the `MembershipRole` will expire.'),
      ),
    }),
  ),
  v.description('The `MembershipRole` expiry details.'),
)

export type ExpiryDetail = v.InferOutput<typeof ExpiryDetailSchema>

export const MembershipRoleRestrictionEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'COMPLIANT',
          'FORWARD_COMPLIANT',
          'NON_COMPLIANT',
          'EVALUATING',
        ]),
        v.description('Output only. The current state of the restriction'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The evaluated state of this restriction.'),
)

export type MembershipRoleRestrictionEvaluation = v.InferOutput<
  typeof MembershipRoleRestrictionEvaluationSchema
>

export const RestrictionEvaluationsSchema = v.pipe(
  v.partial(
    v.object({
      memberRestrictionEvaluation: v.pipe(
        MembershipRoleRestrictionEvaluationSchema,
        v.description(
          'Evaluation of the member restriction applied to this membership. Empty if the user lacks permission to view the restriction evaluation.',
        ),
      ),
    }),
  ),
  v.description('Evaluations of restrictions applied to parent group on this membership.'),
)

export type RestrictionEvaluations = v.InferOutput<typeof RestrictionEvaluationsSchema>

export const MembershipRoleSchema = v.pipe(
  v.partial(
    v.object({
      expiryDetail: v.pipe(
        ExpiryDetailSchema,
        v.description(
          'The expiry details of the `MembershipRole`. Expiry details are only supported for `MEMBER` `MembershipRoles`. May be set if `name` is `MEMBER`. Must not be set if `name` is any other value.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the `MembershipRole`. Must be one of `OWNER`, `MANAGER`, `MEMBER`.',
        ),
      ),
      restrictionEvaluations: v.pipe(
        RestrictionEvaluationsSchema,
        v.description('Evaluations of restrictions applied to parent group on this membership.'),
      ),
    }),
  ),
  v.description(
    'A membership role within the Cloud Identity Groups API. A `MembershipRole` defines the privileges granted to a `Membership`.',
  ),
)

export type MembershipRole = v.InferOutput<typeof MembershipRoleSchema>

export const MembershipSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the `Membership` was created.'),
        v.metadata({ readOnly: true }),
      ),
      deliverySetting: v.pipe(
        v.picklist([
          'DELIVERY_SETTING_UNSPECIFIED',
          'ALL_MAIL',
          'DIGEST',
          'DAILY',
          'NONE',
          'DISABLED',
        ]),
        v.description('Output only. Delivery setting associated with the membership.'),
        v.metadata({ readOnly: true }),
      ),
      memberKey: v.pipe(
        EntityKeySchema,
        v.description(
          'Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      preferredMemberKey: v.pipe(
        EntityKeySchema,
        v.description(
          'Required. Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
        ),
      ),
      roles: v.pipe(
        v.array(MembershipRoleSchema),
        v.description(
          'The `MembershipRole`s that apply to the `Membership`. If unspecified, defaults to a single `MembershipRole` with `name` `MEMBER`. Must not contain duplicate `MembershipRole`s with the same `name`.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'USER',
          'SERVICE_ACCOUNT',
          'GROUP',
          'SHARED_DRIVE',
          'OTHER',
        ]),
        v.description('Output only. The type of the membership.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the `Membership` was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A membership within the Cloud Identity Groups API. A `Membership` defines a relationship between a `Group` and an entity belonging to that `Group`, referred to as a "member".',
  ),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const MembershipAdjacencyListSchema = v.pipe(
  v.partial(
    v.object({
      edges: v.pipe(
        v.array(MembershipSchema),
        v.description(
          'Each edge contains information about the member that belongs to this group. Note: Fields returned here will help identify the specific Membership resource (e.g name, preferred_member_key and role), but may not be a comprehensive list of all fields.',
        ),
      ),
      group: v.pipe(
        v.string(),
        v.description('Resource name of the group that the members belong to.'),
      ),
    }),
  ),
  v.description("Membership graph's path information as an adjacency list."),
)

export type MembershipAdjacencyList = v.InferOutput<typeof MembershipAdjacencyListSchema>

export const PosixGroupSchema = v.pipe(
  v.partial(
    v.object({
      gid: v.pipe(v.string(), v.description('GID of the POSIX group.')),
      name: v.pipe(v.string(), v.description('Name of the POSIX group.')),
      systemId: v.pipe(
        v.string(),
        v.description(
          'System identifier for which group name and gid apply to. If not specified it will default to empty value.',
        ),
      ),
    }),
  ),
  v.description('POSIX Group definition to represent a group in a POSIX compliant system.'),
)

export type PosixGroup = v.InferOutput<typeof PosixGroupSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      additionalGroupKeys: v.pipe(
        v.array(EntityKeySchema),
        v.description('Output only. Additional group keys associated with the Group.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the `Group` was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the `Group`.')),
      dynamicGroupMetadata: v.pipe(
        DynamicGroupMetadataSchema,
        v.description('Optional. Dynamic group metadata like queries and status.'),
      ),
      groupKey: v.pipe(EntityKeySchema, v.description('Required. The `EntityKey` of the `Group`.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Required. One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/{identity_source}` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/{customer_id}` for Google Groups. The `customer_id` must begin with "C" (for example, \'C046psxkn\'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)',
        ),
      ),
      posixGroups: v.pipe(
        v.array(PosixGroupSchema),
        v.description('Optional. The POSIX groups associated with the `Group`.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the `Group` was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A group within the Cloud Identity Groups API. A `Group` is a collection of entities, where each entity is either a user, another group, or a service account.',
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GetMembershipGraphResponseSchema = v.pipe(
  v.partial(
    v.object({
      adjacencyList: v.pipe(
        v.array(MembershipAdjacencyListSchema),
        v.description("The membership graph's path information represented as an adjacency list."),
      ),
      groups: v.pipe(
        v.array(GroupSchema),
        v.description(
          "The resources representing each group in the adjacency list. Each group in this list can be correlated to a 'group' of the MembershipAdjacencyList using the 'name' of the Group resource.",
        ),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.GetMembershipGraph.'),
)

export type GetMembershipGraphResponse = v.InferOutput<typeof GetMembershipGraphResponseSchema>

export const GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema = v.pipe(
  v.partial(
    v.object({
      enabledUnknownSources: v.pipe(
        v.boolean(),
        v.description('Whether applications from unknown sources can be installed on device.'),
      ),
      ownerProfileAccount: v.pipe(
        v.boolean(),
        v.description(
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
        ),
      ),
      ownershipPrivilege: v.pipe(
        v.picklist([
          'OWNERSHIP_PRIVILEGE_UNSPECIFIED',
          'DEVICE_ADMINISTRATOR',
          'PROFILE_OWNER',
          'DEVICE_OWNER',
        ]),
        v.description('Ownership privileges on device.'),
      ),
      supportsWorkProfile: v.pipe(
        v.boolean(),
        v.description(
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
        ),
      ),
    }),
  ),
  v.description('Resource representing the Android specific attributes of a Device.'),
)

export type GoogleAppsCloudidentityDevicesV1AndroidAttributes = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for ApproveDeviceUser LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceUserSchema = v.pipe(
  v.partial(
    v.object({
      compromisedState: v.pipe(
        v.picklist(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'NOT_COMPROMISED']),
        v.description('Compromised State of the DeviceUser object'),
      ),
      createTime: v.pipe(v.string(), v.description('When the user first signed in to the device')),
      firstSyncTime: v.pipe(
        v.string(),
        v.description('Output only. Most recent time when user registered with this service.'),
        v.metadata({ readOnly: true }),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description('Output only. Default locale used on device, in IETF BCP-47 format.'),
        v.metadata({ readOnly: true }),
      ),
      lastSyncTime: v.pipe(
        v.string(),
        v.description('Output only. Last time when user synced with policies.'),
        v.metadata({ readOnly: true }),
      ),
      managementState: v.pipe(
        v.picklist([
          'MANAGEMENT_STATE_UNSPECIFIED',
          'WIPING',
          'WIPED',
          'APPROVED',
          'BLOCKED',
          'PENDING_APPROVAL',
          'UNENROLLED',
        ]),
        v.description('Output only. Management state of the user on the device.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device}/deviceUsers/{device_user}`, where `device_user` uniquely identifies a user's use of a device.",
        ),
        v.metadata({ readOnly: true }),
      ),
      passwordState: v.pipe(
        v.picklist(['PASSWORD_STATE_UNSPECIFIED', 'PASSWORD_SET', 'PASSWORD_NOT_SET']),
        v.description('Password state of the DeviceUser object'),
      ),
      userAgent: v.pipe(
        v.string(),
        v.description('Output only. User agent on the device for this specific user'),
        v.metadata({ readOnly: true }),
      ),
      userEmail: v.pipe(
        v.string(),
        v.description('Email address of the user registered on the device.'),
      ),
    }),
  ),
  v.description(
    "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  ),
)

export type GoogleAppsCloudidentityDevicesV1DeviceUser = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1DeviceUserSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        GoogleAppsCloudidentityDevicesV1DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description('Response message for approving the device to access user data.'),
)

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponse = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for BlockDeviceUser LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        GoogleAppsCloudidentityDevicesV1DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description('Response message for blocking the device from accessing user data.'),
)

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponse = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for CancelWipeDevice LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceSchema = v.pipe(
  v.partial(
    v.object({
      androidSpecificAttributes: v.pipe(
        GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema,
        v.description('Output only. Attributes specific to Android devices.'),
        v.metadata({ readOnly: true }),
      ),
      assetTag: v.pipe(v.string(), v.description('Asset tag of the device.')),
      basebandVersion: v.pipe(
        v.string(),
        v.description('Output only. Baseband version of the device.'),
        v.metadata({ readOnly: true }),
      ),
      bootloaderVersion: v.pipe(
        v.string(),
        v.description('Output only. Device bootloader version. Example: 0.6.7.'),
        v.metadata({ readOnly: true }),
      ),
      brand: v.pipe(
        v.string(),
        v.description('Output only. Device brand. Example: Samsung.'),
        v.metadata({ readOnly: true }),
      ),
      buildNumber: v.pipe(
        v.string(),
        v.description('Output only. Build number of the device.'),
        v.metadata({ readOnly: true }),
      ),
      compromisedState: v.pipe(
        v.picklist(['COMPROMISED_STATE_UNSPECIFIED', 'COMPROMISED', 'UNCOMPROMISED']),
        v.description('Output only. Represents whether the Device is compromised.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deviceId: v.pipe(v.string(), v.description('Unique identifier for the device.')),
      deviceType: v.pipe(
        v.picklist([
          'DEVICE_TYPE_UNSPECIFIED',
          'ANDROID',
          'IOS',
          'GOOGLE_SYNC',
          'WINDOWS',
          'MAC_OS',
          'LINUX',
          'CHROME_OS',
        ]),
        v.description('Output only. Type of device.'),
        v.metadata({ readOnly: true }),
      ),
      enabledDeveloperOptions: v.pipe(
        v.boolean(),
        v.description('Output only. Whether developer options is enabled on device.'),
        v.metadata({ readOnly: true }),
      ),
      enabledUsbDebugging: v.pipe(
        v.boolean(),
        v.description('Output only. Whether USB debugging is enabled on device.'),
        v.metadata({ readOnly: true }),
      ),
      encryptionState: v.pipe(
        v.picklist([
          'ENCRYPTION_STATE_UNSPECIFIED',
          'UNSUPPORTED_BY_DEVICE',
          'ENCRYPTED',
          'NOT_ENCRYPTED',
        ]),
        v.description('Output only. Device encryption state.'),
        v.metadata({ readOnly: true }),
      ),
      imei: v.pipe(
        v.string(),
        v.description('Output only. IMEI number of device if GSM device; empty otherwise.'),
        v.metadata({ readOnly: true }),
      ),
      kernelVersion: v.pipe(
        v.string(),
        v.description('Output only. Kernel version of the device.'),
        v.metadata({ readOnly: true }),
      ),
      lastSyncTime: v.pipe(
        v.string(),
        v.description('Most recent time when device synced with this service.'),
      ),
      managementState: v.pipe(
        v.picklist([
          'MANAGEMENT_STATE_UNSPECIFIED',
          'APPROVED',
          'BLOCKED',
          'PENDING',
          'UNPROVISIONED',
          'WIPING',
          'WIPED',
        ]),
        v.description('Output only. Management state of the device'),
        v.metadata({ readOnly: true }),
      ),
      manufacturer: v.pipe(
        v.string(),
        v.description('Output only. Device manufacturer. Example: Motorola.'),
        v.metadata({ readOnly: true }),
      ),
      meid: v.pipe(
        v.string(),
        v.description('Output only. MEID number of device if CDMA device; empty otherwise.'),
        v.metadata({ readOnly: true }),
      ),
      model: v.pipe(
        v.string(),
        v.description('Output only. Model name of device. Example: Pixel 3.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device}`, where device is the unique id assigned to the Device.',
        ),
        v.metadata({ readOnly: true }),
      ),
      networkOperator: v.pipe(
        v.string(),
        v.description('Output only. Mobile or network operator of device, if available.'),
        v.metadata({ readOnly: true }),
      ),
      osVersion: v.pipe(
        v.string(),
        v.description('Output only. OS version of the device. Example: Android 8.1.0.'),
        v.metadata({ readOnly: true }),
      ),
      otherAccounts: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        ),
        v.metadata({ readOnly: true }),
      ),
      ownerType: v.pipe(
        v.picklist(['DEVICE_OWNERSHIP_UNSPECIFIED', 'COMPANY', 'BYOD']),
        v.description('Output only. Whether the device is owned by the company or an individual'),
        v.metadata({ readOnly: true }),
      ),
      releaseVersion: v.pipe(
        v.string(),
        v.description('Output only. OS release version. Example: 6.0.'),
        v.metadata({ readOnly: true }),
      ),
      securityPatchTime: v.pipe(
        v.string(),
        v.description('Output only. OS security patch update time on device.'),
        v.metadata({ readOnly: true }),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description('Serial Number of device. Example: HT82V1A01076.'),
      ),
      wifiMacAddresses: v.pipe(v.array(v.string()), v.description('WiFi MAC addresses of device.')),
    }),
  ),
  v.description(
    ' A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  ),
)

export type GoogleAppsCloudidentityDevicesV1Device = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1DeviceSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      device: v.pipe(
        GoogleAppsCloudidentityDevicesV1DeviceSchema,
        v.description(
          'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
        ),
      ),
    }),
  ),
  v.description('Response message for cancelling an unfinished device wipe.'),
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponse = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for CancelWipeDeviceUser LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        GoogleAppsCloudidentityDevicesV1DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description('Response message for cancelling an unfinished user account wipe.'),
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponse = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(v.boolean(), v.description('Represents a boolean value.')),
      numberValue: v.pipe(v.number(), v.description('Represents a double value.')),
      stringValue: v.pipe(v.string(), v.description('Represents a string value.')),
    }),
  ),
  v.description('Additional custom attribute values may be one of these types'),
)

export type GoogleAppsCloudidentityDevicesV1CustomAttributeValue = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema
>

export const GoogleAppsCloudidentityDevicesV1ClientStateSchema = v.pipe(
  v.partial(
    v.object({
      assetTags: v.pipe(
        v.array(v.string()),
        v.description('The caller can specify asset tags for this resource'),
      ),
      complianceState: v.pipe(
        v.picklist(['COMPLIANCE_STATE_UNSPECIFIED', 'COMPLIANT', 'NON_COMPLIANT']),
        v.description('The compliance state of the resource as specified by the API client.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the client state data was created.'),
        v.metadata({ readOnly: true }),
      ),
      customId: v.pipe(
        v.string(),
        v.description(
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
        ),
      ),
      healthScore: v.pipe(
        v.picklist([
          'HEALTH_SCORE_UNSPECIFIED',
          'VERY_POOR',
          'POOR',
          'NEUTRAL',
          'GOOD',
          'VERY_GOOD',
        ]),
        v.description(
          'The Health score of the resource. The Health score is the callers specification of the condition of the device from a usability point of view. For example, a third-party device management provider may specify a health score based on its compliance with organizational policies.',
        ),
      ),
      keyValuePairs: v.pipe(
        v.record(v.string(), GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema),
        v.description(
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
        ),
      ),
      lastUpdateTime: v.pipe(
        v.string(),
        v.description('Output only. The time the client state data was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      managed: v.pipe(
        v.picklist(['MANAGED_STATE_UNSPECIFIED', 'MANAGED', 'UNMANAGED']),
        v.description('The management state of the resource as specified by the API client.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device}/deviceUsers/{device_user}/clientState/{partner}`, where partner corresponds to the partner storing the data. For partners belonging to the \"BeyondCorp Alliance\", this is the partner ID specified to you by Google. For all other callers, this is a string of the form: `{customer}-suffix`, where `customer` is your customer ID. The *suffix* is any string the caller specifies. This string will be displayed verbatim in the administration console. This suffix is used in setting up Custom Access Levels in Context-Aware Access. Your organization's customer ID can be obtained from the URL: `GET https://www.googleapis.com/admin/directory/v1/customers/my_customer` The `id` field in the response contains the customer ID starting with the letter 'C'. The customer ID to be used in this API is the string after the letter 'C' (not including 'C')",
        ),
        v.metadata({ readOnly: true }),
      ),
      ownerType: v.pipe(
        v.picklist(['OWNER_TYPE_UNSPECIFIED', 'OWNER_TYPE_CUSTOMER', 'OWNER_TYPE_PARTNER']),
        v.description('Output only. The owner of the ClientState'),
        v.metadata({ readOnly: true }),
      ),
      scoreReason: v.pipe(v.string(), v.description('A descriptive cause of the health score.')),
    }),
  ),
  v.description(
    'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  ),
)

export type GoogleAppsCloudidentityDevicesV1ClientState = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1ClientStateSchema
>

export const GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for CreateDevice LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1CreateDeviceMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for DeleteDevice LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for DeleteDeviceUser LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for ListEndpointApps LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for SignoutDeviceUser LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for UpdateClientState LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for UpdateDevice LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for WipeDevice LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      device: v.pipe(
        GoogleAppsCloudidentityDevicesV1DeviceSchema,
        v.description(
          'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
        ),
      ),
    }),
  ),
  v.description('Response message for wiping all data on the device.'),
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceResponse = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for WipeDeviceUser LRO.'),
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadata = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        GoogleAppsCloudidentityDevicesV1DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description("Response message for wiping the user's account from the device."),
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponse = v.InferOutput<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema
>

export const TransitiveMembershipRoleSchema = v.pipe(
  v.partial(
    v.object({
      role: v.pipe(
        v.string(),
        v.description(
          'TransitiveMembershipRole in string format. Currently supported TransitiveMembershipRoles: `"MEMBER"`, `"OWNER"`, and `"MANAGER"`.',
        ),
      ),
    }),
  ),
  v.description('Message representing the role of a TransitiveMembership.'),
)

export type TransitiveMembershipRole = v.InferOutput<typeof TransitiveMembershipRoleSchema>

export const GroupRelationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('Display name for this group.')),
      group: v.pipe(v.string(), v.description('Resource name for this group.')),
      groupKey: v.pipe(
        EntityKeySchema,
        v.description(
          'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
        ),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels for Group resource.')),
      relationType: v.pipe(
        v.picklist(['RELATION_TYPE_UNSPECIFIED', 'DIRECT', 'INDIRECT', 'DIRECT_AND_INDIRECT']),
        v.description('The relation between the member and the transitive group.'),
      ),
      roles: v.pipe(
        v.array(TransitiveMembershipRoleSchema),
        v.description('Membership roles of the member for the group.'),
      ),
    }),
  ),
  v.description('Message representing a transitive group of a user or a group.'),
)

export type GroupRelation = v.InferOutput<typeof GroupRelationSchema>

export const RsaPublicKeyInfoSchema = v.pipe(
  v.partial(
    v.object({
      keySize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Key size in bits (size of the modulus).'),
      ),
    }),
  ),
  v.description('Information of a RSA public key.'),
)

export type RsaPublicKeyInfo = v.InferOutput<typeof RsaPublicKeyInfoSchema>

export const IdpCredentialSchema = v.pipe(
  v.partial(
    v.object({
      dsaKeyInfo: v.pipe(
        DsaPublicKeyInfoSchema,
        v.description('Output only. Information of a DSA public key.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rsaKeyInfo: v.pipe(
        RsaPublicKeyInfoSchema,
        v.description('Output only. Information of a RSA public key.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the `IdpCredential` was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Credential for verifying signatures produced by the Identity Provider.'),
)

export type IdpCredential = v.InferOutput<typeof IdpCredentialSchema>

export const SamlIdpConfigSchema = v.pipe(
  v.partial(
    v.object({
      changePasswordUri: v.pipe(
        v.string(),
        v.description(
          'The **Change Password URL** of the identity provider. Users will be sent to this URL when changing their passwords at `myaccount.google.com`. This takes precedence over the change password URL configured at customer-level. Must use `HTTPS`.',
        ),
      ),
      entityId: v.pipe(
        v.string(),
        v.description('Required. The SAML **Entity ID** of the identity provider.'),
      ),
      logoutRedirectUri: v.pipe(
        v.string(),
        v.description(
          'The **Logout Redirect URL** (sign-out page URL) of the identity provider. When a user clicks the sign-out link on a Google page, they will be redirected to this URL. This is a pure redirect with no attached SAML `LogoutRequest` i.e. SAML single logout is not supported. Must use `HTTPS`.',
        ),
      ),
      singleSignOnServiceUri: v.pipe(
        v.string(),
        v.description(
          'Required. The `SingleSignOnService` endpoint location (sign-in page URL) of the identity provider. This is the URL where the `AuthnRequest` will be sent. Must use `HTTPS`. Assumed to accept the `HTTP-Redirect` binding.',
        ),
      ),
    }),
  ),
  v.description('SAML IDP (identity provider) configuration.'),
)

export type SamlIdpConfig = v.InferOutput<typeof SamlIdpConfigSchema>

export const SamlSpConfigSchema = v.pipe(
  v.partial(
    v.object({
      assertionConsumerServiceUri: v.pipe(
        v.string(),
        v.description(
          'Output only. The SAML **Assertion Consumer Service (ACS) URL** to be used for the IDP-initiated login. Assumed to accept response messages via the `HTTP-POST` binding.',
        ),
        v.metadata({ readOnly: true }),
      ),
      entityId: v.pipe(
        v.string(),
        v.description('Output only. The SAML **Entity ID** for this service provider.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('SAML SP (service provider) configuration.'),
)

export type SamlSpConfig = v.InferOutput<typeof SamlSpConfigSchema>

export const InboundSamlSsoProfileSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description('Immutable. The customer. For example: `customers/C0123abc`.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Human-readable name of the SAML SSO profile.'),
      ),
      idpConfig: v.pipe(
        SamlIdpConfigSchema,
        v.description('SAML identity provider configuration.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the SAML SSO profile.',
        ),
        v.metadata({ readOnly: true }),
      ),
      spConfig: v.pipe(
        SamlSpConfigSchema,
        v.description(
          'SAML service provider configuration for this SAML SSO profile. These are the service provider details provided by Google that should be configured on the corresponding identity provider.',
        ),
      ),
    }),
  ),
  v.description(
    'A [SAML 2.0](https://www.oasis-open.org/standards#samlv2.0) federation between a Google enterprise customer and a SAML identity provider.',
  ),
)

export type InboundSamlSsoProfile = v.InferOutput<typeof InboundSamlSsoProfileSchema>

export const SamlSsoInfoSchema = v.pipe(
  v.partial(
    v.object({
      inboundSamlSsoProfile: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the `InboundSamlSsoProfile` to use. Must be of the form `inboundSamlSsoProfiles/{inbound_saml_sso_profile}`. ',
        ),
      ),
    }),
  ),
  v.description('Details that are applicable when `sso_mode` == `SAML_SSO`.'),
)

export type SamlSsoInfo = v.InferOutput<typeof SamlSsoInfoSchema>

export const SignInBehaviorSchema = v.pipe(
  v.partial(
    v.object({
      redirectCondition: v.pipe(
        v.picklist(['REDIRECT_CONDITION_UNSPECIFIED', 'NEVER']),
        v.description('When to redirect sign-ins to the IdP.'),
      ),
    }),
  ),
  v.description('Controls sign-in behavior.'),
)

export type SignInBehavior = v.InferOutput<typeof SignInBehaviorSchema>

export const InboundSsoAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description('Immutable. The customer. For example: `customers/C0123abc`.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Inbound SSO Assignment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rank: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
        ),
      ),
      samlSsoInfo: v.pipe(
        SamlSsoInfoSchema,
        v.description(
          'SAML SSO details. Must be set if and only if `sso_mode` is set to `SAML_SSO`.',
        ),
      ),
      signInBehavior: v.pipe(
        SignInBehaviorSchema,
        v.description(
          'Assertions about users assigned to an IdP will always be accepted from that IdP. This controls whether/when Google should redirect a user to the IdP. Unset (defaults) is the recommended configuration.',
        ),
      ),
      ssoMode: v.pipe(
        v.picklist(['SSO_MODE_UNSPECIFIED', 'SSO_OFF', 'SAML_SSO', 'DOMAIN_WIDE_SAML_IF_ENABLED']),
        v.description('Inbound SSO behavior.'),
      ),
      targetGroup: v.pipe(
        v.string(),
        v.description('Immutable. Must be of the form `groups/{group}`.'),
      ),
      targetOrgUnit: v.pipe(
        v.string(),
        v.description('Immutable. Must be of the form `orgUnits/{org_unit}`.'),
      ),
    }),
  ),
  v.description('Targets with "set" SSO assignments and their respective assignments.'),
)

export type InboundSsoAssignment = v.InferOutput<typeof InboundSsoAssignmentSchema>

export const IsInvitableUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      isInvitableUser: v.pipe(
        v.boolean(),
        v.description('Returns true if the email address is invitable.'),
      ),
    }),
  ),
  v.description('Response for IsInvitableUser RPC.'),
)

export type IsInvitableUserResponse = v.InferOutput<typeof IsInvitableUserResponseSchema>

export const ListClientStatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      clientStates: v.pipe(
        v.array(ClientStateSchema),
        v.description('Client states meeting the list restrictions.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. Empty if there are no more results.',
        ),
      ),
    }),
  ),
  v.description('Response message that is returned in LRO result of ListClientStates Operation.'),
)

export type ListClientStatesResponse = v.InferOutput<typeof ListClientStatesResponseSchema>

export const ListDeviceUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUsers: v.pipe(
        v.array(DeviceUserSchema),
        v.description('Devices meeting the list restrictions.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. Empty if there are no more results.',
        ),
      ),
    }),
  ),
  v.description('Response message that is returned from the ListDeviceUsers method.'),
)

export type ListDeviceUsersResponse = v.InferOutput<typeof ListDeviceUsersResponseSchema>

export const ListDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(DeviceSchema),
        v.description('Devices meeting the list restrictions.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. Empty if there are no more results.',
        ),
      ),
    }),
  ),
  v.description('Response message that is returned from the ListDevices method.'),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const ListGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.pipe(
        v.array(GroupSchema),
        v.description('The `Group` resources under the specified `parent`.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
        ),
      ),
    }),
  ),
  v.description('The response message for GroupsService.ListGroups.'),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const ListIdpCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      idpCredentials: v.pipe(
        v.array(IdpCredentialSchema),
        v.description('The IdpCredentials from the specified InboundSamlSsoProfile.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response of the InboundSamlSsoProfilesService.ListIdpCredentials method.'),
)

export type ListIdpCredentialsResponse = v.InferOutput<typeof ListIdpCredentialsResponseSchema>

export const ListInboundSamlSsoProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      inboundSamlSsoProfiles: v.pipe(
        v.array(InboundSamlSsoProfileSchema),
        v.description('List of InboundSamlSsoProfiles.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response of the InboundSamlSsoProfilesService.ListInboundSamlSsoProfiles method.'),
)

export type ListInboundSamlSsoProfilesResponse = v.InferOutput<
  typeof ListInboundSamlSsoProfilesResponseSchema
>

export const ListInboundSsoAssignmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      inboundSsoAssignments: v.pipe(
        v.array(InboundSsoAssignmentSchema),
        v.description('The assignments.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response of the InboundSsoAssignmentsService.ListInboundSsoAssignments method.'),
)

export type ListInboundSsoAssignmentsResponse = v.InferOutput<
  typeof ListInboundSsoAssignmentsResponseSchema
>

export const ListMembershipsResponseSchema = v.pipe(
  v.partial(
    v.object({
      memberships: v.pipe(
        v.array(MembershipSchema),
        v.description('The `Membership`s under the specified `parent`.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
        ),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.ListMemberships.'),
)

export type ListMembershipsResponse = v.InferOutput<typeof ListMembershipsResponseSchema>

export const OrgMembershipSchema = v.pipe(
  v.partial(
    v.object({
      member: v.pipe(
        v.string(),
        v.description(
          'Immutable. Org member id as full resource name. Format for shared drive resource: //drive.googleapis.com/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
        ),
      ),
      memberUri: v.pipe(
        v.string(),
        v.description(
          'Uri with which you can read the member. This follows https://aip.dev/122 Format for shared drive resource: https://drive.googleapis.com/drive/v3/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The [resource name](https://cloud.google.com/apis/design/resource_names) of the OrgMembership. Format: orgUnits/{$orgUnitId}/memberships/{$membership} The `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits). The `$membership` shall be of the form `{$entityType};{$memberId}`, where `$entityType` is the enum value of [OrgMembership.EntityType], and `memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource) for OrgMembership.EntityType.SHARED_DRIVE.',
        ),
      ),
      type: v.pipe(
        v.picklist(['ENTITY_TYPE_UNSPECIFIED', 'SHARED_DRIVE']),
        v.description('Immutable. Entity type for the org member.'),
      ),
    }),
  ),
  v.description(
    'A membership in an OrgUnit. An `OrgMembership` defines a relationship between an `OrgUnit` and an entity belonging to that `OrgUnit`, referred to as a "member".',
  ),
)

export type OrgMembership = v.InferOutput<typeof OrgMembershipSchema>

export const ListOrgMembershipsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
        ),
      ),
      orgMemberships: v.pipe(
        v.array(OrgMembershipSchema),
        v.description('The non-vacuous membership in an orgUnit.'),
      ),
    }),
  ),
  v.description('The response message for OrgMembershipsService.ListOrgMemberships.'),
)

export type ListOrgMembershipsResponse = v.InferOutput<typeof ListOrgMembershipsResponseSchema>

export const UserInvitationSchema = v.pipe(
  v.partial(
    v.object({
      mailsSentCount: v.pipe(
        v.string(),
        v.description('Number of invitation emails sent to the user.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Shall be of the form `customers/{customer}/userinvitations/{user_email_address}`.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NOT_YET_SENT', 'INVITED', 'ACCEPTED', 'DECLINED']),
        v.description('State of the `UserInvitation`.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Time when the `UserInvitation` was last updated.'),
      ),
    }),
  ),
  v.description(
    "The `UserInvitation` resource represents an email that can be sent to an unmanaged user account inviting them to join the customer's Google Workspace or Cloud Identity account. An unmanaged account shares an email address domain with the Google Workspace or Cloud Identity account but is not managed by it yet. If the user accepts the `UserInvitation`, the user account will become managed.",
  ),
)

export type UserInvitation = v.InferOutput<typeof UserInvitationSchema>

export const ListUserInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token for the next page. If not empty, indicates that there may be more `UserInvitation` resources that match the listing request; this value can be used in a subsequent ListUserInvitationsRequest to get continued results with the current list call.',
        ),
      ),
      userInvitations: v.pipe(
        v.array(UserInvitationSchema),
        v.description('The list of UserInvitation resources.'),
      ),
    }),
  ),
  v.description('Response message for UserInvitation listing request.'),
)

export type ListUserInvitationsResponse = v.InferOutput<typeof ListUserInvitationsResponseSchema>

export const LookupGroupNameResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Group`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The response message for GroupsService.LookupGroupName.'),
)

export type LookupGroupNameResponse = v.InferOutput<typeof LookupGroupNameResponseSchema>

export const LookupMembershipNameResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Membership`. Must be of the form `groups/{group_id}/memberships/{membership_id}`.',
        ),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.LookupMembershipName.'),
)

export type LookupMembershipNameResponse = v.InferOutput<typeof LookupMembershipNameResponseSchema>

export const LookupSelfDeviceUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          'The customer Id that may be passed back to other Devices API methods such as List, Get, etc.',
        ),
      ),
      names: v.pipe(
        v.array(v.string()),
        v.description(
          '[Resource names](https://cloud.google.com/apis/design/resource_names) of the DeviceUsers in the format: `devices/{device_id}/deviceUsers/{user_resource_id}`, where device_id is the unique ID assigned to a Device and user_resource_id is the unique user ID',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. Empty if there are no more results.',
        ),
      ),
    }),
  ),
  v.description(
    "Response containing resource names of the DeviceUsers associated with the caller's credentials.",
  ),
)

export type LookupSelfDeviceUsersResponse = v.InferOutput<
  typeof LookupSelfDeviceUsersResponseSchema
>

export const MemberRelationSchema = v.pipe(
  v.partial(
    v.object({
      member: v.pipe(v.string(), v.description('Resource name for this member.')),
      preferredMemberKey: v.pipe(
        v.array(EntityKeySchema),
        v.description(
          'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
        ),
      ),
      relationType: v.pipe(
        v.picklist(['RELATION_TYPE_UNSPECIFIED', 'DIRECT', 'INDIRECT', 'DIRECT_AND_INDIRECT']),
        v.description('The relation between the group and the transitive membership.'),
      ),
      roles: v.pipe(
        v.array(TransitiveMembershipRoleSchema),
        v.description('The membership role details (i.e name of role and expiry time).'),
      ),
    }),
  ),
  v.description('Message representing a transitive membership of a group.'),
)

export type MemberRelation = v.InferOutput<typeof MemberRelationSchema>

export const RestrictionEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'EVALUATING',
          'COMPLIANT',
          'FORWARD_COMPLIANT',
          'NON_COMPLIANT',
        ]),
        v.description('Output only. The current state of the restriction'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The evaluated state of this restriction.'),
)

export type RestrictionEvaluation = v.InferOutput<typeof RestrictionEvaluationSchema>

export const MemberRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      evaluation: v.pipe(
        RestrictionEvaluationSchema,
        v.description('The evaluated state of this restriction on a group.'),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'Member Restriction as defined by CEL expression. Supported restrictions are: `member.customer_id` and `member.type`. Valid values for `member.type` are `1`, `2` and `3`. They correspond to USER, SERVICE_ACCOUNT, and GROUP respectively. The value for `member.customer_id` only supports `groupCustomerId()` currently which means the customer id of the group will be used for restriction. Supported operators are `&&`, `||` and `==`, corresponding to AND, OR, and EQUAL. Examples: Allow only service accounts of given customer to be members. `member.type == 2 && member.customer_id == groupCustomerId()` Allow only users or groups to be members. `member.type == 1 || member.type == 3`',
        ),
      ),
    }),
  ),
  v.description('The definition of MemberRestriction'),
)

export type MemberRestriction = v.InferOutput<typeof MemberRestrictionSchema>

export const MembershipRelationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('An extended description to help users determine the purpose of a `Group`.'),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the `Group`.')),
      group: v.pipe(
        v.string(),
        v.description(
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
        ),
      ),
      groupKey: v.pipe(EntityKeySchema, v.description('The `EntityKey` of the `Group`.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value.',
        ),
      ),
      membership: v.pipe(
        v.string(),
        v.description(
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
        ),
      ),
      roles: v.pipe(
        v.array(MembershipRoleSchema),
        v.description('The `MembershipRole`s that apply to the `Membership`.'),
      ),
    }),
  ),
  v.description('Message containing membership relation.'),
)

export type MembershipRelation = v.InferOutput<typeof MembershipRelationSchema>

export const UpdateMembershipRolesParamsSchema = v.pipe(
  v.partial(
    v.object({
      fieldMask: v.pipe(
        v.string(),
        v.description(
          'The fully-qualified names of fields to update. May only contain the field `expiry_detail.expire_time`.',
        ),
      ),
      membershipRole: v.pipe(
        MembershipRoleSchema,
        v.description(
          'The `MembershipRole`s to be updated. Only `MEMBER` `MembershipRoles` can currently be updated. May only contain a `MembershipRole` with `name` `MEMBER`.',
        ),
      ),
    }),
  ),
  v.description('The details of an update to a `MembershipRole`.'),
)

export type UpdateMembershipRolesParams = v.InferOutput<typeof UpdateMembershipRolesParamsSchema>

export const ModifyMembershipRolesRequestSchema = v.pipe(
  v.partial(
    v.object({
      addRoles: v.pipe(
        v.array(MembershipRoleSchema),
        v.description(
          'The `MembershipRole`s to be added. Adding or removing roles in the same request as updating roles is not supported. Must not be set if `update_roles_params` is set.',
        ),
      ),
      removeRoles: v.pipe(
        v.array(v.string()),
        v.description(
          'The `name`s of the `MembershipRole`s to be removed. Adding or removing roles in the same request as updating roles is not supported. It is not possible to remove the `MEMBER` `MembershipRole`. If you wish to delete a `Membership`, call MembershipsService.DeleteMembership instead. Must not contain `MEMBER`. Must not be set if `update_roles_params` is set.',
        ),
      ),
      updateRolesParams: v.pipe(
        v.array(UpdateMembershipRolesParamsSchema),
        v.description(
          'The `MembershipRole`s to be updated. Updating roles in the same request as adding or removing roles is not supported. Must not be set if either `add_roles` or `remove_roles` is set.',
        ),
      ),
    }),
  ),
  v.description('The request message for MembershipsService.ModifyMembershipRoles.'),
)

export type ModifyMembershipRolesRequest = v.InferOutput<typeof ModifyMembershipRolesRequestSchema>

export const ModifyMembershipRolesResponseSchema = v.pipe(
  v.partial(
    v.object({
      membership: v.pipe(
        MembershipSchema,
        v.description('The `Membership` resource after modifying its `MembershipRole`s.'),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.ModifyMembershipRoles.'),
)

export type ModifyMembershipRolesResponse = v.InferOutput<
  typeof ModifyMembershipRolesResponseSchema
>

export const MoveOrgMembershipRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Customer on whose membership change is made. All authorization will happen on the role assignments of this customer. Format: customers/{$customerId} where `$customerId` is the `id` from the [Admin SDK `Customer` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers). You may also use `customers/my_customer` to specify your own organization.',
        ),
      ),
      destinationOrgUnit: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. OrgUnit where the membership will be moved to. Format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits).',
        ),
      ),
    }),
  ),
  v.description('The request message for OrgMembershipsService.MoveOrgMembership.'),
)

export type MoveOrgMembershipRequest = v.InferOutput<typeof MoveOrgMembershipRequestSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const SearchDirectGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      memberships: v.pipe(
        v.array(MembershipRelationSchema),
        v.description('List of direct groups satisfying the query.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
        ),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.SearchDirectGroups.'),
)

export type SearchDirectGroupsResponse = v.InferOutput<typeof SearchDirectGroupsResponseSchema>

export const SearchGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.pipe(
        v.array(GroupSchema),
        v.description('The `Group` resources that match the search query.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
        ),
      ),
    }),
  ),
  v.description('The response message for GroupsService.SearchGroups.'),
)

export type SearchGroupsResponse = v.InferOutput<typeof SearchGroupsResponseSchema>

export const SearchTransitiveGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      memberships: v.pipe(
        v.array(GroupRelationSchema),
        v.description('List of transitive groups satisfying the query.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
        ),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.SearchTransitiveGroups.'),
)

export type SearchTransitiveGroupsResponse = v.InferOutput<
  typeof SearchTransitiveGroupsResponseSchema
>

export const SearchTransitiveMembershipsResponseSchema = v.pipe(
  v.partial(
    v.object({
      memberships: v.pipe(
        v.array(MemberRelationSchema),
        v.description('List of transitive memberships satisfying the query.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results.',
        ),
      ),
    }),
  ),
  v.description('The response message for MembershipsService.SearchTransitiveMemberships.'),
)

export type SearchTransitiveMembershipsResponse = v.InferOutput<
  typeof SearchTransitiveMembershipsResponseSchema
>

export const SecuritySettingsSchema = v.pipe(
  v.partial(
    v.object({
      memberRestriction: v.pipe(
        MemberRestrictionSchema,
        v.description('The Member Restriction value'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the security settings. Shall be of the form `groups/{group_id}/securitySettings`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The definiion of security settings.'),
)

export type SecuritySettings = v.InferOutput<typeof SecuritySettingsSchema>

export const SendUserInvitationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to send email for inviting target user corresponding to the UserInvitation.',
  ),
)

export type SendUserInvitationRequest = v.InferOutput<typeof SendUserInvitationRequestSchema>

export const UpdateInboundSamlSsoProfileOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'LRO response metadata for InboundSamlSsoProfilesService.UpdateInboundSamlSsoProfile.',
  ),
)

export type UpdateInboundSamlSsoProfileOperationMetadata = v.InferOutput<
  typeof UpdateInboundSamlSsoProfileOperationMetadataSchema
>

export const UpdateInboundSsoAssignmentOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'LRO response metadata for InboundSsoAssignmentsService.UpdateInboundSsoAssignment.',
  ),
)

export type UpdateInboundSsoAssignmentOperationMetadata = v.InferOutput<
  typeof UpdateInboundSsoAssignmentOperationMetadataSchema
>

export const WipeDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
        ),
      ),
      removeResetLock: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Specifies if a user is able to factory reset a device after a Device Wipe. On iOS, this is called "Activation Lock", while on Android, this is known as "Factory Reset Protection". If true, this protection will be removed from the device, so that a user can successfully factory reset. If false, the setting is untouched on the device.',
        ),
      ),
    }),
  ),
  v.description('Request message for wiping all data on the device.'),
)

export type WipeDeviceRequest = v.InferOutput<typeof WipeDeviceRequestSchema>

export const WipeDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      device: v.pipe(
        DeviceSchema,
        v.description(
          'Resultant Device object for the action. Note that asset tags will not be returned in the device object.',
        ),
      ),
    }),
  ),
  v.description('Response message for wiping all data on the device.'),
)

export type WipeDeviceResponse = v.InferOutput<typeof WipeDeviceResponseSchema>

export const WipeDeviceUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
        ),
      ),
    }),
  ),
  v.description('Request message for starting an account wipe on device.'),
)

export type WipeDeviceUserRequest = v.InferOutput<typeof WipeDeviceUserRequestSchema>

export const WipeDeviceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceUser: v.pipe(
        DeviceUserSchema,
        v.description('Resultant DeviceUser object for the action.'),
      ),
    }),
  ),
  v.description("Response message for wiping the user's account from the device."),
)

export type WipeDeviceUserResponse = v.InferOutput<typeof WipeDeviceUserResponseSchema>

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
      customer: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'COMPANY_INVENTORY', 'USER_ASSIGNED_DEVICES']),
    }),
  ),
  response: ListDevicesResponseSchema,
})

export const postV1beta1DevicesHandler = defineHandler({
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
  json: CreateDeviceRequestSchema,
  response: OperationSchema,
})

export const getV1beta1GroupsHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ListGroupsResponseSchema,
})

export const postV1beta1GroupsHandler = defineHandler({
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
      initialGroupConfig: v.picklist([
        'INITIAL_GROUP_CONFIG_UNSPECIFIED',
        'WITH_INITIAL_OWNER',
        'EMPTY',
      ]),
    }),
  ),
  json: GroupSchema,
  response: OperationSchema,
})

export const getV1beta1GroupsLookupHandler = defineHandler({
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
      'groupKey.id': v.string(),
      'groupKey.namespace': v.string(),
    }),
  ),
  response: LookupGroupNameResponseSchema,
})

export const getV1beta1GroupsSearchHandler = defineHandler({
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
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
      view: v.picklist(['BASIC', 'FULL']),
    }),
  ),
  response: SearchGroupsResponseSchema,
})

export const getV1beta1InboundSamlSsoProfilesHandler = defineHandler({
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
  response: ListInboundSamlSsoProfilesResponseSchema,
})

export const postV1beta1InboundSamlSsoProfilesHandler = defineHandler({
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
  json: InboundSamlSsoProfileSchema,
  response: OperationSchema,
})

export const getV1beta1InboundSsoAssignmentsHandler = defineHandler({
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
  response: ListInboundSsoAssignmentsResponseSchema,
})

export const postV1beta1InboundSsoAssignmentsHandler = defineHandler({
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
  json: InboundSsoAssignmentSchema,
  response: OperationSchema,
})

export const getV1beta1NameHandler = defineHandler({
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
      readMask: v.string(),
    }),
  ),
  response: InboundSsoAssignmentSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
      customer: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
  json: InboundSsoAssignmentSchema,
  response: OperationSchema,
})

export const postV1beta1NameApproveHandler = defineHandler({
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
  json: ApproveDeviceUserRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameBlockHandler = defineHandler({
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
  json: BlockDeviceUserRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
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
  json: CancelUserInvitationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameCancelWipeHandler = defineHandler({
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
  json: CancelWipeDeviceUserRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameIsInvitableUserHandler = defineHandler({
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
  response: IsInvitableUserResponseSchema,
})

export const postV1beta1NameModifyMembershipRolesHandler = defineHandler({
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
  json: ModifyMembershipRolesRequestSchema,
  response: ModifyMembershipRolesResponseSchema,
})

export const postV1beta1NameMoveHandler = defineHandler({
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
  json: MoveOrgMembershipRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSendHandler = defineHandler({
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
  json: SendUserInvitationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameWipeHandler = defineHandler({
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
  json: WipeDeviceUserRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentDeviceUsersHandler = defineHandler({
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
      customer: v.string(),
      filter: v.string(),
      orderBy: v.string(),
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
  response: ListDeviceUsersResponseSchema,
})

export const getV1beta1ParentIdpCredentialsHandler = defineHandler({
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
  response: ListIdpCredentialsResponseSchema,
})

export const postV1beta1ParentIdpCredentialsAddHandler = defineHandler({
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
    }),
  ),
  json: AddIdpCredentialRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentMembershipsHandler = defineHandler({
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
      customer: v.string(),
      filter: v.string(),
      pageSize: v.union([v.literal('BASIC'), v.literal('FULL')]),
      pageToken: v.string(),
    }),
  ),
  response: ListOrgMembershipsResponseSchema,
})

export const postV1beta1ParentMembershipsHandler = defineHandler({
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
    }),
  ),
  json: MembershipSchema,
  response: OperationSchema,
})

export const getV1beta1ParentMembershipsCheckTransitiveMembershipHandler = defineHandler({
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
      query: v.string(),
    }),
  ),
  response: CheckTransitiveMembershipResponseSchema,
})

export const getV1beta1ParentMembershipsGetMembershipGraphHandler = defineHandler({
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
      query: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const getV1beta1ParentMembershipsLookupHandler = defineHandler({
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
      'memberKey.id': v.string(),
      'memberKey.namespace': v.string(),
    }),
  ),
  response: LookupMembershipNameResponseSchema,
})

export const getV1beta1ParentMembershipsSearchDirectGroupsHandler = defineHandler({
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
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchDirectGroupsResponseSchema,
})

export const getV1beta1ParentMembershipsSearchTransitiveGroupsHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchTransitiveGroupsResponseSchema,
})

export const getV1beta1ParentMembershipsSearchTransitiveMembershipsHandler = defineHandler({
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
  response: SearchTransitiveMembershipsResponseSchema,
})

export const getV1beta1ParentUserinvitationsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListUserInvitationsResponseSchema,
})

export const getV1beta1ParentLookupHandler = defineHandler({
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
      androidId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      rawResourceId: v.string(),
      userId: v.string(),
    }),
  ),
  response: LookupSelfDeviceUsersResponseSchema,
})
