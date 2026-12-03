import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeviceIdentifierSchema = type({
  'chromeOsAttestedDeviceId?': type('string').describe(
    'An identifier provided by OEMs, carried through the production and sales process. Only applicable to Chrome OS devices.',
  ),
  'deviceType?': type(
    "'DEVICE_TYPE_UNSPECIFIED' | 'DEVICE_TYPE_ANDROID' | 'DEVICE_TYPE_CHROME_OS'",
  ).describe('The type of the device'),
  'imei?': type('string').describe('The device’s IMEI number. Validated on input.'),
  'manufacturer?': type('string').describe(
    "The device manufacturer’s name. Matches the device's built-in value returned from `android.os.Build.MANUFACTURER`. Allowed values are listed in [Android manufacturers](/zero-touch/resources/manufacturer-names#manufacturers-names).",
  ),
  'meid?': type('string').describe('The device’s MEID number.'),
  'model?': type('string').describe(
    "The device model's name. Allowed values are listed in [Android models](/zero-touch/resources/manufacturer-names#model-names) and [Chrome OS models](https://support.google.com/chrome/a/answer/10130175#identify_compatible).",
  ),
  'serialNumber?': type('string').describe(
    "The manufacturer's serial number for the device. This value might not be unique across different device models.",
  ),
}).describe(
  'Encapsulates hardware and product IDs to identify a manufactured device. To understand requirements on identifier sets, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
)

export type DeviceIdentifier = typeof DeviceIdentifierSchema.infer

export const DeviceMetadataSchema = type({
  'entries?': type({ '[string]': 'string' }).describe(
    'Metadata entries recorded as key-value pairs.',
  ),
}).describe(
  'Metadata entries that can be attached to a `Device`. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
)

export type DeviceMetadata = typeof DeviceMetadataSchema.infer

export const ClaimDeviceRequestSchema = type({
  'customerId?': type('string').describe(
    'The ID of the customer for whom the device is being claimed.',
  ),
  'deviceIdentifier?': DeviceIdentifierSchema.describe(
    'Required. Required. The device identifier of the device to claim.',
  ),
  'deviceMetadata?': DeviceMetadataSchema.describe(
    'Optional. The metadata to attach to the device.',
  ),
  'googleWorkspaceCustomerId?': type('string').describe('The Google Workspace customer ID.'),
  'preProvisioningToken?': type('string').describe(
    'Optional. Must and can only be set for Chrome OS devices.',
  ),
  'sectionType?': type(
    "'SECTION_TYPE_UNSPECIFIED' | 'SECTION_TYPE_SIM_LOCK' | 'SECTION_TYPE_ZERO_TOUCH'",
  ).describe("Required. The section type of the device's provisioning record."),
  'simlockProfileId?': type('string').describe(
    'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
  ),
}).describe('Request message to claim a device on behalf of a customer.')

export type ClaimDeviceRequest = typeof ClaimDeviceRequestSchema.infer

export const ClaimDeviceResponseSchema = type({
  'deviceId?': type('string').describe('The device ID of the claimed device.'),
  'deviceName?': type('string').describe(
    'The resource name of the device in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`.',
  ),
}).describe('Response message containing device id of the claim.')

export type ClaimDeviceResponse = typeof ClaimDeviceResponseSchema.infer

export const PartnerClaimSchema = type({
  'customerId?': type('string').describe(
    'The ID of the customer for whom the device is being claimed.',
  ),
  'deviceIdentifier?': DeviceIdentifierSchema.describe(
    'Required. Required. Device identifier of the device.',
  ),
  'deviceMetadata?': DeviceMetadataSchema.describe(
    'Required. The metadata to attach to the device at claim.',
  ),
  'googleWorkspaceCustomerId?': type('string').describe('The Google Workspace customer ID.'),
  'preProvisioningToken?': type('string').describe(
    'Optional. Must and can only be set for Chrome OS devices.',
  ),
  'sectionType?': type(
    "'SECTION_TYPE_UNSPECIFIED' | 'SECTION_TYPE_SIM_LOCK' | 'SECTION_TYPE_ZERO_TOUCH'",
  ).describe("Required. The section type of the device's provisioning record."),
  'simlockProfileId?': type('string').describe(
    'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
  ),
}).describe('Identifies one claim request.')

export type PartnerClaim = typeof PartnerClaimSchema.infer

export const ClaimDevicesRequestSchema = type({
  'claims?': type(PartnerClaimSchema).array().describe('Required. A list of device claims.'),
}).describe(
  "Request to claim devices asynchronously in batch. Claiming a device adds the device to zero-touch enrollment and shows the device in the customer's view of the portal.",
)

export type ClaimDevicesRequest = typeof ClaimDevicesRequestSchema.infer

export const GoogleWorkspaceAccountSchema = type({
  'customerId?': type('string').describe('Required. The customer ID.'),
  'preProvisioningTokens?': type('string[]').describe(
    'Output only. The pre-provisioning tokens previously used to claim devices.',
  ),
}).describe('A Google Workspace customer.')

export type GoogleWorkspaceAccount = typeof GoogleWorkspaceAccountSchema.infer

export const CompanySchema = type({
  'adminEmails?': type('string[]').describe(
    "Optional. Email address of customer's users in the admin role. Each email address must be associated with a Google Account.",
  ),
  'companyId?': type('string').describe(
    'Output only. The ID of the company. Assigned by the server.',
  ),
  'companyName?': type('string').describe(
    "Required. The name of the company. For example _XYZ Corp_. Displayed to the company's employees in the zero-touch enrollment portal.",
  ),
  'googleWorkspaceAccount?': GoogleWorkspaceAccountSchema.describe(
    'Output only. The Google Workspace account associated with this customer. Only used for customer Companies.',
  ),
  'languageCode?': type('string').describe(
    'Input only. The preferred locale of the customer represented as a BCP47 language code. This field is validated on input and requests containing unsupported language codes will be rejected. Supported language codes: Arabic (ar) Chinese (Hong Kong) (zh-HK) Chinese (Simplified) (zh-CN) Chinese (Traditional) (zh-TW) Czech (cs) Danish (da) Dutch (nl) English (UK) (en-GB) English (US) (en-US) Filipino (fil) Finnish (fi) French (fr) German (de) Hebrew (iw) Hindi (hi) Hungarian (hu) Indonesian (id) Italian (it) Japanese (ja) Korean (ko) Norwegian (Bokmal) (no) Polish (pl) Portuguese (Brazil) (pt-BR) Portuguese (Portugal) (pt-PT) Russian (ru) Spanish (es) Spanish (Latin America) (es-419) Swedish (sv) Thai (th) Turkish (tr) Ukrainian (uk) Vietnamese (vi)',
  ),
  'name?': type('string').describe(
    'Output only. The API resource name of the company. The resource name is one of the following formats: * `partners/[PARTNER_ID]/customers/[CUSTOMER_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]/customers/[CUSTOMER_ID]` Assigned by the server.',
  ),
  'ownerEmails?': type('string[]').describe(
    "Required. Input only. Email address of customer's users in the owner role. At least one `owner_email` is required. Owners share the same access as admins but can also add, delete, and edit your organization's portal users.",
  ),
  'skipWelcomeEmail?': type('boolean').describe(
    'Input only. If set to true, welcome email will not be sent to the customer. It is recommended to skip the welcome email if devices will be claimed with additional DEVICE_PROTECTION service, as the customer will receive separate emails at device claim time. This field is ignored if this is not a Zero-touch customer.',
  ),
  'termsStatus?': type(
    "'TERMS_STATUS_UNSPECIFIED' | 'TERMS_STATUS_NOT_ACCEPTED' | 'TERMS_STATUS_ACCEPTED' | 'TERMS_STATUS_STALE'",
  ).describe(
    'Output only. Whether any user from the company has accepted the latest Terms of Service (ToS). See TermsStatus.',
  ),
}).describe('A reseller, vendor, or customer in the zero-touch reseller and customer APIs.')

export type Company = typeof CompanySchema.infer

export const ConfigurationSchema = type({
  'companyName?': type('string').describe(
    'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
  ),
  'configurationId?': type('string').describe(
    'Output only. The ID of the configuration. Assigned by the server.',
  ),
  'configurationName?': type('string').describe(
    "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
  ),
  'contactEmail?': type('string').describe(
    'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
  ),
  'contactPhone?': type('string').describe(
    'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
  ),
  'customMessage?': type('string').describe(
    'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
  ),
  'dpcExtras?': type('string').describe(
    'The JSON-formatted EMM provisioning extras that are passed to the DPC.',
  ),
  'dpcResourcePath?': type('string').describe(
    'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
  ),
  'isDefault?': type('boolean').describe(
    "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
  ),
  'name?': type('string').describe(
    'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`. Assigned by the server.',
  ),
}).describe(
  "A configuration collects the provisioning options for Android devices. Each configuration combines the following: * The EMM device policy controller (DPC) installed on the devices. * EMM policies enforced on the devices. * Metadata displayed on the device to help users during setup. Customers can add as many configurations as they need. However, zero-touch enrollment works best when a customer sets a default configuration that's applied to any new devices the organization purchases.",
)

export type Configuration = typeof ConfigurationSchema.infer

export const CreateCustomerRequestSchema = type({
  'customer?': CompanySchema.describe(
    "Required. The company data to populate the new customer. Must contain a value for `companyName` and at least one `owner_email` that's associated with a Google Account. The values for `companyId` and `name` must be empty.",
  ),
}).describe('Request message to create a customer.')

export type CreateCustomerRequest = typeof CreateCustomerRequestSchema.infer

export const DeviceReferenceSchema = type({
  'deviceId?': type('string').describe('The ID of the device.'),
  'deviceIdentifier?': DeviceIdentifierSchema.describe('The hardware IDs of the device.'),
}).describe(
  "A `DeviceReference` is an API abstraction that lets you supply a _device_ argument to a method using one of the following identifier types: * A numeric API resource ID. * Real-world hardware IDs, such as IMEI number, belonging to the manufactured device. Methods that operate on devices take a `DeviceReference` as a parameter type because it's more flexible for the caller. To learn more about device identifiers, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).",
)

export type DeviceReference = typeof DeviceReferenceSchema.infer

export const CustomerApplyConfigurationRequestSchema = type({
  'configuration?': type('string').describe(
    'Required. The configuration applied to the device in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`.',
  ),
  'device?': DeviceReferenceSchema.describe(
    'Required. The device the configuration is applied to. There are custom validations in ApplyConfigurationRequestValidator',
  ),
}).describe('Request message for customer to assign a configuration to device.')

export type CustomerApplyConfigurationRequest = typeof CustomerApplyConfigurationRequestSchema.infer

export const CustomerListConfigurationsResponseSchema = type({
  'configurations?': type(ConfigurationSchema).array().describe('The configurations.'),
}).describe("Response message of customer's listing configuration.")

export type CustomerListConfigurationsResponse =
  typeof CustomerListConfigurationsResponseSchema.infer

export const CustomerListCustomersResponseSchema = type({
  'customers?': type(CompanySchema)
    .array()
    .describe('The customer accounts the calling user is a member of.'),
  'nextPageToken?': type('string').describe(
    'A token used to access the next page of results. Omitted if no further results are available.',
  ),
}).describe('Response message for listing my customers.')

export type CustomerListCustomersResponse = typeof CustomerListCustomersResponseSchema.infer

export const DeviceClaimSchema = type({
  'additionalService?': type("'ADDITIONAL_SERVICE_UNSPECIFIED' | 'DEVICE_PROTECTION'").describe(
    'The Additional service registered for the device.',
  ),
  'googleWorkspaceCustomerId?': type('string').describe(
    'The ID of the Google Workspace account that owns the Chrome OS device.',
  ),
  'ownerCompanyId?': type('string').describe('The ID of the Customer that purchased the device.'),
  'resellerId?': type('string').describe('The ID of the reseller that claimed the device.'),
  'sectionType?': type(
    "'SECTION_TYPE_UNSPECIFIED' | 'SECTION_TYPE_SIM_LOCK' | 'SECTION_TYPE_ZERO_TOUCH'",
  ).describe('Output only. The type of claim made on the device.'),
  'vacationModeExpireTime?': type('string').describe(
    "The timestamp when the device will exit ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
  ),
  'vacationModeStartTime?': type('string').describe(
    "The timestamp when the device was put into ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
  ),
}).describe(
  'A record of a device claimed by a reseller for a customer. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. To learn more, read [Claim devices for customers](/zero-touch/guides/how-it-works#claim).',
)

export type DeviceClaim = typeof DeviceClaimSchema.infer

export const DeviceSchema = type({
  'claims?': type(DeviceClaimSchema)
    .array()
    .describe(
      'Output only. The provisioning claims for a device. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. Call `partners.devices.unclaim` or `partners.devices.unclaimAsync` to remove the device from zero-touch enrollment.',
    ),
  'configuration?': type('string').describe('Not available to resellers.'),
  'deviceId?': type('string').describe(
    'Output only. The ID of the device. Assigned by the server.',
  ),
  'deviceIdentifier?': DeviceIdentifierSchema.describe(
    'The hardware IDs that identify a manufactured device. To learn more, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
  ),
  'deviceMetadata?': DeviceMetadataSchema.describe(
    'The metadata attached to the device. Structured as key-value pairs. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
  ),
  'name?': type('string').describe(
    'Output only. The API resource name in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`. Assigned by the server.',
  ),
}).describe('An Android or Chrome OS device registered for zero-touch enrollment.')

export type Device = typeof DeviceSchema.infer

export const CustomerListDevicesResponseSchema = type({
  'devices?': type(DeviceSchema).array().describe("The customer's devices."),
  'nextPageToken?': type('string').describe(
    'A token used to access the next page of results. Omitted if no further results are available.',
  ),
}).describe("Response message of customer's liting devices.")

export type CustomerListDevicesResponse = typeof CustomerListDevicesResponseSchema.infer

export const DpcSchema = type({
  'dpcName?': type('string').describe(
    "Output only. The title of the DPC app in Google Play. For example, _Google Apps Device Policy_. Useful in an application's user interface.",
  ),
  'name?': type('string').describe(
    'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/dpcs/[DPC_ID]`. Assigned by the server. To maintain a reference to a DPC across customer accounts, persist and match the last path component (`DPC_ID`).',
  ),
  'packageName?': type('string').describe(
    "Output only. The DPC's Android application ID that looks like a Java package name. Zero-touch enrollment installs the DPC app onto a device using this identifier.",
  ),
}).describe(
  "An EMM's DPC ([device policy controller](http://developer.android.com/work/dpc/build-dpc.html)). Zero-touch enrollment installs a DPC (listed in the `Configuration`) on a device to maintain the customer's mobile policies. All the DPCs listed by the API support zero-touch enrollment and are available in Google Play.",
)

export type Dpc = typeof DpcSchema.infer

export const CustomerListDpcsResponseSchema = type({
  'dpcs?': type(DpcSchema)
    .array()
    .describe('The list of DPCs available to the customer that support zero-touch enrollment.'),
}).describe("Response message of customer's listing DPCs.")

export type CustomerListDpcsResponse = typeof CustomerListDpcsResponseSchema.infer

export const CustomerRemoveConfigurationRequestSchema = type({
  'device?': DeviceReferenceSchema.describe(
    'Required. The device to remove the configuration from. There are custom validations in RemoveConfigurationRequestValidator',
  ),
}).describe('Request message for customer to remove the configuration from device.')

export type CustomerRemoveConfigurationRequest =
  typeof CustomerRemoveConfigurationRequestSchema.infer

export const CustomerUnclaimDeviceRequestSchema = type({
  'device?': DeviceReferenceSchema.describe(
    'Required. The device to unclaim. There are custom validations in UnclaimDeviceRequestValidator.',
  ),
}).describe('Request message for customer to unclaim a device.')

export type CustomerUnclaimDeviceRequest = typeof CustomerUnclaimDeviceRequestSchema.infer

export const DevicesLongRunningOperationMetadataSchema = type({
  'devicesCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The number of metadata updates in the operation. This might be different from the number of updates in the request if the API can't parse some of the updates.",
  ),
  'processingStatus?': type(
    "'BATCH_PROCESS_STATUS_UNSPECIFIED' | 'BATCH_PROCESS_PENDING' | 'BATCH_PROCESS_IN_PROGRESS' | 'BATCH_PROCESS_PROCESSED'",
  ).describe('The processing status of the operation.'),
  'progress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The processing progress of the operation. Measured as a number from 0 to 100. A value of 10O doesn't always mean the operation completed—check for the inclusion of a `done` field.",
  ),
}).describe(
  'Tracks the status of a long-running operation to asynchronously update a batch of reseller metadata attached to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
)

export type DevicesLongRunningOperationMetadata =
  typeof DevicesLongRunningOperationMetadataSchema.infer

export const PerDeviceStatusInBatchSchema = type({
  'deviceId?': type('string').describe('If processing succeeds, the device ID of the device.'),
  'errorIdentifier?': type('string').describe('If processing fails, the error type.'),
  'errorMessage?': type('string').describe(
    'If processing fails, a developer message explaining what went wrong.',
  ),
  'status?': type(
    "'SINGLE_DEVICE_STATUS_UNSPECIFIED' | 'SINGLE_DEVICE_STATUS_UNKNOWN_ERROR' | 'SINGLE_DEVICE_STATUS_OTHER_ERROR' | 'SINGLE_DEVICE_STATUS_SUCCESS' | 'SINGLE_DEVICE_STATUS_PERMISSION_DENIED' | 'SINGLE_DEVICE_STATUS_INVALID_DEVICE_IDENTIFIER' | 'SINGLE_DEVICE_STATUS_INVALID_SECTION_TYPE' | 'SINGLE_DEVICE_STATUS_SECTION_NOT_YOURS' | 'SINGLE_DEVICE_STATUS_INVALID_TOKEN' | 'SINGLE_DEVICE_STATUS_REVOKED_TOKEN'",
  ).describe('The result status of the device after processing.'),
}).describe('Captures the processing status for each device in the operation.')

export type PerDeviceStatusInBatch = typeof PerDeviceStatusInBatchSchema.infer

export const PartnerUnclaimSchema = type({
  'deviceId?': type('string').describe('Required. Device ID of the device.'),
  'deviceIdentifier?': DeviceIdentifierSchema.describe(
    'Required. Device identifier of the device.',
  ),
  'sectionType?': type(
    "'SECTION_TYPE_UNSPECIFIED' | 'SECTION_TYPE_SIM_LOCK' | 'SECTION_TYPE_ZERO_TOUCH'",
  ).describe("Required. The section type of the device's provisioning record."),
  'vacationModeDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
  ),
  'vacationModeExpireTime?': type('string').describe(
    'Optional. The expiration time of the vacation unlock.',
  ),
}).describe('Identifies one unclaim request.')

export type PartnerUnclaim = typeof PartnerUnclaimSchema.infer

export const UpdateMetadataArgumentsSchema = type({
  'deviceId?': type('string').describe('Required. Device ID of the device.'),
  'deviceIdentifier?': DeviceIdentifierSchema.describe('Required. Device identifier.'),
  'deviceMetadata?': DeviceMetadataSchema.describe('Required. The metadata to update.'),
}).describe('Identifies metadata updates to one device.')

export type UpdateMetadataArguments = typeof UpdateMetadataArgumentsSchema.infer

export const OperationPerDeviceSchema = type({
  'claim?': PartnerClaimSchema.describe(
    'A copy of the original device-claim request received by the server.',
  ),
  'result?': PerDeviceStatusInBatchSchema.describe('The processing result for each device.'),
  'unclaim?': PartnerUnclaimSchema.describe(
    'A copy of the original device-unclaim request received by the server.',
  ),
  'updateMetadata?': UpdateMetadataArgumentsSchema.describe(
    'A copy of the original metadata-update request received by the server.',
  ),
}).describe(
  'A task for each device in the operation. Corresponds to each device change in the request.',
)

export type OperationPerDevice = typeof OperationPerDeviceSchema.infer

export const DevicesLongRunningOperationResponseSchema = type({
  'perDeviceStatus?': type(OperationPerDeviceSchema)
    .array()
    .describe(
      'The processing status for each device in the operation. One `PerDeviceStatus` per device. The list order matches the items in the original request.',
    ),
  'successCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A summary of how many items in the operation the server processed successfully. Updated as the operation progresses.',
  ),
}).describe(
  'Tracks the status of a long-running operation to claim, unclaim, or attach metadata to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
)

export type DevicesLongRunningOperationResponse =
  typeof DevicesLongRunningOperationResponseSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FindDevicesByDeviceIdentifierRequestSchema = type({
  'deviceIdentifier?': DeviceIdentifierSchema.describe(
    'Required. Required. The device identifier to search for.',
  ),
  'limit?': type('string').describe(
    'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
  ),
  'pageToken?': type('string').describe('A token specifying which result page to return.'),
}).describe('Request to find devices.')

export type FindDevicesByDeviceIdentifierRequest =
  typeof FindDevicesByDeviceIdentifierRequestSchema.infer

export const FindDevicesByDeviceIdentifierResponseSchema = type({
  'devices?': type(DeviceSchema).array().describe('Found devices.'),
  'nextPageToken?': type('string').describe(
    'A token used to access the next page of results. Omitted if no further results are available.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total count of items in the list irrespective of pagination.',
  ),
}).describe('Response containing found devices.')

export type FindDevicesByDeviceIdentifierResponse =
  typeof FindDevicesByDeviceIdentifierResponseSchema.infer

export const FindDevicesByOwnerRequestSchema = type({
  'customerId?': type('string[]').describe('The list of customer IDs to search for.'),
  'googleWorkspaceCustomerId?': type('string[]').describe(
    'The list of IDs of Google Workspace accounts to search for.',
  ),
  'limit?': type('string').describe(
    'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
  ),
  'pageToken?': type('string').describe('A token specifying which result page to return.'),
  'sectionType?': type(
    "'SECTION_TYPE_UNSPECIFIED' | 'SECTION_TYPE_SIM_LOCK' | 'SECTION_TYPE_ZERO_TOUCH'",
  ).describe("Required. The section type of the device's provisioning record."),
}).describe('Request to find devices by customers.')

export type FindDevicesByOwnerRequest = typeof FindDevicesByOwnerRequestSchema.infer

export const FindDevicesByOwnerResponseSchema = type({
  'devices?': type(DeviceSchema).array().describe("The customer's devices."),
  'nextPageToken?': type('string').describe(
    'A token used to access the next page of results. Omitted if no further results are available.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total count of items in the list irrespective of pagination.',
  ),
}).describe('Response containing found devices.')

export type FindDevicesByOwnerResponse = typeof FindDevicesByOwnerResponseSchema.infer

export const ListCustomersResponseSchema = type({
  'customers?': type(CompanySchema)
    .array()
    .describe('List of customers related to this reseller partner.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Omitted if no further results are available.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total count of items in the list irrespective of pagination.',
  ),
}).describe('Response message of all customers related to this partner.')

export type ListCustomersResponse = typeof ListCustomersResponseSchema.infer

export const ListVendorCustomersResponseSchema = type({
  'customers?': type(CompanySchema).array().describe('List of customers of the vendor.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Omitted if no further results are available.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total count of items in the list irrespective of pagination.',
  ),
}).describe('Response message to list customers of the vendor.')

export type ListVendorCustomersResponse = typeof ListVendorCustomersResponseSchema.infer

export const ListVendorsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Omitted if no further results are available.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total count of items in the list irrespective of pagination.',
  ),
  'vendors?': type(CompanySchema)
    .array()
    .describe(
      'List of vendors of the reseller partner. Fields `name`, `companyId` and `companyName` are populated to the Company object.',
    ),
}).describe('Response message to list vendors of the partner.')

export type ListVendorsResponse = typeof ListVendorsResponseSchema.infer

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
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'This field will always be not set if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`. In this case, error information for each device is set in `response.perDeviceStatus.result.status`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'This field will contain a `DevicesLongRunningOperationMetadata` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'This field will contain a `DevicesLongRunningOperationResponse` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const UnclaimDeviceRequestSchema = type({
  'deviceId?': type('string').describe('Required. The device ID returned by `ClaimDevice`.'),
  'deviceIdentifier?': DeviceIdentifierSchema.describe(
    'Required. The device identifier you used when you claimed this device.',
  ),
  'sectionType?': type(
    "'SECTION_TYPE_UNSPECIFIED' | 'SECTION_TYPE_SIM_LOCK' | 'SECTION_TYPE_ZERO_TOUCH'",
  ).describe("Required. The section type of the device's provisioning record."),
  'vacationModeDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
  ),
  'vacationModeExpireTime?': type('string').describe('The expiration time of the vacation unlock.'),
}).describe('Request message to unclaim a device.')

export type UnclaimDeviceRequest = typeof UnclaimDeviceRequestSchema.infer

export const UnclaimDevicesRequestSchema = type({
  'unclaims?': type(PartnerUnclaimSchema)
    .array()
    .describe('Required. The list of devices to unclaim.'),
}).describe('Request to unclaim devices asynchronously in batch.')

export type UnclaimDevicesRequest = typeof UnclaimDevicesRequestSchema.infer

export const UpdateDeviceMetadataInBatchRequestSchema = type({
  'updates?': type(UpdateMetadataArgumentsSchema)
    .array()
    .describe('Required. The list of metadata updates.'),
}).describe('Request to update device metadata in batch.')

export type UpdateDeviceMetadataInBatchRequest =
  typeof UpdateDeviceMetadataInBatchRequestSchema.infer

export const UpdateDeviceMetadataRequestSchema = type({
  'deviceMetadata?': DeviceMetadataSchema.describe(
    'Required. The metadata to attach to the device.',
  ),
}).describe('Request to set metadata for a device.')

export type UpdateDeviceMetadataRequest = typeof UpdateDeviceMetadataRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV1CustomersHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerListCustomersResponseSchema['~standard'] },
})

export const postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataHandler = defineHandler({
  param: { '~standard': type({ metadataOwnerId: 'string', deviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateDeviceMetadataRequestSchema['~standard'] },
  response: { '~standard': DeviceMetadataSchema['~standard'] },
})

export const getV1PartnersPartnerIdCustomersHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCustomersResponseSchema['~standard'] },
})

export const postV1PartnersPartnerIdDevicesClaimHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClaimDeviceRequestSchema['~standard'] },
  response: { '~standard': ClaimDeviceResponseSchema['~standard'] },
})

export const postV1PartnersPartnerIdDevicesClaimAsyncHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClaimDevicesRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1PartnersPartnerIdDevicesFindByIdentifierHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FindDevicesByDeviceIdentifierRequestSchema['~standard'] },
  response: { '~standard': FindDevicesByDeviceIdentifierResponseSchema['~standard'] },
})

export const postV1PartnersPartnerIdDevicesFindByOwnerHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FindDevicesByOwnerRequestSchema['~standard'] },
  response: { '~standard': FindDevicesByOwnerResponseSchema['~standard'] },
})

export const postV1PartnersPartnerIdDevicesUnclaimHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UnclaimDeviceRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1PartnersPartnerIdDevicesUnclaimAsyncHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UnclaimDevicesRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1PartnersPartnerIdDevicesUpdateMetadataAsyncHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateDeviceMetadataInBatchRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigurationSchema['~standard'] },
  response: { '~standard': ConfigurationSchema['~standard'] },
})

export const getV1ParentConfigurationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerListConfigurationsResponseSchema['~standard'] },
})

export const postV1ParentConfigurationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigurationSchema['~standard'] },
  response: { '~standard': ConfigurationSchema['~standard'] },
})

export const getV1ParentCustomersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVendorCustomersResponseSchema['~standard'] },
})

export const postV1ParentCustomersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateCustomerRequestSchema['~standard'] },
  response: { '~standard': CompanySchema['~standard'] },
})

export const getV1ParentDevicesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerListDevicesResponseSchema['~standard'] },
})

export const postV1ParentDevicesApplyConfigurationHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerApplyConfigurationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1ParentDevicesRemoveConfigurationHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerRemoveConfigurationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1ParentDevicesUnclaimHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerUnclaimDeviceRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentDpcsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerListDpcsResponseSchema['~standard'] },
})

export const getV1ParentVendorsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVendorsResponseSchema['~standard'] },
})
