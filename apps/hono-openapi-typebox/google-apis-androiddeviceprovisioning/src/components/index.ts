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

export const DeviceIdentifierSchema = Type.Object(
  {
    chromeOsAttestedDeviceId: Type.Optional(
      Type.String({
        description:
          'An identifier provided by OEMs, carried through the production and sales process. Only applicable to Chrome OS devices.',
      }),
    ),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_TYPE_UNSPECIFIED'),
          Type.Literal('DEVICE_TYPE_ANDROID'),
          Type.Literal('DEVICE_TYPE_CHROME_OS'),
        ],
        { description: 'The type of the device' },
      ),
    ),
    imei: Type.Optional(
      Type.String({ description: 'The device’s IMEI number. Validated on input.' }),
    ),
    manufacturer: Type.Optional(
      Type.String({
        description:
          "The device manufacturer’s name. Matches the device's built-in value returned from `android.os.Build.MANUFACTURER`. Allowed values are listed in [Android manufacturers](/zero-touch/resources/manufacturer-names#manufacturers-names).",
      }),
    ),
    meid: Type.Optional(Type.String({ description: 'The device’s MEID number.' })),
    model: Type.Optional(
      Type.String({
        description:
          "The device model's name. Allowed values are listed in [Android models](/zero-touch/resources/manufacturer-names#model-names) and [Chrome OS models](https://support.google.com/chrome/a/answer/10130175#identify_compatible).",
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({
        description:
          "The manufacturer's serial number for the device. This value might not be unique across different device models.",
      }),
    ),
  },
  {
    ref: 'DeviceIdentifier',
    description:
      'Encapsulates hardware and product IDs to identify a manufactured device. To understand requirements on identifier sets, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
  },
)

export type DeviceIdentifier = Static<typeof DeviceIdentifierSchema>

export const DeviceMetadataSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Metadata entries recorded as key-value pairs.',
      }),
    ),
  },
  {
    ref: 'DeviceMetadata',
    description:
      'Metadata entries that can be attached to a `Device`. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
  },
)

export type DeviceMetadata = Static<typeof DeviceMetadataSchema>

export const ClaimDeviceRequestSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.String({ description: 'The ID of the customer for whom the device is being claimed.' }),
    ),
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
    deviceMetadata: Type.Optional(DeviceMetadataSchema),
    googleWorkspaceCustomerId: Type.Optional(
      Type.String({ description: 'The Google Workspace customer ID.' }),
    ),
    preProvisioningToken: Type.Optional(
      Type.String({ description: 'Optional. Must and can only be set for Chrome OS devices.' }),
    ),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('SECTION_TYPE_SIM_LOCK'),
          Type.Literal('SECTION_TYPE_ZERO_TOUCH'),
        ],
        { description: "Required. The section type of the device's provisioning record." },
      ),
    ),
    simlockProfileId: Type.Optional(
      Type.String({
        description:
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
      }),
    ),
  },
  {
    ref: 'ClaimDeviceRequest',
    description: 'Request message to claim a device on behalf of a customer.',
  },
)

export type ClaimDeviceRequest = Static<typeof ClaimDeviceRequestSchema>

export const ClaimDeviceResponseSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.String({ description: 'The device ID of the claimed device.' })),
    deviceName: Type.Optional(
      Type.String({
        description:
          'The resource name of the device in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`.',
      }),
    ),
  },
  {
    ref: 'ClaimDeviceResponse',
    description: 'Response message containing device id of the claim.',
  },
)

export type ClaimDeviceResponse = Static<typeof ClaimDeviceResponseSchema>

export const PartnerClaimSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.String({ description: 'The ID of the customer for whom the device is being claimed.' }),
    ),
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
    deviceMetadata: Type.Optional(DeviceMetadataSchema),
    googleWorkspaceCustomerId: Type.Optional(
      Type.String({ description: 'The Google Workspace customer ID.' }),
    ),
    preProvisioningToken: Type.Optional(
      Type.String({ description: 'Optional. Must and can only be set for Chrome OS devices.' }),
    ),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('SECTION_TYPE_SIM_LOCK'),
          Type.Literal('SECTION_TYPE_ZERO_TOUCH'),
        ],
        { description: "Required. The section type of the device's provisioning record." },
      ),
    ),
    simlockProfileId: Type.Optional(
      Type.String({
        description:
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
      }),
    ),
  },
  { ref: 'PartnerClaim', description: 'Identifies one claim request.' },
)

export type PartnerClaim = Static<typeof PartnerClaimSchema>

export const ClaimDevicesRequestSchema = Type.Object(
  {
    claims: Type.Optional(
      Type.Array(PartnerClaimSchema, { description: 'Required. A list of device claims.' }),
    ),
  },
  {
    ref: 'ClaimDevicesRequest',
    description:
      "Request to claim devices asynchronously in batch. Claiming a device adds the device to zero-touch enrollment and shows the device in the customer's view of the portal.",
  },
)

export type ClaimDevicesRequest = Static<typeof ClaimDevicesRequestSchema>

export const GoogleWorkspaceAccountSchema = Type.Object(
  {
    customerId: Type.Optional(Type.String({ description: 'Required. The customer ID.' })),
    preProvisioningTokens: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The pre-provisioning tokens previously used to claim devices.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleWorkspaceAccount', description: 'A Google Workspace customer.' },
)

export type GoogleWorkspaceAccount = Static<typeof GoogleWorkspaceAccountSchema>

export const CompanySchema = Type.Object(
  {
    adminEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. Email address of customer's users in the admin role. Each email address must be associated with a Google Account.",
      }),
    ),
    companyId: Type.Optional(
      Type.String({
        description: 'Output only. The ID of the company. Assigned by the server.',
        readOnly: true,
      }),
    ),
    companyName: Type.Optional(
      Type.String({
        description:
          "Required. The name of the company. For example _XYZ Corp_. Displayed to the company's employees in the zero-touch enrollment portal.",
      }),
    ),
    googleWorkspaceAccount: Type.Optional(GoogleWorkspaceAccountSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Input only. The preferred locale of the customer represented as a BCP47 language code. This field is validated on input and requests containing unsupported language codes will be rejected. Supported language codes: Arabic (ar) Chinese (Hong Kong) (zh-HK) Chinese (Simplified) (zh-CN) Chinese (Traditional) (zh-TW) Czech (cs) Danish (da) Dutch (nl) English (UK) (en-GB) English (US) (en-US) Filipino (fil) Finnish (fi) French (fr) German (de) Hebrew (iw) Hindi (hi) Hungarian (hu) Indonesian (id) Italian (it) Japanese (ja) Korean (ko) Norwegian (Bokmal) (no) Polish (pl) Portuguese (Brazil) (pt-BR) Portuguese (Portugal) (pt-PT) Russian (ru) Spanish (es) Spanish (Latin America) (es-419) Swedish (sv) Thai (th) Turkish (tr) Ukrainian (uk) Vietnamese (vi)',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The API resource name of the company. The resource name is one of the following formats: * `partners/[PARTNER_ID]/customers/[CUSTOMER_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]/customers/[CUSTOMER_ID]` Assigned by the server.',
        readOnly: true,
      }),
    ),
    ownerEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Required. Input only. Email address of customer's users in the owner role. At least one `owner_email` is required. Owners share the same access as admins but can also add, delete, and edit your organization's portal users.",
      }),
    ),
    skipWelcomeEmail: Type.Optional(
      Type.Boolean({
        description:
          'Input only. If set to true, welcome email will not be sent to the customer. It is recommended to skip the welcome email if devices will be claimed with additional DEVICE_PROTECTION service, as the customer will receive separate emails at device claim time. This field is ignored if this is not a Zero-touch customer.',
      }),
    ),
    termsStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('TERMS_STATUS_UNSPECIFIED'),
          Type.Literal('TERMS_STATUS_NOT_ACCEPTED'),
          Type.Literal('TERMS_STATUS_ACCEPTED'),
          Type.Literal('TERMS_STATUS_STALE'),
        ],
        {
          description:
            'Output only. Whether any user from the company has accepted the latest Terms of Service (ToS). See TermsStatus.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'Company',
    description: 'A reseller, vendor, or customer in the zero-touch reseller and customer APIs.',
  },
)

export type Company = Static<typeof CompanySchema>

export const ConfigurationSchema = Type.Object(
  {
    companyName: Type.Optional(
      Type.String({
        description:
          'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
      }),
    ),
    configurationId: Type.Optional(
      Type.String({
        description: 'Output only. The ID of the configuration. Assigned by the server.',
        readOnly: true,
      }),
    ),
    configurationName: Type.Optional(
      Type.String({
        description:
          "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
      }),
    ),
    contactEmail: Type.Optional(
      Type.String({
        description:
          'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
      }),
    ),
    contactPhone: Type.Optional(
      Type.String({
        description:
          'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
      }),
    ),
    customMessage: Type.Optional(
      Type.String({
        description:
          'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
      }),
    ),
    dpcExtras: Type.Optional(
      Type.String({
        description: 'The JSON-formatted EMM provisioning extras that are passed to the DPC.',
      }),
    ),
    dpcResourcePath: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
      }),
    ),
    isDefault: Type.Optional(
      Type.Boolean({
        description:
          "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`. Assigned by the server.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Configuration',
    description:
      "A configuration collects the provisioning options for Android devices. Each configuration combines the following: * The EMM device policy controller (DPC) installed on the devices. * EMM policies enforced on the devices. * Metadata displayed on the device to help users during setup. Customers can add as many configurations as they need. However, zero-touch enrollment works best when a customer sets a default configuration that's applied to any new devices the organization purchases.",
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const CreateCustomerRequestSchema = Type.Object(
  { customer: Type.Optional(CompanySchema) },
  { ref: 'CreateCustomerRequest', description: 'Request message to create a customer.' },
)

export type CreateCustomerRequest = Static<typeof CreateCustomerRequestSchema>

export const DeviceReferenceSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.String({ description: 'The ID of the device.' })),
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
  },
  {
    ref: 'DeviceReference',
    description:
      "A `DeviceReference` is an API abstraction that lets you supply a _device_ argument to a method using one of the following identifier types: * A numeric API resource ID. * Real-world hardware IDs, such as IMEI number, belonging to the manufactured device. Methods that operate on devices take a `DeviceReference` as a parameter type because it's more flexible for the caller. To learn more about device identifiers, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).",
  },
)

export type DeviceReference = Static<typeof DeviceReferenceSchema>

export const CustomerApplyConfigurationRequestSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.String({
        description:
          'Required. The configuration applied to the device in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`.',
      }),
    ),
    device: Type.Optional(DeviceReferenceSchema),
  },
  {
    ref: 'CustomerApplyConfigurationRequest',
    description: 'Request message for customer to assign a configuration to device.',
  },
)

export type CustomerApplyConfigurationRequest = Static<
  typeof CustomerApplyConfigurationRequestSchema
>

export const CustomerListConfigurationsResponseSchema = Type.Object(
  {
    configurations: Type.Optional(
      Type.Array(ConfigurationSchema, { description: 'The configurations.' }),
    ),
  },
  {
    ref: 'CustomerListConfigurationsResponse',
    description: "Response message of customer's listing configuration.",
  },
)

export type CustomerListConfigurationsResponse = Static<
  typeof CustomerListConfigurationsResponseSchema
>

export const CustomerListCustomersResponseSchema = Type.Object(
  {
    customers: Type.Optional(
      Type.Array(CompanySchema, {
        description: 'The customer accounts the calling user is a member of.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
  },
  {
    ref: 'CustomerListCustomersResponse',
    description: 'Response message for listing my customers.',
  },
)

export type CustomerListCustomersResponse = Static<typeof CustomerListCustomersResponseSchema>

export const DeviceClaimSchema = Type.Object(
  {
    additionalService: Type.Optional(
      Type.Union(
        [Type.Literal('ADDITIONAL_SERVICE_UNSPECIFIED'), Type.Literal('DEVICE_PROTECTION')],
        { description: 'The Additional service registered for the device.' },
      ),
    ),
    googleWorkspaceCustomerId: Type.Optional(
      Type.String({
        description: 'The ID of the Google Workspace account that owns the Chrome OS device.',
      }),
    ),
    ownerCompanyId: Type.Optional(
      Type.String({ description: 'The ID of the Customer that purchased the device.' }),
    ),
    resellerId: Type.Optional(
      Type.String({ description: 'The ID of the reseller that claimed the device.' }),
    ),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('SECTION_TYPE_SIM_LOCK'),
          Type.Literal('SECTION_TYPE_ZERO_TOUCH'),
        ],
        { description: 'Output only. The type of claim made on the device.', readOnly: true },
      ),
    ),
    vacationModeExpireTime: Type.Optional(
      Type.String({
        description:
          "The timestamp when the device will exit ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
      }),
    ),
    vacationModeStartTime: Type.Optional(
      Type.String({
        description:
          "The timestamp when the device was put into ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
      }),
    ),
  },
  {
    ref: 'DeviceClaim',
    description:
      'A record of a device claimed by a reseller for a customer. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. To learn more, read [Claim devices for customers](/zero-touch/guides/how-it-works#claim).',
  },
)

export type DeviceClaim = Static<typeof DeviceClaimSchema>

export const DeviceSchema = Type.Object(
  {
    claims: Type.Optional(
      Type.Array(DeviceClaimSchema, {
        description:
          'Output only. The provisioning claims for a device. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. Call `partners.devices.unclaim` or `partners.devices.unclaimAsync` to remove the device from zero-touch enrollment.',
        readOnly: true,
      }),
    ),
    configuration: Type.Optional(Type.String({ description: 'Not available to resellers.' })),
    deviceId: Type.Optional(
      Type.String({
        description: 'Output only. The ID of the device. Assigned by the server.',
        readOnly: true,
      }),
    ),
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
    deviceMetadata: Type.Optional(DeviceMetadataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The API resource name in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`. Assigned by the server.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Device',
    description: 'An Android or Chrome OS device registered for zero-touch enrollment.',
  },
)

export type Device = Static<typeof DeviceSchema>

export const CustomerListDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(Type.Array(DeviceSchema, { description: "The customer's devices." })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
  },
  {
    ref: 'CustomerListDevicesResponse',
    description: "Response message of customer's liting devices.",
  },
)

export type CustomerListDevicesResponse = Static<typeof CustomerListDevicesResponseSchema>

export const DpcSchema = Type.Object(
  {
    dpcName: Type.Optional(
      Type.String({
        description:
          "Output only. The title of the DPC app in Google Play. For example, _Google Apps Device Policy_. Useful in an application's user interface.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/dpcs/[DPC_ID]`. Assigned by the server. To maintain a reference to a DPC across customer accounts, persist and match the last path component (`DPC_ID`).',
        readOnly: true,
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          "Output only. The DPC's Android application ID that looks like a Java package name. Zero-touch enrollment installs the DPC app onto a device using this identifier.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Dpc',
    description:
      "An EMM's DPC ([device policy controller](http://developer.android.com/work/dpc/build-dpc.html)). Zero-touch enrollment installs a DPC (listed in the `Configuration`) on a device to maintain the customer's mobile policies. All the DPCs listed by the API support zero-touch enrollment and are available in Google Play.",
  },
)

export type Dpc = Static<typeof DpcSchema>

export const CustomerListDpcsResponseSchema = Type.Object(
  {
    dpcs: Type.Optional(
      Type.Array(DpcSchema, {
        description:
          'The list of DPCs available to the customer that support zero-touch enrollment.',
      }),
    ),
  },
  { ref: 'CustomerListDpcsResponse', description: "Response message of customer's listing DPCs." },
)

export type CustomerListDpcsResponse = Static<typeof CustomerListDpcsResponseSchema>

export const CustomerRemoveConfigurationRequestSchema = Type.Object(
  { device: Type.Optional(DeviceReferenceSchema) },
  {
    ref: 'CustomerRemoveConfigurationRequest',
    description: 'Request message for customer to remove the configuration from device.',
  },
)

export type CustomerRemoveConfigurationRequest = Static<
  typeof CustomerRemoveConfigurationRequestSchema
>

export const CustomerUnclaimDeviceRequestSchema = Type.Object(
  { device: Type.Optional(DeviceReferenceSchema) },
  {
    ref: 'CustomerUnclaimDeviceRequest',
    description: 'Request message for customer to unclaim a device.',
  },
)

export type CustomerUnclaimDeviceRequest = Static<typeof CustomerUnclaimDeviceRequestSchema>

export const DevicesLongRunningOperationMetadataSchema = Type.Object(
  {
    devicesCount: Type.Optional(
      Type.Integer({
        description:
          "The number of metadata updates in the operation. This might be different from the number of updates in the request if the API can't parse some of the updates.",
      }),
    ),
    processingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('BATCH_PROCESS_STATUS_UNSPECIFIED'),
          Type.Literal('BATCH_PROCESS_PENDING'),
          Type.Literal('BATCH_PROCESS_IN_PROGRESS'),
          Type.Literal('BATCH_PROCESS_PROCESSED'),
        ],
        { description: 'The processing status of the operation.' },
      ),
    ),
    progress: Type.Optional(
      Type.Integer({
        description:
          "The processing progress of the operation. Measured as a number from 0 to 100. A value of 10O doesn't always mean the operation completed—check for the inclusion of a `done` field.",
      }),
    ),
  },
  {
    ref: 'DevicesLongRunningOperationMetadata',
    description:
      'Tracks the status of a long-running operation to asynchronously update a batch of reseller metadata attached to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  },
)

export type DevicesLongRunningOperationMetadata = Static<
  typeof DevicesLongRunningOperationMetadataSchema
>

export const PerDeviceStatusInBatchSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({ description: 'If processing succeeds, the device ID of the device.' }),
    ),
    errorIdentifier: Type.Optional(
      Type.String({ description: 'If processing fails, the error type.' }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description: 'If processing fails, a developer message explaining what went wrong.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SINGLE_DEVICE_STATUS_UNSPECIFIED'),
          Type.Literal('SINGLE_DEVICE_STATUS_UNKNOWN_ERROR'),
          Type.Literal('SINGLE_DEVICE_STATUS_OTHER_ERROR'),
          Type.Literal('SINGLE_DEVICE_STATUS_SUCCESS'),
          Type.Literal('SINGLE_DEVICE_STATUS_PERMISSION_DENIED'),
          Type.Literal('SINGLE_DEVICE_STATUS_INVALID_DEVICE_IDENTIFIER'),
          Type.Literal('SINGLE_DEVICE_STATUS_INVALID_SECTION_TYPE'),
          Type.Literal('SINGLE_DEVICE_STATUS_SECTION_NOT_YOURS'),
          Type.Literal('SINGLE_DEVICE_STATUS_INVALID_TOKEN'),
          Type.Literal('SINGLE_DEVICE_STATUS_REVOKED_TOKEN'),
        ],
        { description: 'The result status of the device after processing.' },
      ),
    ),
  },
  {
    ref: 'PerDeviceStatusInBatch',
    description: 'Captures the processing status for each device in the operation.',
  },
)

export type PerDeviceStatusInBatch = Static<typeof PerDeviceStatusInBatchSchema>

export const PartnerUnclaimSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.String({ description: 'Required. Device ID of the device.' })),
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('SECTION_TYPE_SIM_LOCK'),
          Type.Literal('SECTION_TYPE_ZERO_TOUCH'),
        ],
        { description: "Required. The section type of the device's provisioning record." },
      ),
    ),
    vacationModeDays: Type.Optional(
      Type.Integer({
        description:
          'Optional. The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
      }),
    ),
    vacationModeExpireTime: Type.Optional(
      Type.String({ description: 'Optional. The expiration time of the vacation unlock.' }),
    ),
  },
  { ref: 'PartnerUnclaim', description: 'Identifies one unclaim request.' },
)

export type PartnerUnclaim = Static<typeof PartnerUnclaimSchema>

export const UpdateMetadataArgumentsSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.String({ description: 'Required. Device ID of the device.' })),
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
    deviceMetadata: Type.Optional(DeviceMetadataSchema),
  },
  { ref: 'UpdateMetadataArguments', description: 'Identifies metadata updates to one device.' },
)

export type UpdateMetadataArguments = Static<typeof UpdateMetadataArgumentsSchema>

export const OperationPerDeviceSchema = Type.Object(
  {
    claim: Type.Optional(PartnerClaimSchema),
    result: Type.Optional(PerDeviceStatusInBatchSchema),
    unclaim: Type.Optional(PartnerUnclaimSchema),
    updateMetadata: Type.Optional(UpdateMetadataArgumentsSchema),
  },
  {
    ref: 'OperationPerDevice',
    description:
      'A task for each device in the operation. Corresponds to each device change in the request.',
  },
)

export type OperationPerDevice = Static<typeof OperationPerDeviceSchema>

export const DevicesLongRunningOperationResponseSchema = Type.Object(
  {
    perDeviceStatus: Type.Optional(
      Type.Array(OperationPerDeviceSchema, {
        description:
          'The processing status for each device in the operation. One `PerDeviceStatus` per device. The list order matches the items in the original request.',
      }),
    ),
    successCount: Type.Optional(
      Type.Integer({
        description:
          'A summary of how many items in the operation the server processed successfully. Updated as the operation progresses.',
      }),
    ),
  },
  {
    ref: 'DevicesLongRunningOperationResponse',
    description:
      'Tracks the status of a long-running operation to claim, unclaim, or attach metadata to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  },
)

export type DevicesLongRunningOperationResponse = Static<
  typeof DevicesLongRunningOperationResponseSchema
>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FindDevicesByDeviceIdentifierRequestSchema = Type.Object(
  {
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
    limit: Type.Optional(
      Type.String({
        description:
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({ description: 'A token specifying which result page to return.' }),
    ),
  },
  { ref: 'FindDevicesByDeviceIdentifierRequest', description: 'Request to find devices.' },
)

export type FindDevicesByDeviceIdentifierRequest = Static<
  typeof FindDevicesByDeviceIdentifierRequestSchema
>

export const FindDevicesByDeviceIdentifierResponseSchema = Type.Object(
  {
    devices: Type.Optional(Type.Array(DeviceSchema, { description: 'Found devices.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  {
    ref: 'FindDevicesByDeviceIdentifierResponse',
    description: 'Response containing found devices.',
  },
)

export type FindDevicesByDeviceIdentifierResponse = Static<
  typeof FindDevicesByDeviceIdentifierResponseSchema
>

export const FindDevicesByOwnerRequestSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of customer IDs to search for.' }),
    ),
    googleWorkspaceCustomerId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of IDs of Google Workspace accounts to search for.',
      }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({ description: 'A token specifying which result page to return.' }),
    ),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('SECTION_TYPE_SIM_LOCK'),
          Type.Literal('SECTION_TYPE_ZERO_TOUCH'),
        ],
        { description: "Required. The section type of the device's provisioning record." },
      ),
    ),
  },
  { ref: 'FindDevicesByOwnerRequest', description: 'Request to find devices by customers.' },
)

export type FindDevicesByOwnerRequest = Static<typeof FindDevicesByOwnerRequestSchema>

export const FindDevicesByOwnerResponseSchema = Type.Object(
  {
    devices: Type.Optional(Type.Array(DeviceSchema, { description: "The customer's devices." })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  { ref: 'FindDevicesByOwnerResponse', description: 'Response containing found devices.' },
)

export type FindDevicesByOwnerResponse = Static<typeof FindDevicesByOwnerResponseSchema>

export const ListCustomersResponseSchema = Type.Object(
  {
    customers: Type.Optional(
      Type.Array(CompanySchema, {
        description: 'List of customers related to this reseller partner.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  {
    ref: 'ListCustomersResponse',
    description: 'Response message of all customers related to this partner.',
  },
)

export type ListCustomersResponse = Static<typeof ListCustomersResponseSchema>

export const ListVendorCustomersResponseSchema = Type.Object(
  {
    customers: Type.Optional(
      Type.Array(CompanySchema, { description: 'List of customers of the vendor.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  {
    ref: 'ListVendorCustomersResponse',
    description: 'Response message to list customers of the vendor.',
  },
)

export type ListVendorCustomersResponse = Static<typeof ListVendorCustomersResponseSchema>

export const ListVendorsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
    vendors: Type.Optional(
      Type.Array(CompanySchema, {
        description:
          'List of vendors of the reseller partner. Fields `name`, `companyId` and `companyName` are populated to the Company object.',
      }),
    ),
  },
  { ref: 'ListVendorsResponse', description: 'Response message to list vendors of the partner.' },
)

export type ListVendorsResponse = Static<typeof ListVendorsResponseSchema>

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
            'This field will contain a `DevicesLongRunningOperationMetadata` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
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
            'This field will contain a `DevicesLongRunningOperationResponse` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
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

export const UnclaimDeviceRequestSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({ description: 'Required. The device ID returned by `ClaimDevice`.' }),
    ),
    deviceIdentifier: Type.Optional(DeviceIdentifierSchema),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('SECTION_TYPE_SIM_LOCK'),
          Type.Literal('SECTION_TYPE_ZERO_TOUCH'),
        ],
        { description: "Required. The section type of the device's provisioning record." },
      ),
    ),
    vacationModeDays: Type.Optional(
      Type.Integer({
        description:
          'The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
      }),
    ),
    vacationModeExpireTime: Type.Optional(
      Type.String({ description: 'The expiration time of the vacation unlock.' }),
    ),
  },
  { ref: 'UnclaimDeviceRequest', description: 'Request message to unclaim a device.' },
)

export type UnclaimDeviceRequest = Static<typeof UnclaimDeviceRequestSchema>

export const UnclaimDevicesRequestSchema = Type.Object(
  {
    unclaims: Type.Optional(
      Type.Array(PartnerUnclaimSchema, {
        description: 'Required. The list of devices to unclaim.',
      }),
    ),
  },
  {
    ref: 'UnclaimDevicesRequest',
    description: 'Request to unclaim devices asynchronously in batch.',
  },
)

export type UnclaimDevicesRequest = Static<typeof UnclaimDevicesRequestSchema>

export const UpdateDeviceMetadataInBatchRequestSchema = Type.Object(
  {
    updates: Type.Optional(
      Type.Array(UpdateMetadataArgumentsSchema, {
        description: 'Required. The list of metadata updates.',
      }),
    ),
  },
  {
    ref: 'UpdateDeviceMetadataInBatchRequest',
    description: 'Request to update device metadata in batch.',
  },
)

export type UpdateDeviceMetadataInBatchRequest = Static<
  typeof UpdateDeviceMetadataInBatchRequestSchema
>

export const UpdateDeviceMetadataRequestSchema = Type.Object(
  { deviceMetadata: Type.Optional(DeviceMetadataSchema) },
  { ref: 'UpdateDeviceMetadataRequest', description: 'Request to set metadata for a device.' },
)

export type UpdateDeviceMetadataRequest = Static<typeof UpdateDeviceMetadataRequestSchema>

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
