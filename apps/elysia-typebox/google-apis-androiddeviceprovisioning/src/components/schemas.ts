import { t } from 'elysia'

export const DeviceIdentifierSchema = t.Object(
  {
    chromeOsAttestedDeviceId: t.Optional(
      t.String({
        description:
          'An identifier provided by OEMs, carried through the production and sales process. Only applicable to Chrome OS devices.',
      }),
    ),
    deviceType: t.Optional(
      t.UnionEnum(['DEVICE_TYPE_UNSPECIFIED', 'DEVICE_TYPE_ANDROID', 'DEVICE_TYPE_CHROME_OS'], {
        description: 'The type of the device',
        default: undefined,
      }),
    ),
    imei: t.Optional(t.String({ description: 'The device’s IMEI number. Validated on input.' })),
    manufacturer: t.Optional(
      t.String({
        description:
          "The device manufacturer’s name. Matches the device's built-in value returned from `android.os.Build.MANUFACTURER`. Allowed values are listed in [Android manufacturers](/zero-touch/resources/manufacturer-names#manufacturers-names).",
      }),
    ),
    meid: t.Optional(t.String({ description: 'The device’s MEID number.' })),
    model: t.Optional(
      t.String({
        description:
          "The device model's name. Allowed values are listed in [Android models](/zero-touch/resources/manufacturer-names#model-names) and [Chrome OS models](https://support.google.com/chrome/a/answer/10130175#identify_compatible).",
      }),
    ),
    serialNumber: t.Optional(
      t.String({
        description:
          "The manufacturer's serial number for the device. This value might not be unique across different device models.",
      }),
    ),
  },
  {
    description:
      'Encapsulates hardware and product IDs to identify a manufactured device. To understand requirements on identifier sets, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
  },
)

export const DeviceMetadataSchema = t.Object(
  {
    entries: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Metadata entries recorded as key-value pairs.',
      }),
    ),
  },
  {
    description:
      'Metadata entries that can be attached to a `Device`. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
  },
)

export const ClaimDeviceRequestSchema = t.Object(
  {
    customerId: t.Optional(
      t.String({ description: 'The ID of the customer for whom the device is being claimed.' }),
    ),
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
    deviceMetadata: t.Optional(DeviceMetadataSchema),
    googleWorkspaceCustomerId: t.Optional(
      t.String({ description: 'The Google Workspace customer ID.' }),
    ),
    preProvisioningToken: t.Optional(
      t.String({ description: 'Optional. Must and can only be set for Chrome OS devices.' }),
    ),
    sectionType: t.Optional(
      t.UnionEnum(
        ['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'],
        {
          description: "Required. The section type of the device's provisioning record.",
          default: undefined,
        },
      ),
    ),
    simlockProfileId: t.Optional(
      t.String({
        description:
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
      }),
    ),
  },
  { description: 'Request message to claim a device on behalf of a customer.' },
)

export const ClaimDeviceResponseSchema = t.Object(
  {
    deviceId: t.Optional(t.String({ description: 'The device ID of the claimed device.' })),
    deviceName: t.Optional(
      t.String({
        description:
          'The resource name of the device in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`.',
      }),
    ),
  },
  { description: 'Response message containing device id of the claim.' },
)

export const PartnerClaimSchema = t.Object(
  {
    customerId: t.Optional(
      t.String({ description: 'The ID of the customer for whom the device is being claimed.' }),
    ),
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
    deviceMetadata: t.Optional(DeviceMetadataSchema),
    googleWorkspaceCustomerId: t.Optional(
      t.String({ description: 'The Google Workspace customer ID.' }),
    ),
    preProvisioningToken: t.Optional(
      t.String({ description: 'Optional. Must and can only be set for Chrome OS devices.' }),
    ),
    sectionType: t.Optional(
      t.UnionEnum(
        ['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'],
        {
          description: "Required. The section type of the device's provisioning record.",
          default: undefined,
        },
      ),
    ),
    simlockProfileId: t.Optional(
      t.String({
        description:
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
      }),
    ),
  },
  { description: 'Identifies one claim request.' },
)

export const ClaimDevicesRequestSchema = t.Object(
  {
    claims: t.Optional(
      t.Array(PartnerClaimSchema, { description: 'Required. A list of device claims.' }),
    ),
  },
  {
    description:
      "Request to claim devices asynchronously in batch. Claiming a device adds the device to zero-touch enrollment and shows the device in the customer's view of the portal.",
  },
)

export const GoogleWorkspaceAccountSchema = t.Object(
  {
    customerId: t.Optional(t.String({ description: 'Required. The customer ID.' })),
    preProvisioningTokens: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The pre-provisioning tokens previously used to claim devices.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A Google Workspace customer.' },
)

export const CompanySchema = t.Object(
  {
    adminEmails: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. Email address of customer's users in the admin role. Each email address must be associated with a Google Account.",
      }),
    ),
    companyId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID of the company. Assigned by the server.',
        readOnly: true,
      }),
    ),
    companyName: t.Optional(
      t.String({
        description:
          "Required. The name of the company. For example _XYZ Corp_. Displayed to the company's employees in the zero-touch enrollment portal.",
      }),
    ),
    googleWorkspaceAccount: t.ReadonlyOptional(GoogleWorkspaceAccountSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'Input only. The preferred locale of the customer represented as a BCP47 language code. This field is validated on input and requests containing unsupported language codes will be rejected. Supported language codes: Arabic (ar) Chinese (Hong Kong) (zh-HK) Chinese (Simplified) (zh-CN) Chinese (Traditional) (zh-TW) Czech (cs) Danish (da) Dutch (nl) English (UK) (en-GB) English (US) (en-US) Filipino (fil) Finnish (fi) French (fr) German (de) Hebrew (iw) Hindi (hi) Hungarian (hu) Indonesian (id) Italian (it) Japanese (ja) Korean (ko) Norwegian (Bokmal) (no) Polish (pl) Portuguese (Brazil) (pt-BR) Portuguese (Portugal) (pt-PT) Russian (ru) Spanish (es) Spanish (Latin America) (es-419) Swedish (sv) Thai (th) Turkish (tr) Ukrainian (uk) Vietnamese (vi)',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The API resource name of the company. The resource name is one of the following formats: * `partners/[PARTNER_ID]/customers/[CUSTOMER_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]/customers/[CUSTOMER_ID]` Assigned by the server.',
        readOnly: true,
      }),
    ),
    ownerEmails: t.Optional(
      t.Array(t.String(), {
        description:
          "Required. Input only. Email address of customer's users in the owner role. At least one `owner_email` is required. Owners share the same access as admins but can also add, delete, and edit your organization's portal users.",
      }),
    ),
    skipWelcomeEmail: t.Optional(
      t.Boolean({
        description:
          'Input only. If set to true, welcome email will not be sent to the customer. It is recommended to skip the welcome email if devices will be claimed with additional DEVICE_PROTECTION service, as the customer will receive separate emails at device claim time. This field is ignored if this is not a Zero-touch customer.',
      }),
    ),
    termsStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'TERMS_STATUS_UNSPECIFIED',
          'TERMS_STATUS_NOT_ACCEPTED',
          'TERMS_STATUS_ACCEPTED',
          'TERMS_STATUS_STALE',
        ],
        {
          description:
            'Output only. Whether any user from the company has accepted the latest Terms of Service (ToS). See TermsStatus.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A reseller, vendor, or customer in the zero-touch reseller and customer APIs.' },
)

export const ConfigurationSchema = t.Object(
  {
    companyName: t.Optional(
      t.String({
        description:
          'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
      }),
    ),
    configurationId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID of the configuration. Assigned by the server.',
        readOnly: true,
      }),
    ),
    configurationName: t.Optional(
      t.String({
        description:
          "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
      }),
    ),
    contactEmail: t.Optional(
      t.String({
        description:
          'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
      }),
    ),
    contactPhone: t.Optional(
      t.String({
        description:
          'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
      }),
    ),
    customMessage: t.Optional(
      t.String({
        description:
          'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
      }),
    ),
    dpcExtras: t.Optional(
      t.String({
        description: 'The JSON-formatted EMM provisioning extras that are passed to the DPC.',
      }),
    ),
    dpcResourcePath: t.Optional(
      t.String({
        description:
          'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
      }),
    ),
    isDefault: t.Optional(
      t.Boolean({
        description:
          "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`. Assigned by the server.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "A configuration collects the provisioning options for Android devices. Each configuration combines the following: * The EMM device policy controller (DPC) installed on the devices. * EMM policies enforced on the devices. * Metadata displayed on the device to help users during setup. Customers can add as many configurations as they need. However, zero-touch enrollment works best when a customer sets a default configuration that's applied to any new devices the organization purchases.",
  },
)

export const CreateCustomerRequestSchema = t.Object(
  { customer: t.Optional(CompanySchema) },
  { description: 'Request message to create a customer.' },
)

export const DeviceReferenceSchema = t.Object(
  {
    deviceId: t.Optional(t.String({ description: 'The ID of the device.' })),
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
  },
  {
    description:
      "A `DeviceReference` is an API abstraction that lets you supply a _device_ argument to a method using one of the following identifier types: * A numeric API resource ID. * Real-world hardware IDs, such as IMEI number, belonging to the manufactured device. Methods that operate on devices take a `DeviceReference` as a parameter type because it's more flexible for the caller. To learn more about device identifiers, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).",
  },
)

export const CustomerApplyConfigurationRequestSchema = t.Object(
  {
    configuration: t.Optional(
      t.String({
        description:
          'Required. The configuration applied to the device in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`.',
      }),
    ),
    device: t.Optional(DeviceReferenceSchema),
  },
  { description: 'Request message for customer to assign a configuration to device.' },
)

export const CustomerListConfigurationsResponseSchema = t.Object(
  {
    configurations: t.Optional(
      t.Array(ConfigurationSchema, { description: 'The configurations.' }),
    ),
  },
  { description: "Response message of customer's listing configuration." },
)

export const CustomerListCustomersResponseSchema = t.Object(
  {
    customers: t.Optional(
      t.Array(CompanySchema, {
        description: 'The customer accounts the calling user is a member of.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
  },
  { description: 'Response message for listing my customers.' },
)

export const DeviceClaimSchema = t.Object(
  {
    additionalService: t.Optional(
      t.UnionEnum(['ADDITIONAL_SERVICE_UNSPECIFIED', 'DEVICE_PROTECTION'], {
        description: 'The Additional service registered for the device.',
        default: undefined,
      }),
    ),
    googleWorkspaceCustomerId: t.Optional(
      t.String({
        description: 'The ID of the Google Workspace account that owns the Chrome OS device.',
      }),
    ),
    ownerCompanyId: t.Optional(
      t.String({ description: 'The ID of the Customer that purchased the device.' }),
    ),
    resellerId: t.Optional(
      t.String({ description: 'The ID of the reseller that claimed the device.' }),
    ),
    sectionType: t.ReadonlyOptional(
      t.UnionEnum(
        ['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'],
        {
          description: 'Output only. The type of claim made on the device.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    vacationModeExpireTime: t.Optional(
      t.String({
        description:
          "The timestamp when the device will exit ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
      }),
    ),
    vacationModeStartTime: t.Optional(
      t.String({
        description:
          "The timestamp when the device was put into ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
      }),
    ),
  },
  {
    description:
      'A record of a device claimed by a reseller for a customer. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. To learn more, read [Claim devices for customers](/zero-touch/guides/how-it-works#claim).',
  },
)

export const DeviceSchema = t.Object(
  {
    claims: t.ReadonlyOptional(
      t.Array(DeviceClaimSchema, {
        description:
          'Output only. The provisioning claims for a device. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. Call `partners.devices.unclaim` or `partners.devices.unclaimAsync` to remove the device from zero-touch enrollment.',
        readOnly: true,
      }),
    ),
    configuration: t.Optional(t.String({ description: 'Not available to resellers.' })),
    deviceId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID of the device. Assigned by the server.',
        readOnly: true,
      }),
    ),
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
    deviceMetadata: t.Optional(DeviceMetadataSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The API resource name in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`. Assigned by the server.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An Android or Chrome OS device registered for zero-touch enrollment.' },
)

export const CustomerListDevicesResponseSchema = t.Object(
  {
    devices: t.Optional(t.Array(DeviceSchema, { description: "The customer's devices." })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
  },
  { description: "Response message of customer's liting devices." },
)

export const DpcSchema = t.Object(
  {
    dpcName: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The title of the DPC app in Google Play. For example, _Google Apps Device Policy_. Useful in an application's user interface.",
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/dpcs/[DPC_ID]`. Assigned by the server. To maintain a reference to a DPC across customer accounts, persist and match the last path component (`DPC_ID`).',
        readOnly: true,
      }),
    ),
    packageName: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The DPC's Android application ID that looks like a Java package name. Zero-touch enrollment installs the DPC app onto a device using this identifier.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "An EMM's DPC ([device policy controller](http://developer.android.com/work/dpc/build-dpc.html)). Zero-touch enrollment installs a DPC (listed in the `Configuration`) on a device to maintain the customer's mobile policies. All the DPCs listed by the API support zero-touch enrollment and are available in Google Play.",
  },
)

export const CustomerListDpcsResponseSchema = t.Object(
  {
    dpcs: t.Optional(
      t.Array(DpcSchema, {
        description:
          'The list of DPCs available to the customer that support zero-touch enrollment.',
      }),
    ),
  },
  { description: "Response message of customer's listing DPCs." },
)

export const CustomerRemoveConfigurationRequestSchema = t.Object(
  { device: t.Optional(DeviceReferenceSchema) },
  { description: 'Request message for customer to remove the configuration from device.' },
)

export const CustomerUnclaimDeviceRequestSchema = t.Object(
  { device: t.Optional(DeviceReferenceSchema) },
  { description: 'Request message for customer to unclaim a device.' },
)

export const DevicesLongRunningOperationMetadataSchema = t.Object(
  {
    devicesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The number of metadata updates in the operation. This might be different from the number of updates in the request if the API can't parse some of the updates.",
      }),
    ),
    processingStatus: t.Optional(
      t.UnionEnum(
        [
          'BATCH_PROCESS_STATUS_UNSPECIFIED',
          'BATCH_PROCESS_PENDING',
          'BATCH_PROCESS_IN_PROGRESS',
          'BATCH_PROCESS_PROCESSED',
        ],
        { description: 'The processing status of the operation.', default: undefined },
      ),
    ),
    progress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The processing progress of the operation. Measured as a number from 0 to 100. A value of 10O doesn't always mean the operation completed—check for the inclusion of a `done` field.",
      }),
    ),
  },
  {
    description:
      'Tracks the status of a long-running operation to asynchronously update a batch of reseller metadata attached to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  },
)

export const PerDeviceStatusInBatchSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({ description: 'If processing succeeds, the device ID of the device.' }),
    ),
    errorIdentifier: t.Optional(t.String({ description: 'If processing fails, the error type.' })),
    errorMessage: t.Optional(
      t.String({
        description: 'If processing fails, a developer message explaining what went wrong.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'SINGLE_DEVICE_STATUS_UNSPECIFIED',
          'SINGLE_DEVICE_STATUS_UNKNOWN_ERROR',
          'SINGLE_DEVICE_STATUS_OTHER_ERROR',
          'SINGLE_DEVICE_STATUS_SUCCESS',
          'SINGLE_DEVICE_STATUS_PERMISSION_DENIED',
          'SINGLE_DEVICE_STATUS_INVALID_DEVICE_IDENTIFIER',
          'SINGLE_DEVICE_STATUS_INVALID_SECTION_TYPE',
          'SINGLE_DEVICE_STATUS_SECTION_NOT_YOURS',
          'SINGLE_DEVICE_STATUS_INVALID_TOKEN',
          'SINGLE_DEVICE_STATUS_REVOKED_TOKEN',
        ],
        { description: 'The result status of the device after processing.', default: undefined },
      ),
    ),
  },
  { description: 'Captures the processing status for each device in the operation.' },
)

export const PartnerUnclaimSchema = t.Object(
  {
    deviceId: t.Optional(t.String({ description: 'Required. Device ID of the device.' })),
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
    sectionType: t.Optional(
      t.UnionEnum(
        ['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'],
        {
          description: "Required. The section type of the device's provisioning record.",
          default: undefined,
        },
      ),
    ),
    vacationModeDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
      }),
    ),
    vacationModeExpireTime: t.Optional(
      t.String({ description: 'Optional. The expiration time of the vacation unlock.' }),
    ),
  },
  { description: 'Identifies one unclaim request.' },
)

export const UpdateMetadataArgumentsSchema = t.Object(
  {
    deviceId: t.Optional(t.String({ description: 'Required. Device ID of the device.' })),
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
    deviceMetadata: t.Optional(DeviceMetadataSchema),
  },
  { description: 'Identifies metadata updates to one device.' },
)

export const OperationPerDeviceSchema = t.Object(
  {
    claim: t.Optional(PartnerClaimSchema),
    result: t.Optional(PerDeviceStatusInBatchSchema),
    unclaim: t.Optional(PartnerUnclaimSchema),
    updateMetadata: t.Optional(UpdateMetadataArgumentsSchema),
  },
  {
    description:
      'A task for each device in the operation. Corresponds to each device change in the request.',
  },
)

export const DevicesLongRunningOperationResponseSchema = t.Object(
  {
    perDeviceStatus: t.Optional(
      t.Array(OperationPerDeviceSchema, {
        description:
          'The processing status for each device in the operation. One `PerDeviceStatus` per device. The list order matches the items in the original request.',
      }),
    ),
    successCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A summary of how many items in the operation the server processed successfully. Updated as the operation progresses.',
      }),
    ),
  },
  {
    description:
      'Tracks the status of a long-running operation to claim, unclaim, or attach metadata to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FindDevicesByDeviceIdentifierRequestSchema = t.Object(
  {
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
    limit: t.Optional(
      t.String({
        description:
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
      }),
    ),
    pageToken: t.Optional(
      t.String({ description: 'A token specifying which result page to return.' }),
    ),
  },
  { description: 'Request to find devices.' },
)

export const FindDevicesByDeviceIdentifierResponseSchema = t.Object(
  {
    devices: t.Optional(t.Array(DeviceSchema, { description: 'Found devices.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  { description: 'Response containing found devices.' },
)

export const FindDevicesByOwnerRequestSchema = t.Object(
  {
    customerId: t.Optional(
      t.Array(t.String(), { description: 'The list of customer IDs to search for.' }),
    ),
    googleWorkspaceCustomerId: t.Optional(
      t.Array(t.String(), {
        description: 'The list of IDs of Google Workspace accounts to search for.',
      }),
    ),
    limit: t.Optional(
      t.String({
        description:
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
      }),
    ),
    pageToken: t.Optional(
      t.String({ description: 'A token specifying which result page to return.' }),
    ),
    sectionType: t.Optional(
      t.UnionEnum(
        ['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'],
        {
          description: "Required. The section type of the device's provisioning record.",
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Request to find devices by customers.' },
)

export const FindDevicesByOwnerResponseSchema = t.Object(
  {
    devices: t.Optional(t.Array(DeviceSchema, { description: "The customer's devices." })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  { description: 'Response containing found devices.' },
)

export const ListCustomersResponseSchema = t.Object(
  {
    customers: t.Optional(
      t.Array(CompanySchema, {
        description: 'List of customers related to this reseller partner.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  { description: 'Response message of all customers related to this partner.' },
)

export const ListVendorCustomersResponseSchema = t.Object(
  {
    customers: t.Optional(
      t.Array(CompanySchema, { description: 'List of customers of the vendor.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
  },
  { description: 'Response message to list customers of the vendor.' },
)

export const ListVendorsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total count of items in the list irrespective of pagination.',
      }),
    ),
    vendors: t.Optional(
      t.Array(CompanySchema, {
        description:
          'List of vendors of the reseller partner. Fields `name`, `companyId` and `companyName` are populated to the Company object.',
      }),
    ),
  },
  { description: 'Response message to list vendors of the partner.' },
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
          'This field will contain a `DevicesLongRunningOperationMetadata` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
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
          'This field will contain a `DevicesLongRunningOperationResponse` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const UnclaimDeviceRequestSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({ description: 'Required. The device ID returned by `ClaimDevice`.' }),
    ),
    deviceIdentifier: t.Optional(DeviceIdentifierSchema),
    sectionType: t.Optional(
      t.UnionEnum(
        ['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'],
        {
          description: "Required. The section type of the device's provisioning record.",
          default: undefined,
        },
      ),
    ),
    vacationModeDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
      }),
    ),
    vacationModeExpireTime: t.Optional(
      t.String({ description: 'The expiration time of the vacation unlock.' }),
    ),
  },
  { description: 'Request message to unclaim a device.' },
)

export const UnclaimDevicesRequestSchema = t.Object(
  {
    unclaims: t.Optional(
      t.Array(PartnerUnclaimSchema, { description: 'Required. The list of devices to unclaim.' }),
    ),
  },
  { description: 'Request to unclaim devices asynchronously in batch.' },
)

export const UpdateDeviceMetadataInBatchRequestSchema = t.Object(
  {
    updates: t.Optional(
      t.Array(UpdateMetadataArgumentsSchema, {
        description: 'Required. The list of metadata updates.',
      }),
    ),
  },
  { description: 'Request to update device metadata in batch.' },
)

export const UpdateDeviceMetadataRequestSchema = t.Object(
  { deviceMetadata: t.Optional(DeviceMetadataSchema) },
  { description: 'Request to set metadata for a device.' },
)
