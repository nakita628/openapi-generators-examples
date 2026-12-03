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

export const AddIdpCredentialOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'AddIdpCredentialOperationMetadata',
    description: 'LRO response metadata for InboundSamlSsoProfilesService.AddIdpCredential.',
  },
)

export type AddIdpCredentialOperationMetadata = Static<
  typeof AddIdpCredentialOperationMetadataSchema
>

export const AddIdpCredentialRequestSchema = Type.Object(
  {
    pemData: Type.Optional(
      Type.String({
        description:
          'PEM encoded x509 certificate containing the public key for verifying IdP signatures.',
      }),
    ),
  },
  {
    ref: 'AddIdpCredentialRequest',
    description:
      'The request for creating an IdpCredential with its associated payload. An InboundSamlSsoProfile can own up to 2 credentials.',
  },
)

export type AddIdpCredentialRequest = Static<typeof AddIdpCredentialRequestSchema>

export const AndroidAttributesSchema = Type.Object(
  {
    enabledUnknownSources: Type.Optional(
      Type.Boolean({
        description: 'Whether applications from unknown sources can be installed on device.',
      }),
    ),
    ownerProfileAccount: Type.Optional(
      Type.Boolean({
        description:
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
      }),
    ),
    ownershipPrivilege: Type.Optional(
      Type.Union(
        [
          Type.Literal('OWNERSHIP_PRIVILEGE_UNSPECIFIED'),
          Type.Literal('DEVICE_ADMINISTRATOR'),
          Type.Literal('PROFILE_OWNER'),
          Type.Literal('DEVICE_OWNER'),
        ],
        { description: 'Ownership privileges on device.' },
      ),
    ),
    supportsWorkProfile: Type.Optional(
      Type.Boolean({
        description:
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
      }),
    ),
  },
  {
    ref: 'AndroidAttributes',
    description: 'Resource representing the Android specific attributes of a Device.',
  },
)

export type AndroidAttributes = Static<typeof AndroidAttributesSchema>

export const ApproveDeviceUserRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  {
    ref: 'ApproveDeviceUserRequest',
    description: 'Request message for approving the device to access user data.',
  },
)

export type ApproveDeviceUserRequest = Static<typeof ApproveDeviceUserRequestSchema>

export const DeviceUserSchema = Type.Object(
  {
    compromisedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPROMISED_STATE_UNSPECIFIED'),
          Type.Literal('COMPROMISED'),
          Type.Literal('NOT_COMPROMISED'),
        ],
        { description: 'Compromised State of the DeviceUser object' },
      ),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'When the user first signed in to the device' }),
    ),
    firstSyncTime: Type.Optional(
      Type.String({
        description: 'Output only. Most recent time when user registered with this service.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
        readOnly: true,
      }),
    ),
    lastSyncTime: Type.Optional(
      Type.String({
        description: 'Output only. Last time when user synced with policies.',
        readOnly: true,
      }),
    ),
    managementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGEMENT_STATE_UNSPECIFIED'),
          Type.Literal('WIPING'),
          Type.Literal('WIPED'),
          Type.Literal('APPROVED'),
          Type.Literal('BLOCKED'),
          Type.Literal('PENDING_APPROVAL'),
          Type.Literal('UNENROLLED'),
        ],
        { description: 'Output only. Management state of the user on the device.', readOnly: true },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device_id}/deviceUsers/{device_user_id}`, where `device_user_id` uniquely identifies a user's use of a device.",
        readOnly: true,
      }),
    ),
    passwordState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PASSWORD_STATE_UNSPECIFIED'),
          Type.Literal('PASSWORD_SET'),
          Type.Literal('PASSWORD_NOT_SET'),
        ],
        { description: 'Password state of the DeviceUser object' },
      ),
    ),
    userAgent: Type.Optional(
      Type.String({
        description: 'Output only. User agent on the device for this specific user',
        readOnly: true,
      }),
    ),
    userEmail: Type.Optional(
      Type.String({ description: 'Email address of the user registered on the device.' }),
    ),
  },
  {
    ref: 'DeviceUser',
    description:
      "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  },
)

export type DeviceUser = Static<typeof DeviceUserSchema>

export const ApproveDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(DeviceUserSchema) },
  {
    ref: 'ApproveDeviceUserResponse',
    description: 'Response message for approving the device to access user data.',
  },
)

export type ApproveDeviceUserResponse = Static<typeof ApproveDeviceUserResponseSchema>

export const BlockDeviceUserRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  { ref: 'BlockDeviceUserRequest', description: 'Request message for blocking account on device.' },
)

export type BlockDeviceUserRequest = Static<typeof BlockDeviceUserRequestSchema>

export const BlockDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(DeviceUserSchema) },
  {
    ref: 'BlockDeviceUserResponse',
    description: 'Response message for blocking the device from accessing user data.',
  },
)

export type BlockDeviceUserResponse = Static<typeof BlockDeviceUserResponseSchema>

export const CancelUserInvitationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelUserInvitationRequest',
    description: 'Request to cancel sent invitation for target email in UserInvitation.',
  },
)

export type CancelUserInvitationRequest = Static<typeof CancelUserInvitationRequestSchema>

export const CancelWipeDeviceRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  {
    ref: 'CancelWipeDeviceRequest',
    description: 'Request message for cancelling an unfinished device wipe.',
  },
)

export type CancelWipeDeviceRequest = Static<typeof CancelWipeDeviceRequestSchema>

export const CertificateTemplateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The template id of the template. Example: "1.3.6.1.4.1.311.21.8.15608621.11768144.5720724.16068415.6889630.81.2472537.7784047".',
      }),
    ),
    majorVersion: Type.Optional(
      Type.Integer({ description: 'The Major version of the template. Example: 100.' }),
    ),
    minorVersion: Type.Optional(
      Type.Integer({ description: 'The minor version of the template. Example: 12.' }),
    ),
  },
  { ref: 'CertificateTemplate', description: 'CertificateTemplate (v3 Extension in X.509).' },
)

export type CertificateTemplate = Static<typeof CertificateTemplateSchema>

export const CertificateAttributesSchema = Type.Object(
  {
    certificateTemplate: Type.Optional(CertificateTemplateSchema),
    fingerprint: Type.Optional(
      Type.String({ description: 'The encoded certificate fingerprint.' }),
    ),
    issuer: Type.Optional(
      Type.String({ description: 'The name of the issuer of this certificate.' }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Serial number of the certificate, Example: "123456789".' }),
    ),
    subject: Type.Optional(Type.String({ description: 'The subject name of this certificate.' })),
    thumbprint: Type.Optional(Type.String({ description: 'The certificate thumbprint.' })),
    validationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('CERTIFICATE_VALIDATION_STATE_UNSPECIFIED'),
          Type.Literal('VALIDATION_SUCCESSFUL'),
          Type.Literal('VALIDATION_FAILED'),
        ],
        { description: 'Validation state of this certificate.' },
      ),
    ),
    validityExpirationTime: Type.Optional(
      Type.String({ description: 'Certificate not valid at or after this timestamp.' }),
    ),
    validityStartTime: Type.Optional(
      Type.String({ description: 'Certificate not valid before this timestamp.' }),
    ),
  },
  { ref: 'CertificateAttributes', description: 'Stores information about a certificate.' },
)

export type CertificateAttributes = Static<typeof CertificateAttributesSchema>

export const EndpointVerificationSpecificAttributesSchema = Type.Object(
  {
    certificateAttributes: Type.Optional(
      Type.Array(CertificateAttributesSchema, { description: 'Details of certificates.' }),
    ),
  },
  {
    ref: 'EndpointVerificationSpecificAttributes',
    description:
      'Resource representing the Endpoint Verification-specific attributes of a Device. https://cloud.google.com/endpoint-verification/docs/overview',
  },
)

export type EndpointVerificationSpecificAttributes = Static<
  typeof EndpointVerificationSpecificAttributesSchema
>

export const DeviceSchema = Type.Object(
  {
    androidSpecificAttributes: Type.Optional(AndroidAttributesSchema),
    assetTag: Type.Optional(Type.String({ description: 'Asset tag of the device.' })),
    basebandVersion: Type.Optional(
      Type.String({ description: 'Output only. Baseband version of the device.', readOnly: true }),
    ),
    bootloaderVersion: Type.Optional(
      Type.String({
        description: 'Output only. Device bootloader version. Example: 0.6.7.',
        readOnly: true,
      }),
    ),
    brand: Type.Optional(
      Type.String({ description: 'Output only. Device brand. Example: Samsung.', readOnly: true }),
    ),
    buildNumber: Type.Optional(
      Type.String({ description: 'Output only. Build number of the device.', readOnly: true }),
    ),
    clientTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CLIENT_TYPE_UNSPECIFIED'),
          Type.Literal('DRIVE_FS'),
          Type.Literal('FUNDAMENTAL'),
          Type.Literal('ENDPOINT_VERIFICATION'),
          Type.Literal('WINDOWS_ADVANCED'),
          Type.Literal('GOOGLE_CREDENTIALS_PROVIDER_FOR_WINDOWS'),
        ]),
        { description: 'List of the clients the device is reporting to.' },
      ),
    ),
    compromisedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPROMISED_STATE_UNSPECIFIED'),
          Type.Literal('COMPROMISED'),
          Type.Literal('UNCOMPROMISED'),
        ],
        {
          description: 'Output only. Represents whether the Device is compromised.',
          readOnly: true,
        },
      ),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        readOnly: true,
      }),
    ),
    deviceId: Type.Optional(Type.String({ description: 'Unique identifier for the device.' })),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_TYPE_UNSPECIFIED'),
          Type.Literal('ANDROID'),
          Type.Literal('IOS'),
          Type.Literal('GOOGLE_SYNC'),
          Type.Literal('WINDOWS'),
          Type.Literal('MAC_OS'),
          Type.Literal('LINUX'),
          Type.Literal('CHROME_OS'),
        ],
        { description: 'Output only. Type of device.', readOnly: true },
      ),
    ),
    enabledDeveloperOptions: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether developer options is enabled on device.',
        readOnly: true,
      }),
    ),
    enabledUsbDebugging: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether USB debugging is enabled on device.',
        readOnly: true,
      }),
    ),
    encryptionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_STATE_UNSPECIFIED'),
          Type.Literal('UNSUPPORTED_BY_DEVICE'),
          Type.Literal('ENCRYPTED'),
          Type.Literal('NOT_ENCRYPTED'),
        ],
        { description: 'Output only. Device encryption state.', readOnly: true },
      ),
    ),
    endpointVerificationSpecificAttributes: Type.Optional(
      EndpointVerificationSpecificAttributesSchema,
    ),
    hostname: Type.Optional(Type.String({ description: 'Host name of the device.' })),
    imei: Type.Optional(
      Type.String({
        description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
        readOnly: true,
      }),
    ),
    kernelVersion: Type.Optional(
      Type.String({ description: 'Output only. Kernel version of the device.', readOnly: true }),
    ),
    lastSyncTime: Type.Optional(
      Type.String({ description: 'Most recent time when device synced with this service.' }),
    ),
    managementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGEMENT_STATE_UNSPECIFIED'),
          Type.Literal('APPROVED'),
          Type.Literal('BLOCKED'),
          Type.Literal('PENDING'),
          Type.Literal('UNPROVISIONED'),
          Type.Literal('WIPING'),
          Type.Literal('WIPED'),
        ],
        { description: 'Output only. Management state of the device', readOnly: true },
      ),
    ),
    manufacturer: Type.Optional(
      Type.String({
        description: 'Output only. Device manufacturer. Example: Motorola.',
        readOnly: true,
      }),
    ),
    meid: Type.Optional(
      Type.String({
        description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
        readOnly: true,
      }),
    ),
    model: Type.Optional(
      Type.String({
        description: 'Output only. Model name of device. Example: Pixel 3.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device_id}`, where device_id is the unique id assigned to the Device.',
        readOnly: true,
      }),
    ),
    networkOperator: Type.Optional(
      Type.String({
        description: 'Output only. Mobile or network operator of device, if available.',
        readOnly: true,
      }),
    ),
    osVersion: Type.Optional(
      Type.String({
        description: 'Output only. OS version of the device. Example: Android 8.1.0.',
        readOnly: true,
      }),
    ),
    otherAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        readOnly: true,
      }),
    ),
    ownerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_OWNERSHIP_UNSPECIFIED'),
          Type.Literal('COMPANY'),
          Type.Literal('BYOD'),
        ],
        {
          description: 'Output only. Whether the device is owned by the company or an individual',
          readOnly: true,
        },
      ),
    ),
    releaseVersion: Type.Optional(
      Type.String({
        description: 'Output only. OS release version. Example: 6.0.',
        readOnly: true,
      }),
    ),
    securityPatchTime: Type.Optional(
      Type.String({
        description: 'Output only. OS security patch update time on device.',
        readOnly: true,
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Serial Number of device. Example: HT82V1A01076.' }),
    ),
    wifiMacAddresses: Type.Optional(
      Type.Array(Type.String(), { description: 'WiFi MAC addresses of device.' }),
    ),
  },
  {
    ref: 'Device',
    description:
      'A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  },
)

export type Device = Static<typeof DeviceSchema>

export const CancelWipeDeviceResponseSchema = Type.Object(
  { device: Type.Optional(DeviceSchema) },
  {
    ref: 'CancelWipeDeviceResponse',
    description: 'Response message for cancelling an unfinished device wipe.',
  },
)

export type CancelWipeDeviceResponse = Static<typeof CancelWipeDeviceResponseSchema>

export const CancelWipeDeviceUserRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  {
    ref: 'CancelWipeDeviceUserRequest',
    description: 'Request message for cancelling an unfinished user account wipe.',
  },
)

export type CancelWipeDeviceUserRequest = Static<typeof CancelWipeDeviceUserRequestSchema>

export const CancelWipeDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(DeviceUserSchema) },
  {
    ref: 'CancelWipeDeviceUserResponse',
    description: 'Response message for cancelling an unfinished user account wipe.',
  },
)

export type CancelWipeDeviceUserResponse = Static<typeof CancelWipeDeviceUserResponseSchema>

export const CheckTransitiveMembershipResponseSchema = Type.Object(
  {
    hasMembership: Type.Optional(
      Type.Boolean({
        description:
          'Response does not include the possible roles of a member since the behavior of this rpc is not all-or-nothing unlike the other rpcs. So, it may not be possible to list all the roles definitively, due to possible lack of authorization in some of the paths.',
      }),
    ),
  },
  {
    ref: 'CheckTransitiveMembershipResponse',
    description: 'The response message for MembershipsService.CheckTransitiveMembership.',
  },
)

export type CheckTransitiveMembershipResponse = Static<
  typeof CheckTransitiveMembershipResponseSchema
>

export const CustomAttributeValueSchema = Type.Object(
  {
    boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
    numberValue: Type.Optional(Type.Number({ description: 'Represents a double value.' })),
    stringValue: Type.Optional(Type.String({ description: 'Represents a string value.' })),
  },
  {
    ref: 'CustomAttributeValue',
    description: 'Additional custom attribute values may be one of these types',
  },
)

export type CustomAttributeValue = Static<typeof CustomAttributeValueSchema>

export const ClientStateSchema = Type.Object(
  {
    assetTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The caller can specify asset tags for this resource',
      }),
    ),
    complianceState: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLIANCE_STATE_UNSPECIFIED'),
          Type.Literal('COMPLIANT'),
          Type.Literal('NON_COMPLIANT'),
        ],
        { description: 'The compliance state of the resource as specified by the API client.' },
      ),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the client state data was created.',
        readOnly: true,
      }),
    ),
    customId: Type.Optional(
      Type.String({
        description:
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
      }),
    ),
    healthScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('HEALTH_SCORE_UNSPECIFIED'),
          Type.Literal('VERY_POOR'),
          Type.Literal('POOR'),
          Type.Literal('NEUTRAL'),
          Type.Literal('GOOD'),
          Type.Literal('VERY_GOOD'),
        ],
        { description: 'The Health score of the resource' },
      ),
    ),
    keyValuePairs: Type.Optional(
      Type.Record(Type.String(), CustomAttributeValueSchema, {
        description:
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the client state data was last updated.',
        readOnly: true,
      }),
    ),
    managed: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGED_STATE_UNSPECIFIED'),
          Type.Literal('MANAGED'),
          Type.Literal('UNMANAGED'),
        ],
        { description: 'The management state of the resource as specified by the API client.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device_id}/deviceUsers/{device_user_id}/clientState/{partner_id}`, where partner_id corresponds to the partner storing the data.',
        readOnly: true,
      }),
    ),
    ownerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OWNER_TYPE_UNSPECIFIED'),
          Type.Literal('OWNER_TYPE_CUSTOMER'),
          Type.Literal('OWNER_TYPE_PARTNER'),
        ],
        { description: 'Output only. The owner of the ClientState', readOnly: true },
      ),
    ),
    scoreReason: Type.Optional(
      Type.String({ description: 'A descriptive cause of the health score.' }),
    ),
  },
  {
    ref: 'ClientState',
    description:
      'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  },
)

export type ClientState = Static<typeof ClientStateSchema>

export const CreateDeviceRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
    device: Type.Optional(DeviceSchema),
  },
  {
    ref: 'CreateDeviceRequest',
    description: 'Request message for creating a Company Owned device.',
  },
)

export type CreateDeviceRequest = Static<typeof CreateDeviceRequestSchema>

export const CreateInboundSamlSsoProfileOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'CreateInboundSamlSsoProfileOperationMetadata',
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.CreateInboundSamlSsoProfile.',
  },
)

export type CreateInboundSamlSsoProfileOperationMetadata = Static<
  typeof CreateInboundSamlSsoProfileOperationMetadataSchema
>

export const CreateInboundSsoAssignmentOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'CreateInboundSsoAssignmentOperationMetadata',
    description:
      'LRO response metadata for InboundSsoAssignmentsService.CreateInboundSsoAssignment.',
  },
)

export type CreateInboundSsoAssignmentOperationMetadata = Static<
  typeof CreateInboundSsoAssignmentOperationMetadataSchema
>

export const DeleteIdpCredentialOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteIdpCredentialOperationMetadata',
    description: 'LRO response metadata for InboundSamlSsoProfilesService.DeleteIdpCredential.',
  },
)

export type DeleteIdpCredentialOperationMetadata = Static<
  typeof DeleteIdpCredentialOperationMetadataSchema
>

export const DeleteInboundSamlSsoProfileOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteInboundSamlSsoProfileOperationMetadata',
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.DeleteInboundSamlSsoProfile.',
  },
)

export type DeleteInboundSamlSsoProfileOperationMetadata = Static<
  typeof DeleteInboundSamlSsoProfileOperationMetadataSchema
>

export const DeleteInboundSsoAssignmentOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteInboundSsoAssignmentOperationMetadata',
    description:
      'LRO response metadata for InboundSsoAssignmentsService.DeleteInboundSsoAssignment.',
  },
)

export type DeleteInboundSsoAssignmentOperationMetadata = Static<
  typeof DeleteInboundSsoAssignmentOperationMetadataSchema
>

export const DsaPublicKeyInfoSchema = Type.Object(
  {
    keySize: Type.Optional(
      Type.Integer({ description: 'Key size in bits (size of parameter P).' }),
    ),
  },
  { ref: 'DsaPublicKeyInfo', description: 'Information of a DSA public key.' },
)

export type DsaPublicKeyInfo = Static<typeof DsaPublicKeyInfoSchema>

export const DynamicGroupQuerySchema = Type.Object(
  {
    query: Type.Optional(
      Type.String({
        description:
          "Query that determines the memberships of the dynamic group. Examples: All users with at least one `organizations.department` of engineering. `user.organizations.exists(org, org.department=='engineering')` All users with at least one location that has `area` of `foo` and `building_id` of `bar`. `user.locations.exists(loc, loc.area=='foo' && loc.building_id=='bar')` All users with any variation of the name John Doe (case-insensitive queries add `equalsIgnoreCase()` to the value being queried). `user.name.value.equalsIgnoreCase('jOhn DoE')`",
      }),
    ),
    resourceType: Type.Optional(
      Type.Union([Type.Literal('RESOURCE_TYPE_UNSPECIFIED'), Type.Literal('USER')]),
    ),
  },
  { ref: 'DynamicGroupQuery', description: 'Defines a query on a resource.' },
)

export type DynamicGroupQuery = Static<typeof DynamicGroupQuerySchema>

export const DynamicGroupStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('UP_TO_DATE'),
          Type.Literal('UPDATING_MEMBERSHIPS'),
          Type.Literal('INVALID_QUERY'),
        ],
        { description: 'Status of the dynamic group.' },
      ),
    ),
    statusTime: Type.Optional(
      Type.String({
        description:
          'The latest time at which the dynamic group is guaranteed to be in the given status. If status is `UP_TO_DATE`, the latest time at which the dynamic group was confirmed to be up-to-date. If status is `UPDATING_MEMBERSHIPS`, the time at which dynamic group was created.',
      }),
    ),
  },
  {
    ref: 'DynamicGroupStatus',
    description: 'The current status of a dynamic group along with timestamp.',
  },
)

export type DynamicGroupStatus = Static<typeof DynamicGroupStatusSchema>

export const DynamicGroupMetadataSchema = Type.Object(
  {
    queries: Type.Optional(
      Type.Array(DynamicGroupQuerySchema, {
        description:
          'Memberships will be the union of all queries. Only one entry with USER resource is currently supported. Customers can create up to 100 dynamic groups.',
      }),
    ),
    status: Type.Optional(DynamicGroupStatusSchema),
  },
  { ref: 'DynamicGroupMetadata', description: 'Dynamic group metadata like queries and status.' },
)

export type DynamicGroupMetadata = Static<typeof DynamicGroupMetadataSchema>

export const EntityKeySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "The ID of the entity. For Google-managed entities, the `id` must be the email address of an existing group or user. For external-identity-mapped entities, the `id` must be a string conforming to the Identity Source's requirements. Must be unique within a `namespace`.",
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'The namespace in which the entity exists. If not specified, the `EntityKey` represents a Google-managed entity such as a Google user or a Google Group. If specified, the `EntityKey` represents an external-identity-mapped group. The namespace must correspond to an identity source created in Admin Console and must be in the form of `identitysources/{identity_source_id}`.',
      }),
    ),
  },
  {
    ref: 'EntityKey',
    description:
      'A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s.',
  },
)

export type EntityKey = Static<typeof EntityKeySchema>

export const ExpiryDetailSchema = Type.Object(
  {
    expireTime: Type.Optional(
      Type.String({ description: 'The time at which the `MembershipRole` will expire.' }),
    ),
  },
  { ref: 'ExpiryDetail', description: 'The `MembershipRole` expiry details.' },
)

export type ExpiryDetail = Static<typeof ExpiryDetailSchema>

export const MembershipRoleRestrictionEvaluationSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('COMPLIANT'),
          Type.Literal('FORWARD_COMPLIANT'),
          Type.Literal('NON_COMPLIANT'),
          Type.Literal('EVALUATING'),
        ],
        { description: 'Output only. The current state of the restriction', readOnly: true },
      ),
    ),
  },
  {
    ref: 'MembershipRoleRestrictionEvaluation',
    description: 'The evaluated state of this restriction.',
  },
)

export type MembershipRoleRestrictionEvaluation = Static<
  typeof MembershipRoleRestrictionEvaluationSchema
>

export const RestrictionEvaluationsSchema = Type.Object(
  { memberRestrictionEvaluation: Type.Optional(MembershipRoleRestrictionEvaluationSchema) },
  {
    ref: 'RestrictionEvaluations',
    description: 'Evaluations of restrictions applied to parent group on this membership.',
  },
)

export type RestrictionEvaluations = Static<typeof RestrictionEvaluationsSchema>

export const MembershipRoleSchema = Type.Object(
  {
    expiryDetail: Type.Optional(ExpiryDetailSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the `MembershipRole`. Must be one of `OWNER`, `MANAGER`, `MEMBER`.',
      }),
    ),
    restrictionEvaluations: Type.Optional(RestrictionEvaluationsSchema),
  },
  {
    ref: 'MembershipRole',
    description:
      'A membership role within the Cloud Identity Groups API. A `MembershipRole` defines the privileges granted to a `Membership`.',
  },
)

export type MembershipRole = Static<typeof MembershipRoleSchema>

export const MembershipSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the `Membership` was created.',
        readOnly: true,
      }),
    ),
    deliverySetting: Type.Optional(
      Type.Union(
        [
          Type.Literal('DELIVERY_SETTING_UNSPECIFIED'),
          Type.Literal('ALL_MAIL'),
          Type.Literal('DIGEST'),
          Type.Literal('DAILY'),
          Type.Literal('NONE'),
          Type.Literal('DISABLED'),
        ],
        {
          description: 'Output only. Delivery setting associated with the membership.',
          readOnly: true,
        },
      ),
    ),
    memberKey: Type.Optional(EntityKeySchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
        readOnly: true,
      }),
    ),
    preferredMemberKey: Type.Optional(EntityKeySchema),
    roles: Type.Optional(
      Type.Array(MembershipRoleSchema, {
        description:
          'The `MembershipRole`s that apply to the `Membership`. If unspecified, defaults to a single `MembershipRole` with `name` `MEMBER`. Must not contain duplicate `MembershipRole`s with the same `name`.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('USER'),
          Type.Literal('SERVICE_ACCOUNT'),
          Type.Literal('GROUP'),
          Type.Literal('SHARED_DRIVE'),
          Type.Literal('OTHER'),
        ],
        { description: 'Output only. The type of the membership.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the `Membership` was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Membership',
    description:
      'A membership within the Cloud Identity Groups API. A `Membership` defines a relationship between a `Group` and an entity belonging to that `Group`, referred to as a "member".',
  },
)

export type Membership = Static<typeof MembershipSchema>

export const MembershipAdjacencyListSchema = Type.Object(
  {
    edges: Type.Optional(
      Type.Array(MembershipSchema, {
        description:
          'Each edge contains information about the member that belongs to this group. Note: Fields returned here will help identify the specific Membership resource (e.g name, preferred_member_key and role), but may not be a comprehensive list of all fields.',
      }),
    ),
    group: Type.Optional(
      Type.String({ description: 'Resource name of the group that the members belong to.' }),
    ),
  },
  {
    ref: 'MembershipAdjacencyList',
    description: "Membership graph's path information as an adjacency list.",
  },
)

export type MembershipAdjacencyList = Static<typeof MembershipAdjacencyListSchema>

export const PosixGroupSchema = Type.Object(
  {
    gid: Type.Optional(Type.String({ description: 'GID of the POSIX group.' })),
    name: Type.Optional(Type.String({ description: 'Name of the POSIX group.' })),
    systemId: Type.Optional(
      Type.String({
        description:
          'System identifier for which group name and gid apply to. If not specified it will default to empty value.',
      }),
    ),
  },
  {
    ref: 'PosixGroup',
    description: 'POSIX Group definition to represent a group in a POSIX compliant system.',
  },
)

export type PosixGroup = Static<typeof PosixGroupSchema>

export const GroupSchema = Type.Object(
  {
    additionalGroupKeys: Type.Optional(
      Type.Array(EntityKeySchema, {
        description: 'Output only. Additional group keys associated with the Group.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the `Group` was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the `Group`.' })),
    dynamicGroupMetadata: Type.Optional(DynamicGroupMetadataSchema),
    groupKey: Type.Optional(EntityKeySchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Required. One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/{identity_source}` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/{customer_id}` for Google Groups. The `customer_id` must begin with "C" (for example, \'C046psxkn\'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)',
      }),
    ),
    posixGroups: Type.Optional(
      Type.Array(PosixGroupSchema, {
        description: 'Optional. The POSIX groups associated with the `Group`.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the `Group` was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Group',
    description:
      'A group within the Cloud Identity Groups API. A `Group` is a collection of entities, where each entity is either a user, another group, or a service account.',
  },
)

export type Group = Static<typeof GroupSchema>

export const GetMembershipGraphResponseSchema = Type.Object(
  {
    adjacencyList: Type.Optional(
      Type.Array(MembershipAdjacencyListSchema, {
        description: "The membership graph's path information represented as an adjacency list.",
      }),
    ),
    groups: Type.Optional(
      Type.Array(GroupSchema, {
        description:
          "The resources representing each group in the adjacency list. Each group in this list can be correlated to a 'group' of the MembershipAdjacencyList using the 'name' of the Group resource.",
      }),
    ),
  },
  {
    ref: 'GetMembershipGraphResponse',
    description: 'The response message for MembershipsService.GetMembershipGraph.',
  },
)

export type GetMembershipGraphResponse = Static<typeof GetMembershipGraphResponseSchema>

export const GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema = Type.Object(
  {
    enabledUnknownSources: Type.Optional(
      Type.Boolean({
        description: 'Whether applications from unknown sources can be installed on device.',
      }),
    ),
    ownerProfileAccount: Type.Optional(
      Type.Boolean({
        description:
          'Whether this account is on an owner/primary profile. For phones, only true for owner profiles. Android 4+ devices can have secondary or restricted user profiles.',
      }),
    ),
    ownershipPrivilege: Type.Optional(
      Type.Union(
        [
          Type.Literal('OWNERSHIP_PRIVILEGE_UNSPECIFIED'),
          Type.Literal('DEVICE_ADMINISTRATOR'),
          Type.Literal('PROFILE_OWNER'),
          Type.Literal('DEVICE_OWNER'),
        ],
        { description: 'Ownership privileges on device.' },
      ),
    ),
    supportsWorkProfile: Type.Optional(
      Type.Boolean({
        description:
          'Whether device supports Android work profiles. If false, this service will not block access to corp data even if an administrator turns on the "Enforce Work Profile" policy.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1AndroidAttributes',
    description: 'Resource representing the Android specific attributes of a Device.',
  },
)

export type GoogleAppsCloudidentityDevicesV1AndroidAttributes = Static<
  typeof GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadata',
    description: 'Metadata for ApproveDeviceUser LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceUserSchema = Type.Object(
  {
    compromisedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPROMISED_STATE_UNSPECIFIED'),
          Type.Literal('COMPROMISED'),
          Type.Literal('NOT_COMPROMISED'),
        ],
        { description: 'Compromised State of the DeviceUser object' },
      ),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'When the user first signed in to the device' }),
    ),
    firstSyncTime: Type.Optional(
      Type.String({
        description: 'Output only. Most recent time when user registered with this service.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description: 'Output only. Default locale used on device, in IETF BCP-47 format.',
        readOnly: true,
      }),
    ),
    lastSyncTime: Type.Optional(
      Type.String({
        description: 'Output only. Last time when user synced with policies.',
        readOnly: true,
      }),
    ),
    managementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGEMENT_STATE_UNSPECIFIED'),
          Type.Literal('WIPING'),
          Type.Literal('WIPED'),
          Type.Literal('APPROVED'),
          Type.Literal('BLOCKED'),
          Type.Literal('PENDING_APPROVAL'),
          Type.Literal('UNENROLLED'),
        ],
        { description: 'Output only. Management state of the user on the device.', readOnly: true },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the DeviceUser in format: `devices/{device}/deviceUsers/{device_user}`, where `device_user` uniquely identifies a user's use of a device.",
        readOnly: true,
      }),
    ),
    passwordState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PASSWORD_STATE_UNSPECIFIED'),
          Type.Literal('PASSWORD_SET'),
          Type.Literal('PASSWORD_NOT_SET'),
        ],
        { description: 'Password state of the DeviceUser object' },
      ),
    ),
    userAgent: Type.Optional(
      Type.String({
        description: 'Output only. User agent on the device for this specific user',
        readOnly: true,
      }),
    ),
    userEmail: Type.Optional(
      Type.String({ description: 'Email address of the user registered on the device.' }),
    ),
  },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1DeviceUser',
    description:
      "Represents a user's use of a Device in the Cloud Identity Devices API. A DeviceUser is a resource representing a user's use of a Device",
  },
)

export type GoogleAppsCloudidentityDevicesV1DeviceUser = Static<
  typeof GoogleAppsCloudidentityDevicesV1DeviceUserSchema
>

export const GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponse',
    description: 'Response message for approving the device to access user data.',
  },
)

export type GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponse = Static<
  typeof GoogleAppsCloudidentityDevicesV1ApproveDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadata',
    description: 'Metadata for BlockDeviceUser LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponse',
    description: 'Response message for blocking the device from accessing user data.',
  },
)

export type GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponse = Static<
  typeof GoogleAppsCloudidentityDevicesV1BlockDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadata',
    description: 'Metadata for CancelWipeDevice LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeviceSchema = Type.Object(
  {
    androidSpecificAttributes: Type.Optional(
      GoogleAppsCloudidentityDevicesV1AndroidAttributesSchema,
    ),
    assetTag: Type.Optional(Type.String({ description: 'Asset tag of the device.' })),
    basebandVersion: Type.Optional(
      Type.String({ description: 'Output only. Baseband version of the device.', readOnly: true }),
    ),
    bootloaderVersion: Type.Optional(
      Type.String({
        description: 'Output only. Device bootloader version. Example: 0.6.7.',
        readOnly: true,
      }),
    ),
    brand: Type.Optional(
      Type.String({ description: 'Output only. Device brand. Example: Samsung.', readOnly: true }),
    ),
    buildNumber: Type.Optional(
      Type.String({ description: 'Output only. Build number of the device.', readOnly: true }),
    ),
    compromisedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPROMISED_STATE_UNSPECIFIED'),
          Type.Literal('COMPROMISED'),
          Type.Literal('UNCOMPROMISED'),
        ],
        {
          description: 'Output only. Represents whether the Device is compromised.',
          readOnly: true,
        },
      ),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. When the Company-Owned device was imported. This field is empty for BYOD devices.',
        readOnly: true,
      }),
    ),
    deviceId: Type.Optional(Type.String({ description: 'Unique identifier for the device.' })),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_TYPE_UNSPECIFIED'),
          Type.Literal('ANDROID'),
          Type.Literal('IOS'),
          Type.Literal('GOOGLE_SYNC'),
          Type.Literal('WINDOWS'),
          Type.Literal('MAC_OS'),
          Type.Literal('LINUX'),
          Type.Literal('CHROME_OS'),
        ],
        { description: 'Output only. Type of device.', readOnly: true },
      ),
    ),
    enabledDeveloperOptions: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether developer options is enabled on device.',
        readOnly: true,
      }),
    ),
    enabledUsbDebugging: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether USB debugging is enabled on device.',
        readOnly: true,
      }),
    ),
    encryptionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_STATE_UNSPECIFIED'),
          Type.Literal('UNSUPPORTED_BY_DEVICE'),
          Type.Literal('ENCRYPTED'),
          Type.Literal('NOT_ENCRYPTED'),
        ],
        { description: 'Output only. Device encryption state.', readOnly: true },
      ),
    ),
    imei: Type.Optional(
      Type.String({
        description: 'Output only. IMEI number of device if GSM device; empty otherwise.',
        readOnly: true,
      }),
    ),
    kernelVersion: Type.Optional(
      Type.String({ description: 'Output only. Kernel version of the device.', readOnly: true }),
    ),
    lastSyncTime: Type.Optional(
      Type.String({ description: 'Most recent time when device synced with this service.' }),
    ),
    managementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGEMENT_STATE_UNSPECIFIED'),
          Type.Literal('APPROVED'),
          Type.Literal('BLOCKED'),
          Type.Literal('PENDING'),
          Type.Literal('UNPROVISIONED'),
          Type.Literal('WIPING'),
          Type.Literal('WIPED'),
        ],
        { description: 'Output only. Management state of the device', readOnly: true },
      ),
    ),
    manufacturer: Type.Optional(
      Type.String({
        description: 'Output only. Device manufacturer. Example: Motorola.',
        readOnly: true,
      }),
    ),
    meid: Type.Optional(
      Type.String({
        description: 'Output only. MEID number of device if CDMA device; empty otherwise.',
        readOnly: true,
      }),
    ),
    model: Type.Optional(
      Type.String({
        description: 'Output only. Model name of device. Example: Pixel 3.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Device in format: `devices/{device}`, where device is the unique id assigned to the Device.',
        readOnly: true,
      }),
    ),
    networkOperator: Type.Optional(
      Type.String({
        description: 'Output only. Mobile or network operator of device, if available.',
        readOnly: true,
      }),
    ),
    osVersion: Type.Optional(
      Type.String({
        description: 'Output only. OS version of the device. Example: Android 8.1.0.',
        readOnly: true,
      }),
    ),
    otherAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Domain name for Google accounts on device. Type for other accounts on device. On Android, will only be populated if |ownership_privilege| is |PROFILE_OWNER| or |DEVICE_OWNER|. Does not include the account signed in to the device policy app if that account\'s domain has only one account. Examples: "com.example", "xyz.com".',
        readOnly: true,
      }),
    ),
    ownerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_OWNERSHIP_UNSPECIFIED'),
          Type.Literal('COMPANY'),
          Type.Literal('BYOD'),
        ],
        {
          description: 'Output only. Whether the device is owned by the company or an individual',
          readOnly: true,
        },
      ),
    ),
    releaseVersion: Type.Optional(
      Type.String({
        description: 'Output only. OS release version. Example: 6.0.',
        readOnly: true,
      }),
    ),
    securityPatchTime: Type.Optional(
      Type.String({
        description: 'Output only. OS security patch update time on device.',
        readOnly: true,
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Serial Number of device. Example: HT82V1A01076.' }),
    ),
    wifiMacAddresses: Type.Optional(
      Type.Array(Type.String(), { description: 'WiFi MAC addresses of device.' }),
    ),
  },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1Device',
    description:
      ' A Device within the Cloud Identity Devices API. Represents a Device known to Google Cloud, independent of the device ownership, type, and whether it is assigned or in use by a user.',
  },
)

export type GoogleAppsCloudidentityDevicesV1Device = Static<
  typeof GoogleAppsCloudidentityDevicesV1DeviceSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema = Type.Object(
  { device: Type.Optional(GoogleAppsCloudidentityDevicesV1DeviceSchema) },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponse',
    description: 'Response message for cancelling an unfinished device wipe.',
  },
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponse = Static<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadata',
    description: 'Metadata for CancelWipeDeviceUser LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponse',
    description: 'Response message for cancelling an unfinished user account wipe.',
  },
)

export type GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponse = Static<
  typeof GoogleAppsCloudidentityDevicesV1CancelWipeDeviceUserResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema = Type.Object(
  {
    boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
    numberValue: Type.Optional(Type.Number({ description: 'Represents a double value.' })),
    stringValue: Type.Optional(Type.String({ description: 'Represents a string value.' })),
  },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1CustomAttributeValue',
    description: 'Additional custom attribute values may be one of these types',
  },
)

export type GoogleAppsCloudidentityDevicesV1CustomAttributeValue = Static<
  typeof GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema
>

export const GoogleAppsCloudidentityDevicesV1ClientStateSchema = Type.Object(
  {
    assetTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The caller can specify asset tags for this resource',
      }),
    ),
    complianceState: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLIANCE_STATE_UNSPECIFIED'),
          Type.Literal('COMPLIANT'),
          Type.Literal('NON_COMPLIANT'),
        ],
        { description: 'The compliance state of the resource as specified by the API client.' },
      ),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the client state data was created.',
        readOnly: true,
      }),
    ),
    customId: Type.Optional(
      Type.String({
        description:
          'This field may be used to store a unique identifier for the API resource within which these CustomAttributes are a field.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'The token that needs to be passed back for concurrency control in updates. Token needs to be passed back in UpdateRequest',
      }),
    ),
    healthScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('HEALTH_SCORE_UNSPECIFIED'),
          Type.Literal('VERY_POOR'),
          Type.Literal('POOR'),
          Type.Literal('NEUTRAL'),
          Type.Literal('GOOD'),
          Type.Literal('VERY_GOOD'),
        ],
        {
          description:
            'The Health score of the resource. The Health score is the callers specification of the condition of the device from a usability point of view. For example, a third-party device management provider may specify a health score based on its compliance with organizational policies.',
        },
      ),
    ),
    keyValuePairs: Type.Optional(
      Type.Record(Type.String(), GoogleAppsCloudidentityDevicesV1CustomAttributeValueSchema, {
        description:
          'The map of key-value attributes stored by callers specific to a device. The total serialized length of this map may not exceed 10KB. No limit is placed on the number of attributes in a map.',
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the client state data was last updated.',
        readOnly: true,
      }),
    ),
    managed: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGED_STATE_UNSPECIFIED'),
          Type.Literal('MANAGED'),
          Type.Literal('UNMANAGED'),
        ],
        { description: 'The management state of the resource as specified by the API client.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the ClientState in format: `devices/{device}/deviceUsers/{device_user}/clientState/{partner}`, where partner corresponds to the partner storing the data. For partners belonging to the \"BeyondCorp Alliance\", this is the partner ID specified to you by Google. For all other callers, this is a string of the form: `{customer}-suffix`, where `customer` is your customer ID. The *suffix* is any string the caller specifies. This string will be displayed verbatim in the administration console. This suffix is used in setting up Custom Access Levels in Context-Aware Access. Your organization's customer ID can be obtained from the URL: `GET https://www.googleapis.com/admin/directory/v1/customers/my_customer` The `id` field in the response contains the customer ID starting with the letter 'C'. The customer ID to be used in this API is the string after the letter 'C' (not including 'C')",
        readOnly: true,
      }),
    ),
    ownerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OWNER_TYPE_UNSPECIFIED'),
          Type.Literal('OWNER_TYPE_CUSTOMER'),
          Type.Literal('OWNER_TYPE_PARTNER'),
        ],
        { description: 'Output only. The owner of the ClientState', readOnly: true },
      ),
    ),
    scoreReason: Type.Optional(
      Type.String({ description: 'A descriptive cause of the health score.' }),
    ),
  },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1ClientState',
    description:
      'Represents the state associated with an API client calling the Devices API. Resource representing ClientState and supports updates from API users',
  },
)

export type GoogleAppsCloudidentityDevicesV1ClientState = Static<
  typeof GoogleAppsCloudidentityDevicesV1ClientStateSchema
>

export const GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1CreateDeviceMetadata',
    description: 'Metadata for CreateDevice LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1CreateDeviceMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1CreateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadata',
    description: 'Metadata for DeleteDevice LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadata',
    description: 'Metadata for DeleteDeviceUser LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1DeleteDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadata',
    description: 'Metadata for ListEndpointApps LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1ListEndpointAppsMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadata',
    description: 'Metadata for SignoutDeviceUser LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1SignoutDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadata',
    description: 'Metadata for UpdateClientState LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1UpdateClientStateMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadata',
    description: 'Metadata for UpdateDevice LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1UpdateDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceMetadata',
    description: 'Metadata for WipeDevice LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema = Type.Object(
  { device: Type.Optional(GoogleAppsCloudidentityDevicesV1DeviceSchema) },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceResponse',
    description: 'Response message for wiping all data on the device.',
  },
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceResponse = Static<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceResponseSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadata',
    description: 'Metadata for WipeDeviceUser LRO.',
  },
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadata = Static<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserMetadataSchema
>

export const GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(GoogleAppsCloudidentityDevicesV1DeviceUserSchema) },
  {
    ref: 'GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponse',
    description: "Response message for wiping the user's account from the device.",
  },
)

export type GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponse = Static<
  typeof GoogleAppsCloudidentityDevicesV1WipeDeviceUserResponseSchema
>

export const TransitiveMembershipRoleSchema = Type.Object(
  {
    role: Type.Optional(
      Type.String({
        description:
          'TransitiveMembershipRole in string format. Currently supported TransitiveMembershipRoles: `"MEMBER"`, `"OWNER"`, and `"MANAGER"`.',
      }),
    ),
  },
  {
    ref: 'TransitiveMembershipRole',
    description: 'Message representing the role of a TransitiveMembership.',
  },
)

export type TransitiveMembershipRole = Static<typeof TransitiveMembershipRoleSchema>

export const GroupRelationSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name for this group.' })),
    group: Type.Optional(Type.String({ description: 'Resource name for this group.' })),
    groupKey: Type.Optional(EntityKeySchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels for Group resource.' }),
    ),
    relationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATION_TYPE_UNSPECIFIED'),
          Type.Literal('DIRECT'),
          Type.Literal('INDIRECT'),
          Type.Literal('DIRECT_AND_INDIRECT'),
        ],
        { description: 'The relation between the member and the transitive group.' },
      ),
    ),
    roles: Type.Optional(
      Type.Array(TransitiveMembershipRoleSchema, {
        description: 'Membership roles of the member for the group.',
      }),
    ),
  },
  {
    ref: 'GroupRelation',
    description: 'Message representing a transitive group of a user or a group.',
  },
)

export type GroupRelation = Static<typeof GroupRelationSchema>

export const RsaPublicKeyInfoSchema = Type.Object(
  {
    keySize: Type.Optional(
      Type.Integer({ description: 'Key size in bits (size of the modulus).' }),
    ),
  },
  { ref: 'RsaPublicKeyInfo', description: 'Information of a RSA public key.' },
)

export type RsaPublicKeyInfo = Static<typeof RsaPublicKeyInfoSchema>

export const IdpCredentialSchema = Type.Object(
  {
    dsaKeyInfo: Type.Optional(DsaPublicKeyInfoSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.',
        readOnly: true,
      }),
    ),
    rsaKeyInfo: Type.Optional(RsaPublicKeyInfoSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the `IdpCredential` was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IdpCredential',
    description: 'Credential for verifying signatures produced by the Identity Provider.',
  },
)

export type IdpCredential = Static<typeof IdpCredentialSchema>

export const SamlIdpConfigSchema = Type.Object(
  {
    changePasswordUri: Type.Optional(
      Type.String({
        description:
          'The **Change Password URL** of the identity provider. Users will be sent to this URL when changing their passwords at `myaccount.google.com`. This takes precedence over the change password URL configured at customer-level. Must use `HTTPS`.',
      }),
    ),
    entityId: Type.Optional(
      Type.String({ description: 'Required. The SAML **Entity ID** of the identity provider.' }),
    ),
    logoutRedirectUri: Type.Optional(
      Type.String({
        description:
          'The **Logout Redirect URL** (sign-out page URL) of the identity provider. When a user clicks the sign-out link on a Google page, they will be redirected to this URL. This is a pure redirect with no attached SAML `LogoutRequest` i.e. SAML single logout is not supported. Must use `HTTPS`.',
      }),
    ),
    singleSignOnServiceUri: Type.Optional(
      Type.String({
        description:
          'Required. The `SingleSignOnService` endpoint location (sign-in page URL) of the identity provider. This is the URL where the `AuthnRequest` will be sent. Must use `HTTPS`. Assumed to accept the `HTTP-Redirect` binding.',
      }),
    ),
  },
  { ref: 'SamlIdpConfig', description: 'SAML IDP (identity provider) configuration.' },
)

export type SamlIdpConfig = Static<typeof SamlIdpConfigSchema>

export const SamlSpConfigSchema = Type.Object(
  {
    assertionConsumerServiceUri: Type.Optional(
      Type.String({
        description:
          'Output only. The SAML **Assertion Consumer Service (ACS) URL** to be used for the IDP-initiated login. Assumed to accept response messages via the `HTTP-POST` binding.',
        readOnly: true,
      }),
    ),
    entityId: Type.Optional(
      Type.String({
        description: 'Output only. The SAML **Entity ID** for this service provider.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SamlSpConfig', description: 'SAML SP (service provider) configuration.' },
)

export type SamlSpConfig = Static<typeof SamlSpConfigSchema>

export const InboundSamlSsoProfileSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({ description: 'Immutable. The customer. For example: `customers/C0123abc`.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human-readable name of the SAML SSO profile.' }),
    ),
    idpConfig: Type.Optional(SamlIdpConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the SAML SSO profile.',
        readOnly: true,
      }),
    ),
    spConfig: Type.Optional(SamlSpConfigSchema),
  },
  {
    ref: 'InboundSamlSsoProfile',
    description:
      'A [SAML 2.0](https://www.oasis-open.org/standards#samlv2.0) federation between a Google enterprise customer and a SAML identity provider.',
  },
)

export type InboundSamlSsoProfile = Static<typeof InboundSamlSsoProfileSchema>

export const SamlSsoInfoSchema = Type.Object(
  {
    inboundSamlSsoProfile: Type.Optional(
      Type.String({
        description:
          'Required. Name of the `InboundSamlSsoProfile` to use. Must be of the form `inboundSamlSsoProfiles/{inbound_saml_sso_profile}`. ',
      }),
    ),
  },
  { ref: 'SamlSsoInfo', description: 'Details that are applicable when `sso_mode` == `SAML_SSO`.' },
)

export type SamlSsoInfo = Static<typeof SamlSsoInfoSchema>

export const SignInBehaviorSchema = Type.Object(
  {
    redirectCondition: Type.Optional(
      Type.Union([Type.Literal('REDIRECT_CONDITION_UNSPECIFIED'), Type.Literal('NEVER')], {
        description: 'When to redirect sign-ins to the IdP.',
      }),
    ),
  },
  { ref: 'SignInBehavior', description: 'Controls sign-in behavior.' },
)

export type SignInBehavior = Static<typeof SignInBehaviorSchema>

export const InboundSsoAssignmentSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({ description: 'Immutable. The customer. For example: `customers/C0123abc`.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Inbound SSO Assignment.',
        readOnly: true,
      }),
    ),
    rank: Type.Optional(
      Type.Integer({
        description:
          'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
      }),
    ),
    samlSsoInfo: Type.Optional(SamlSsoInfoSchema),
    signInBehavior: Type.Optional(SignInBehaviorSchema),
    ssoMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SSO_MODE_UNSPECIFIED'),
          Type.Literal('SSO_OFF'),
          Type.Literal('SAML_SSO'),
          Type.Literal('DOMAIN_WIDE_SAML_IF_ENABLED'),
        ],
        { description: 'Inbound SSO behavior.' },
      ),
    ),
    targetGroup: Type.Optional(
      Type.String({ description: 'Immutable. Must be of the form `groups/{group}`.' }),
    ),
    targetOrgUnit: Type.Optional(
      Type.String({ description: 'Immutable. Must be of the form `orgUnits/{org_unit}`.' }),
    ),
  },
  {
    ref: 'InboundSsoAssignment',
    description: 'Targets with "set" SSO assignments and their respective assignments.',
  },
)

export type InboundSsoAssignment = Static<typeof InboundSsoAssignmentSchema>

export const IsInvitableUserResponseSchema = Type.Object(
  {
    isInvitableUser: Type.Optional(
      Type.Boolean({ description: 'Returns true if the email address is invitable.' }),
    ),
  },
  { ref: 'IsInvitableUserResponse', description: 'Response for IsInvitableUser RPC.' },
)

export type IsInvitableUserResponse = Static<typeof IsInvitableUserResponseSchema>

export const ListClientStatesResponseSchema = Type.Object(
  {
    clientStates: Type.Optional(
      Type.Array(ClientStateSchema, {
        description: 'Client states meeting the list restrictions.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  {
    ref: 'ListClientStatesResponse',
    description: 'Response message that is returned in LRO result of ListClientStates Operation.',
  },
)

export type ListClientStatesResponse = Static<typeof ListClientStatesResponseSchema>

export const ListDeviceUsersResponseSchema = Type.Object(
  {
    deviceUsers: Type.Optional(
      Type.Array(DeviceUserSchema, { description: 'Devices meeting the list restrictions.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  {
    ref: 'ListDeviceUsersResponse',
    description: 'Response message that is returned from the ListDeviceUsers method.',
  },
)

export type ListDeviceUsersResponse = Static<typeof ListDeviceUsersResponseSchema>

export const ListDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(DeviceSchema, { description: 'Devices meeting the list restrictions.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  {
    ref: 'ListDevicesResponse',
    description: 'Response message that is returned from the ListDevices method.',
  },
)

export type ListDevicesResponse = Static<typeof ListDevicesResponseSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Array(GroupSchema, {
        description: 'The `Group` resources under the specified `parent`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      }),
    ),
  },
  { ref: 'ListGroupsResponse', description: 'The response message for GroupsService.ListGroups.' },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const ListIdpCredentialsResponseSchema = Type.Object(
  {
    idpCredentials: Type.Optional(
      Type.Array(IdpCredentialSchema, {
        description: 'The IdpCredentials from the specified InboundSamlSsoProfile.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListIdpCredentialsResponse',
    description: 'Response of the InboundSamlSsoProfilesService.ListIdpCredentials method.',
  },
)

export type ListIdpCredentialsResponse = Static<typeof ListIdpCredentialsResponseSchema>

export const ListInboundSamlSsoProfilesResponseSchema = Type.Object(
  {
    inboundSamlSsoProfiles: Type.Optional(
      Type.Array(InboundSamlSsoProfileSchema, { description: 'List of InboundSamlSsoProfiles.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListInboundSamlSsoProfilesResponse',
    description: 'Response of the InboundSamlSsoProfilesService.ListInboundSamlSsoProfiles method.',
  },
)

export type ListInboundSamlSsoProfilesResponse = Static<
  typeof ListInboundSamlSsoProfilesResponseSchema
>

export const ListInboundSsoAssignmentsResponseSchema = Type.Object(
  {
    inboundSsoAssignments: Type.Optional(
      Type.Array(InboundSsoAssignmentSchema, { description: 'The assignments.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListInboundSsoAssignmentsResponse',
    description: 'Response of the InboundSsoAssignmentsService.ListInboundSsoAssignments method.',
  },
)

export type ListInboundSsoAssignmentsResponse = Static<
  typeof ListInboundSsoAssignmentsResponseSchema
>

export const ListMembershipsResponseSchema = Type.Object(
  {
    memberships: Type.Optional(
      Type.Array(MembershipSchema, {
        description: 'The `Membership`s under the specified `parent`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      }),
    ),
  },
  {
    ref: 'ListMembershipsResponse',
    description: 'The response message for MembershipsService.ListMemberships.',
  },
)

export type ListMembershipsResponse = Static<typeof ListMembershipsResponseSchema>

export const OrgMembershipSchema = Type.Object(
  {
    member: Type.Optional(
      Type.String({
        description:
          'Immutable. Org member id as full resource name. Format for shared drive resource: //drive.googleapis.com/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
      }),
    ),
    memberUri: Type.Optional(
      Type.String({
        description:
          'Uri with which you can read the member. This follows https://aip.dev/122 Format for shared drive resource: https://drive.googleapis.com/drive/v3/drives/{$memberId} where `$memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The [resource name](https://cloud.google.com/apis/design/resource_names) of the OrgMembership. Format: orgUnits/{$orgUnitId}/memberships/{$membership} The `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits). The `$membership` shall be of the form `{$entityType};{$memberId}`, where `$entityType` is the enum value of [OrgMembership.EntityType], and `memberId` is the `id` from [Drive API (V3) `Drive` resource](https://developers.google.com/drive/api/v3/reference/drives#resource) for OrgMembership.EntityType.SHARED_DRIVE.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('ENTITY_TYPE_UNSPECIFIED'), Type.Literal('SHARED_DRIVE')], {
        description: 'Immutable. Entity type for the org member.',
      }),
    ),
  },
  {
    ref: 'OrgMembership',
    description:
      'A membership in an OrgUnit. An `OrgMembership` defines a relationship between an `OrgUnit` and an entity belonging to that `OrgUnit`, referred to as a "member".',
  },
)

export type OrgMembership = Static<typeof OrgMembershipSchema>

export const ListOrgMembershipsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    orgMemberships: Type.Optional(
      Type.Array(OrgMembershipSchema, { description: 'The non-vacuous membership in an orgUnit.' }),
    ),
  },
  {
    ref: 'ListOrgMembershipsResponse',
    description: 'The response message for OrgMembershipsService.ListOrgMemberships.',
  },
)

export type ListOrgMembershipsResponse = Static<typeof ListOrgMembershipsResponseSchema>

export const UserInvitationSchema = Type.Object(
  {
    mailsSentCount: Type.Optional(
      Type.String({ description: 'Number of invitation emails sent to the user.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Shall be of the form `customers/{customer}/userinvitations/{user_email_address}`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_YET_SENT'),
          Type.Literal('INVITED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('DECLINED'),
        ],
        { description: 'State of the `UserInvitation`.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Time when the `UserInvitation` was last updated.' }),
    ),
  },
  {
    ref: 'UserInvitation',
    description:
      "The `UserInvitation` resource represents an email that can be sent to an unmanaged user account inviting them to join the customer's Google Workspace or Cloud Identity account. An unmanaged account shares an email address domain with the Google Workspace or Cloud Identity account but is not managed by it yet. If the user accepts the `UserInvitation`, the user account will become managed.",
  },
)

export type UserInvitation = Static<typeof UserInvitationSchema>

export const ListUserInvitationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token for the next page. If not empty, indicates that there may be more `UserInvitation` resources that match the listing request; this value can be used in a subsequent ListUserInvitationsRequest to get continued results with the current list call.',
      }),
    ),
    userInvitations: Type.Optional(
      Type.Array(UserInvitationSchema, { description: 'The list of UserInvitation resources.' }),
    ),
  },
  {
    ref: 'ListUserInvitationsResponse',
    description: 'Response message for UserInvitation listing request.',
  },
)

export type ListUserInvitationsResponse = Static<typeof ListUserInvitationsResponseSchema>

export const LookupGroupNameResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Group`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'LookupGroupNameResponse',
    description: 'The response message for GroupsService.LookupGroupName.',
  },
)

export type LookupGroupNameResponse = Static<typeof LookupGroupNameResponseSchema>

export const LookupMembershipNameResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the looked-up `Membership`. Must be of the form `groups/{group_id}/memberships/{membership_id}`.',
      }),
    ),
  },
  {
    ref: 'LookupMembershipNameResponse',
    description: 'The response message for MembershipsService.LookupMembershipName.',
  },
)

export type LookupMembershipNameResponse = Static<typeof LookupMembershipNameResponseSchema>

export const LookupSelfDeviceUsersResponseSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          'The customer Id that may be passed back to other Devices API methods such as List, Get, etc.',
      }),
    ),
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[Resource names](https://cloud.google.com/apis/design/resource_names) of the DeviceUsers in the format: `devices/{device_id}/deviceUsers/{user_resource_id}`, where device_id is the unique ID assigned to a Device and user_resource_id is the unique user ID',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. Empty if there are no more results.',
      }),
    ),
  },
  {
    ref: 'LookupSelfDeviceUsersResponse',
    description:
      "Response containing resource names of the DeviceUsers associated with the caller's credentials.",
  },
)

export type LookupSelfDeviceUsersResponse = Static<typeof LookupSelfDeviceUsersResponseSchema>

export const MemberRelationSchema = Type.Object(
  {
    member: Type.Optional(Type.String({ description: 'Resource name for this member.' })),
    preferredMemberKey: Type.Optional(
      Type.Array(EntityKeySchema, {
        description:
          'Entity key has an id and a namespace. In case of discussion forums, the id will be an email address without a namespace.',
      }),
    ),
    relationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATION_TYPE_UNSPECIFIED'),
          Type.Literal('DIRECT'),
          Type.Literal('INDIRECT'),
          Type.Literal('DIRECT_AND_INDIRECT'),
        ],
        { description: 'The relation between the group and the transitive membership.' },
      ),
    ),
    roles: Type.Optional(
      Type.Array(TransitiveMembershipRoleSchema, {
        description: 'The membership role details (i.e name of role and expiry time).',
      }),
    ),
  },
  {
    ref: 'MemberRelation',
    description: 'Message representing a transitive membership of a group.',
  },
)

export type MemberRelation = Static<typeof MemberRelationSchema>

export const RestrictionEvaluationSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('EVALUATING'),
          Type.Literal('COMPLIANT'),
          Type.Literal('FORWARD_COMPLIANT'),
          Type.Literal('NON_COMPLIANT'),
        ],
        { description: 'Output only. The current state of the restriction', readOnly: true },
      ),
    ),
  },
  { ref: 'RestrictionEvaluation', description: 'The evaluated state of this restriction.' },
)

export type RestrictionEvaluation = Static<typeof RestrictionEvaluationSchema>

export const MemberRestrictionSchema = Type.Object(
  {
    evaluation: Type.Optional(RestrictionEvaluationSchema),
    query: Type.Optional(
      Type.String({
        description:
          'Member Restriction as defined by CEL expression. Supported restrictions are: `member.customer_id` and `member.type`. Valid values for `member.type` are `1`, `2` and `3`. They correspond to USER, SERVICE_ACCOUNT, and GROUP respectively. The value for `member.customer_id` only supports `groupCustomerId()` currently which means the customer id of the group will be used for restriction. Supported operators are `&&`, `||` and `==`, corresponding to AND, OR, and EQUAL. Examples: Allow only service accounts of given customer to be members. `member.type == 2 && member.customer_id == groupCustomerId()` Allow only users or groups to be members. `member.type == 1 || member.type == 3`',
      }),
    ),
  },
  { ref: 'MemberRestriction', description: 'The definition of MemberRestriction' },
)

export type MemberRestriction = Static<typeof MemberRestrictionSchema>

export const MembershipRelationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'An extended description to help users determine the purpose of a `Group`.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the `Group`.' })),
    group: Type.Optional(
      Type.String({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
      }),
    ),
    groupKey: Type.Optional(EntityKeySchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value.',
      }),
    ),
    membership: Type.Optional(
      Type.String({
        description:
          'The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(MembershipRoleSchema, {
        description: 'The `MembershipRole`s that apply to the `Membership`.',
      }),
    ),
  },
  { ref: 'MembershipRelation', description: 'Message containing membership relation.' },
)

export type MembershipRelation = Static<typeof MembershipRelationSchema>

export const UpdateMembershipRolesParamsSchema = Type.Object(
  {
    fieldMask: Type.Optional(
      Type.String({
        description:
          'The fully-qualified names of fields to update. May only contain the field `expiry_detail.expire_time`.',
      }),
    ),
    membershipRole: Type.Optional(MembershipRoleSchema),
  },
  {
    ref: 'UpdateMembershipRolesParams',
    description: 'The details of an update to a `MembershipRole`.',
  },
)

export type UpdateMembershipRolesParams = Static<typeof UpdateMembershipRolesParamsSchema>

export const ModifyMembershipRolesRequestSchema = Type.Object(
  {
    addRoles: Type.Optional(
      Type.Array(MembershipRoleSchema, {
        description:
          'The `MembershipRole`s to be added. Adding or removing roles in the same request as updating roles is not supported. Must not be set if `update_roles_params` is set.',
      }),
    ),
    removeRoles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The `name`s of the `MembershipRole`s to be removed. Adding or removing roles in the same request as updating roles is not supported. It is not possible to remove the `MEMBER` `MembershipRole`. If you wish to delete a `Membership`, call MembershipsService.DeleteMembership instead. Must not contain `MEMBER`. Must not be set if `update_roles_params` is set.',
      }),
    ),
    updateRolesParams: Type.Optional(
      Type.Array(UpdateMembershipRolesParamsSchema, {
        description:
          'The `MembershipRole`s to be updated. Updating roles in the same request as adding or removing roles is not supported. Must not be set if either `add_roles` or `remove_roles` is set.',
      }),
    ),
  },
  {
    ref: 'ModifyMembershipRolesRequest',
    description: 'The request message for MembershipsService.ModifyMembershipRoles.',
  },
)

export type ModifyMembershipRolesRequest = Static<typeof ModifyMembershipRolesRequestSchema>

export const ModifyMembershipRolesResponseSchema = Type.Object(
  { membership: Type.Optional(MembershipSchema) },
  {
    ref: 'ModifyMembershipRolesResponse',
    description: 'The response message for MembershipsService.ModifyMembershipRoles.',
  },
)

export type ModifyMembershipRolesResponse = Static<typeof ModifyMembershipRolesResponseSchema>

export const MoveOrgMembershipRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Customer on whose membership change is made. All authorization will happen on the role assignments of this customer. Format: customers/{$customerId} where `$customerId` is the `id` from the [Admin SDK `Customer` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers). You may also use `customers/my_customer` to specify your own organization.',
      }),
    ),
    destinationOrgUnit: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. OrgUnit where the membership will be moved to. Format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits).',
      }),
    ),
  },
  {
    ref: 'MoveOrgMembershipRequest',
    description: 'The request message for OrgMembershipsService.MoveOrgMembership.',
  },
)

export type MoveOrgMembershipRequest = Static<typeof MoveOrgMembershipRequestSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const SearchDirectGroupsResponseSchema = Type.Object(
  {
    memberships: Type.Optional(
      Type.Array(MembershipRelationSchema, {
        description: 'List of direct groups satisfying the query.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
      }),
    ),
  },
  {
    ref: 'SearchDirectGroupsResponse',
    description: 'The response message for MembershipsService.SearchDirectGroups.',
  },
)

export type SearchDirectGroupsResponse = Static<typeof SearchDirectGroupsResponseSchema>

export const SearchGroupsResponseSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Array(GroupSchema, {
        description: 'The `Group` resources that match the search query.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to retrieve the next page of results, or empty if there are no more results available.',
      }),
    ),
  },
  {
    ref: 'SearchGroupsResponse',
    description: 'The response message for GroupsService.SearchGroups.',
  },
)

export type SearchGroupsResponse = Static<typeof SearchGroupsResponseSchema>

export const SearchTransitiveGroupsResponseSchema = Type.Object(
  {
    memberships: Type.Optional(
      Type.Array(GroupRelationSchema, {
        description: 'List of transitive groups satisfying the query.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results available for listing.',
      }),
    ),
  },
  {
    ref: 'SearchTransitiveGroupsResponse',
    description: 'The response message for MembershipsService.SearchTransitiveGroups.',
  },
)

export type SearchTransitiveGroupsResponse = Static<typeof SearchTransitiveGroupsResponseSchema>

export const SearchTransitiveMembershipsResponseSchema = Type.Object(
  {
    memberships: Type.Optional(
      Type.Array(MemberRelationSchema, {
        description: 'List of transitive memberships satisfying the query.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results.',
      }),
    ),
  },
  {
    ref: 'SearchTransitiveMembershipsResponse',
    description: 'The response message for MembershipsService.SearchTransitiveMemberships.',
  },
)

export type SearchTransitiveMembershipsResponse = Static<
  typeof SearchTransitiveMembershipsResponseSchema
>

export const SecuritySettingsSchema = Type.Object(
  {
    memberRestriction: Type.Optional(MemberRestrictionSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the security settings. Shall be of the form `groups/{group_id}/securitySettings`.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SecuritySettings', description: 'The definiion of security settings.' },
)

export type SecuritySettings = Static<typeof SecuritySettingsSchema>

export const SendUserInvitationRequestSchema = Type.Object(
  {},
  {
    ref: 'SendUserInvitationRequest',
    description:
      'A request to send email for inviting target user corresponding to the UserInvitation.',
  },
)

export type SendUserInvitationRequest = Static<typeof SendUserInvitationRequestSchema>

export const UpdateInboundSamlSsoProfileOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'UpdateInboundSamlSsoProfileOperationMetadata',
    description:
      'LRO response metadata for InboundSamlSsoProfilesService.UpdateInboundSamlSsoProfile.',
  },
)

export type UpdateInboundSamlSsoProfileOperationMetadata = Static<
  typeof UpdateInboundSamlSsoProfileOperationMetadataSchema
>

export const UpdateInboundSsoAssignmentOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'UpdateInboundSsoAssignmentOperationMetadata',
    description:
      'LRO response metadata for InboundSsoAssignmentsService.UpdateInboundSsoAssignment.',
  },
)

export type UpdateInboundSsoAssignmentOperationMetadata = Static<
  typeof UpdateInboundSsoAssignmentOperationMetadataSchema
>

export const WipeDeviceRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
    removeResetLock: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Specifies if a user is able to factory reset a device after a Device Wipe. On iOS, this is called "Activation Lock", while on Android, this is known as "Factory Reset Protection". If true, this protection will be removed from the device, so that a user can successfully factory reset. If false, the setting is untouched on the device.',
      }),
    ),
  },
  { ref: 'WipeDeviceRequest', description: 'Request message for wiping all data on the device.' },
)

export type WipeDeviceRequest = Static<typeof WipeDeviceRequestSchema>

export const WipeDeviceResponseSchema = Type.Object(
  { device: Type.Optional(DeviceSchema) },
  { ref: 'WipeDeviceResponse', description: 'Response message for wiping all data on the device.' },
)

export type WipeDeviceResponse = Static<typeof WipeDeviceResponseSchema>

export const WipeDeviceUserRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
      }),
    ),
  },
  {
    ref: 'WipeDeviceUserRequest',
    description: 'Request message for starting an account wipe on device.',
  },
)

export type WipeDeviceUserRequest = Static<typeof WipeDeviceUserRequestSchema>

export const WipeDeviceUserResponseSchema = Type.Object(
  { deviceUser: Type.Optional(DeviceUserSchema) },
  {
    ref: 'WipeDeviceUserResponse',
    description: "Response message for wiping the user's account from the device.",
  },
)

export type WipeDeviceUserResponse = Static<typeof WipeDeviceUserResponseSchema>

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
