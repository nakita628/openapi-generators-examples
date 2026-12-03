import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeviceIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      chromeOsAttestedDeviceId: v.pipe(
        v.string(),
        v.description(
          'An identifier provided by OEMs, carried through the production and sales process. Only applicable to Chrome OS devices.',
        ),
      ),
      deviceType: v.pipe(
        v.picklist(['DEVICE_TYPE_UNSPECIFIED', 'DEVICE_TYPE_ANDROID', 'DEVICE_TYPE_CHROME_OS']),
        v.description('The type of the device'),
      ),
      imei: v.pipe(v.string(), v.description('The device’s IMEI number. Validated on input.')),
      manufacturer: v.pipe(
        v.string(),
        v.description(
          "The device manufacturer’s name. Matches the device's built-in value returned from `android.os.Build.MANUFACTURER`. Allowed values are listed in [Android manufacturers](/zero-touch/resources/manufacturer-names#manufacturers-names).",
        ),
      ),
      meid: v.pipe(v.string(), v.description('The device’s MEID number.')),
      model: v.pipe(
        v.string(),
        v.description(
          "The device model's name. Allowed values are listed in [Android models](/zero-touch/resources/manufacturer-names#model-names) and [Chrome OS models](https://support.google.com/chrome/a/answer/10130175#identify_compatible).",
        ),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description(
          "The manufacturer's serial number for the device. This value might not be unique across different device models.",
        ),
      ),
    }),
  ),
  v.description(
    'Encapsulates hardware and product IDs to identify a manufactured device. To understand requirements on identifier sets, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
  ),
)

export type DeviceIdentifier = v.InferOutput<typeof DeviceIdentifierSchema>

export const DeviceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Metadata entries recorded as key-value pairs.'),
      ),
    }),
  ),
  v.description(
    'Metadata entries that can be attached to a `Device`. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
  ),
)

export type DeviceMetadata = v.InferOutput<typeof DeviceMetadataSchema>

export const ClaimDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.description('The ID of the customer for whom the device is being claimed.'),
      ),
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description('Required. Required. The device identifier of the device to claim.'),
      ),
      deviceMetadata: v.pipe(
        DeviceMetadataSchema,
        v.description('Optional. The metadata to attach to the device.'),
      ),
      googleWorkspaceCustomerId: v.pipe(
        v.string(),
        v.description('The Google Workspace customer ID.'),
      ),
      preProvisioningToken: v.pipe(
        v.string(),
        v.description('Optional. Must and can only be set for Chrome OS devices.'),
      ),
      sectionType: v.pipe(
        v.picklist([
          'SECTION_TYPE_UNSPECIFIED',
          'SECTION_TYPE_SIM_LOCK',
          'SECTION_TYPE_ZERO_TOUCH',
        ]),
        v.description("Required. The section type of the device's provisioning record."),
      ),
      simlockProfileId: v.pipe(
        v.string(),
        v.description(
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
        ),
      ),
    }),
  ),
  v.description('Request message to claim a device on behalf of a customer.'),
)

export type ClaimDeviceRequest = v.InferOutput<typeof ClaimDeviceRequestSchema>

export const ClaimDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(v.string(), v.description('The device ID of the claimed device.')),
      deviceName: v.pipe(
        v.string(),
        v.description(
          'The resource name of the device in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`.',
        ),
      ),
    }),
  ),
  v.description('Response message containing device id of the claim.'),
)

export type ClaimDeviceResponse = v.InferOutput<typeof ClaimDeviceResponseSchema>

export const PartnerClaimSchema = v.pipe(
  v.partial(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.description('The ID of the customer for whom the device is being claimed.'),
      ),
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description('Required. Required. Device identifier of the device.'),
      ),
      deviceMetadata: v.pipe(
        DeviceMetadataSchema,
        v.description('Required. The metadata to attach to the device at claim.'),
      ),
      googleWorkspaceCustomerId: v.pipe(
        v.string(),
        v.description('The Google Workspace customer ID.'),
      ),
      preProvisioningToken: v.pipe(
        v.string(),
        v.description('Optional. Must and can only be set for Chrome OS devices.'),
      ),
      sectionType: v.pipe(
        v.picklist([
          'SECTION_TYPE_UNSPECIFIED',
          'SECTION_TYPE_SIM_LOCK',
          'SECTION_TYPE_ZERO_TOUCH',
        ]),
        v.description("Required. The section type of the device's provisioning record."),
      ),
      simlockProfileId: v.pipe(
        v.string(),
        v.description(
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
        ),
      ),
    }),
  ),
  v.description('Identifies one claim request.'),
)

export type PartnerClaim = v.InferOutput<typeof PartnerClaimSchema>

export const ClaimDevicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      claims: v.pipe(
        v.array(PartnerClaimSchema),
        v.description('Required. A list of device claims.'),
      ),
    }),
  ),
  v.description(
    "Request to claim devices asynchronously in batch. Claiming a device adds the device to zero-touch enrollment and shows the device in the customer's view of the portal.",
  ),
)

export type ClaimDevicesRequest = v.InferOutput<typeof ClaimDevicesRequestSchema>

export const GoogleWorkspaceAccountSchema = v.pipe(
  v.partial(
    v.object({
      customerId: v.pipe(v.string(), v.description('Required. The customer ID.')),
      preProvisioningTokens: v.pipe(
        v.array(v.string()),
        v.description('Output only. The pre-provisioning tokens previously used to claim devices.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A Google Workspace customer.'),
)

export type GoogleWorkspaceAccount = v.InferOutput<typeof GoogleWorkspaceAccountSchema>

export const CompanySchema = v.pipe(
  v.partial(
    v.object({
      adminEmails: v.pipe(
        v.array(v.string()),
        v.description(
          "Optional. Email address of customer's users in the admin role. Each email address must be associated with a Google Account.",
        ),
      ),
      companyId: v.pipe(
        v.string(),
        v.description('Output only. The ID of the company. Assigned by the server.'),
        v.metadata({ readOnly: true }),
      ),
      companyName: v.pipe(
        v.string(),
        v.description(
          "Required. The name of the company. For example _XYZ Corp_. Displayed to the company's employees in the zero-touch enrollment portal.",
        ),
      ),
      googleWorkspaceAccount: v.pipe(
        GoogleWorkspaceAccountSchema,
        v.description(
          'Output only. The Google Workspace account associated with this customer. Only used for customer Companies.',
        ),
        v.metadata({ readOnly: true }),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Input only. The preferred locale of the customer represented as a BCP47 language code. This field is validated on input and requests containing unsupported language codes will be rejected. Supported language codes: Arabic (ar) Chinese (Hong Kong) (zh-HK) Chinese (Simplified) (zh-CN) Chinese (Traditional) (zh-TW) Czech (cs) Danish (da) Dutch (nl) English (UK) (en-GB) English (US) (en-US) Filipino (fil) Finnish (fi) French (fr) German (de) Hebrew (iw) Hindi (hi) Hungarian (hu) Indonesian (id) Italian (it) Japanese (ja) Korean (ko) Norwegian (Bokmal) (no) Polish (pl) Portuguese (Brazil) (pt-BR) Portuguese (Portugal) (pt-PT) Russian (ru) Spanish (es) Spanish (Latin America) (es-419) Swedish (sv) Thai (th) Turkish (tr) Ukrainian (uk) Vietnamese (vi)',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The API resource name of the company. The resource name is one of the following formats: * `partners/[PARTNER_ID]/customers/[CUSTOMER_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]/customers/[CUSTOMER_ID]` Assigned by the server.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ownerEmails: v.pipe(
        v.array(v.string()),
        v.description(
          "Required. Input only. Email address of customer's users in the owner role. At least one `owner_email` is required. Owners share the same access as admins but can also add, delete, and edit your organization's portal users.",
        ),
      ),
      skipWelcomeEmail: v.pipe(
        v.boolean(),
        v.description(
          'Input only. If set to true, welcome email will not be sent to the customer. It is recommended to skip the welcome email if devices will be claimed with additional DEVICE_PROTECTION service, as the customer will receive separate emails at device claim time. This field is ignored if this is not a Zero-touch customer.',
        ),
      ),
      termsStatus: v.pipe(
        v.picklist([
          'TERMS_STATUS_UNSPECIFIED',
          'TERMS_STATUS_NOT_ACCEPTED',
          'TERMS_STATUS_ACCEPTED',
          'TERMS_STATUS_STALE',
        ]),
        v.description(
          'Output only. Whether any user from the company has accepted the latest Terms of Service (ToS). See TermsStatus.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A reseller, vendor, or customer in the zero-touch reseller and customer APIs.'),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      companyName: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
        ),
      ),
      configurationId: v.pipe(
        v.string(),
        v.description('Output only. The ID of the configuration. Assigned by the server.'),
        v.metadata({ readOnly: true }),
      ),
      configurationName: v.pipe(
        v.string(),
        v.description(
          "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
        ),
      ),
      contactEmail: v.pipe(
        v.string(),
        v.description(
          'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
        ),
      ),
      contactPhone: v.pipe(
        v.string(),
        v.description(
          'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
        ),
      ),
      customMessage: v.pipe(
        v.string(),
        v.description(
          'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
        ),
      ),
      dpcExtras: v.pipe(
        v.string(),
        v.description('The JSON-formatted EMM provisioning extras that are passed to the DPC.'),
      ),
      dpcResourcePath: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
        ),
      ),
      isDefault: v.pipe(
        v.boolean(),
        v.description(
          "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`. Assigned by the server.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "A configuration collects the provisioning options for Android devices. Each configuration combines the following: * The EMM device policy controller (DPC) installed on the devices. * EMM policies enforced on the devices. * Metadata displayed on the device to help users during setup. Customers can add as many configurations as they need. However, zero-touch enrollment works best when a customer sets a default configuration that's applied to any new devices the organization purchases.",
  ),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const CreateCustomerRequestSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        CompanySchema,
        v.description(
          "Required. The company data to populate the new customer. Must contain a value for `companyName` and at least one `owner_email` that's associated with a Google Account. The values for `companyId` and `name` must be empty.",
        ),
      ),
    }),
  ),
  v.description('Request message to create a customer.'),
)

export type CreateCustomerRequest = v.InferOutput<typeof CreateCustomerRequestSchema>

export const DeviceReferenceSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(v.string(), v.description('The ID of the device.')),
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description('The hardware IDs of the device.'),
      ),
    }),
  ),
  v.description(
    "A `DeviceReference` is an API abstraction that lets you supply a _device_ argument to a method using one of the following identifier types: * A numeric API resource ID. * Real-world hardware IDs, such as IMEI number, belonging to the manufactured device. Methods that operate on devices take a `DeviceReference` as a parameter type because it's more flexible for the caller. To learn more about device identifiers, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).",
  ),
)

export type DeviceReference = v.InferOutput<typeof DeviceReferenceSchema>

export const CustomerApplyConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      configuration: v.pipe(
        v.string(),
        v.description(
          'Required. The configuration applied to the device in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`.',
        ),
      ),
      device: v.pipe(
        DeviceReferenceSchema,
        v.description(
          'Required. The device the configuration is applied to. There are custom validations in ApplyConfigurationRequestValidator',
        ),
      ),
    }),
  ),
  v.description('Request message for customer to assign a configuration to device.'),
)

export type CustomerApplyConfigurationRequest = v.InferOutput<
  typeof CustomerApplyConfigurationRequestSchema
>

export const CustomerListConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configurations: v.pipe(v.array(ConfigurationSchema), v.description('The configurations.')),
    }),
  ),
  v.description("Response message of customer's listing configuration."),
)

export type CustomerListConfigurationsResponse = v.InferOutput<
  typeof CustomerListConfigurationsResponseSchema
>

export const CustomerListCustomersResponseSchema = v.pipe(
  v.partial(
    v.object({
      customers: v.pipe(
        v.array(CompanySchema),
        v.description('The customer accounts the calling user is a member of.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token used to access the next page of results. Omitted if no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response message for listing my customers.'),
)

export type CustomerListCustomersResponse = v.InferOutput<
  typeof CustomerListCustomersResponseSchema
>

export const DeviceClaimSchema = v.pipe(
  v.partial(
    v.object({
      additionalService: v.pipe(
        v.picklist(['ADDITIONAL_SERVICE_UNSPECIFIED', 'DEVICE_PROTECTION']),
        v.description('The Additional service registered for the device.'),
      ),
      googleWorkspaceCustomerId: v.pipe(
        v.string(),
        v.description('The ID of the Google Workspace account that owns the Chrome OS device.'),
      ),
      ownerCompanyId: v.pipe(
        v.string(),
        v.description('The ID of the Customer that purchased the device.'),
      ),
      resellerId: v.pipe(
        v.string(),
        v.description('The ID of the reseller that claimed the device.'),
      ),
      sectionType: v.pipe(
        v.picklist([
          'SECTION_TYPE_UNSPECIFIED',
          'SECTION_TYPE_SIM_LOCK',
          'SECTION_TYPE_ZERO_TOUCH',
        ]),
        v.description('Output only. The type of claim made on the device.'),
        v.metadata({ readOnly: true }),
      ),
      vacationModeExpireTime: v.pipe(
        v.string(),
        v.description(
          "The timestamp when the device will exit ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
        ),
      ),
      vacationModeStartTime: v.pipe(
        v.string(),
        v.description(
          "The timestamp when the device was put into ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
        ),
      ),
    }),
  ),
  v.description(
    'A record of a device claimed by a reseller for a customer. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. To learn more, read [Claim devices for customers](/zero-touch/guides/how-it-works#claim).',
  ),
)

export type DeviceClaim = v.InferOutput<typeof DeviceClaimSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      claims: v.pipe(
        v.array(DeviceClaimSchema),
        v.description(
          'Output only. The provisioning claims for a device. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. Call `partners.devices.unclaim` or `partners.devices.unclaimAsync` to remove the device from zero-touch enrollment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      configuration: v.pipe(v.string(), v.description('Not available to resellers.')),
      deviceId: v.pipe(
        v.string(),
        v.description('Output only. The ID of the device. Assigned by the server.'),
        v.metadata({ readOnly: true }),
      ),
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description(
          'The hardware IDs that identify a manufactured device. To learn more, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
        ),
      ),
      deviceMetadata: v.pipe(
        DeviceMetadataSchema,
        v.description(
          'The metadata attached to the device. Structured as key-value pairs. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The API resource name in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`. Assigned by the server.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An Android or Chrome OS device registered for zero-touch enrollment.'),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const CustomerListDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(v.array(DeviceSchema), v.description("The customer's devices.")),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token used to access the next page of results. Omitted if no further results are available.',
        ),
      ),
    }),
  ),
  v.description("Response message of customer's liting devices."),
)

export type CustomerListDevicesResponse = v.InferOutput<typeof CustomerListDevicesResponseSchema>

export const DpcSchema = v.pipe(
  v.partial(
    v.object({
      dpcName: v.pipe(
        v.string(),
        v.description(
          "Output only. The title of the DPC app in Google Play. For example, _Google Apps Device Policy_. Useful in an application's user interface.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/dpcs/[DPC_ID]`. Assigned by the server. To maintain a reference to a DPC across customer accounts, persist and match the last path component (`DPC_ID`).',
        ),
        v.metadata({ readOnly: true }),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          "Output only. The DPC's Android application ID that looks like a Java package name. Zero-touch enrollment installs the DPC app onto a device using this identifier.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "An EMM's DPC ([device policy controller](http://developer.android.com/work/dpc/build-dpc.html)). Zero-touch enrollment installs a DPC (listed in the `Configuration`) on a device to maintain the customer's mobile policies. All the DPCs listed by the API support zero-touch enrollment and are available in Google Play.",
  ),
)

export type Dpc = v.InferOutput<typeof DpcSchema>

export const CustomerListDpcsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dpcs: v.pipe(
        v.array(DpcSchema),
        v.description(
          'The list of DPCs available to the customer that support zero-touch enrollment.',
        ),
      ),
    }),
  ),
  v.description("Response message of customer's listing DPCs."),
)

export type CustomerListDpcsResponse = v.InferOutput<typeof CustomerListDpcsResponseSchema>

export const CustomerRemoveConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      device: v.pipe(
        DeviceReferenceSchema,
        v.description(
          'Required. The device to remove the configuration from. There are custom validations in RemoveConfigurationRequestValidator',
        ),
      ),
    }),
  ),
  v.description('Request message for customer to remove the configuration from device.'),
)

export type CustomerRemoveConfigurationRequest = v.InferOutput<
  typeof CustomerRemoveConfigurationRequestSchema
>

export const CustomerUnclaimDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      device: v.pipe(
        DeviceReferenceSchema,
        v.description(
          'Required. The device to unclaim. There are custom validations in UnclaimDeviceRequestValidator.',
        ),
      ),
    }),
  ),
  v.description('Request message for customer to unclaim a device.'),
)

export type CustomerUnclaimDeviceRequest = v.InferOutput<typeof CustomerUnclaimDeviceRequestSchema>

export const DevicesLongRunningOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      devicesCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The number of metadata updates in the operation. This might be different from the number of updates in the request if the API can't parse some of the updates.",
        ),
      ),
      processingStatus: v.pipe(
        v.picklist([
          'BATCH_PROCESS_STATUS_UNSPECIFIED',
          'BATCH_PROCESS_PENDING',
          'BATCH_PROCESS_IN_PROGRESS',
          'BATCH_PROCESS_PROCESSED',
        ]),
        v.description('The processing status of the operation.'),
      ),
      progress: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The processing progress of the operation. Measured as a number from 0 to 100. A value of 10O doesn't always mean the operation completed—check for the inclusion of a `done` field.",
        ),
      ),
    }),
  ),
  v.description(
    'Tracks the status of a long-running operation to asynchronously update a batch of reseller metadata attached to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  ),
)

export type DevicesLongRunningOperationMetadata = v.InferOutput<
  typeof DevicesLongRunningOperationMetadataSchema
>

export const PerDeviceStatusInBatchSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description('If processing succeeds, the device ID of the device.'),
      ),
      errorIdentifier: v.pipe(v.string(), v.description('If processing fails, the error type.')),
      errorMessage: v.pipe(
        v.string(),
        v.description('If processing fails, a developer message explaining what went wrong.'),
      ),
      status: v.pipe(
        v.picklist([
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
        ]),
        v.description('The result status of the device after processing.'),
      ),
    }),
  ),
  v.description('Captures the processing status for each device in the operation.'),
)

export type PerDeviceStatusInBatch = v.InferOutput<typeof PerDeviceStatusInBatchSchema>

export const PartnerUnclaimSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(v.string(), v.description('Required. Device ID of the device.')),
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description('Required. Device identifier of the device.'),
      ),
      sectionType: v.pipe(
        v.picklist([
          'SECTION_TYPE_UNSPECIFIED',
          'SECTION_TYPE_SIM_LOCK',
          'SECTION_TYPE_ZERO_TOUCH',
        ]),
        v.description("Required. The section type of the device's provisioning record."),
      ),
      vacationModeDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
        ),
      ),
      vacationModeExpireTime: v.pipe(
        v.string(),
        v.description('Optional. The expiration time of the vacation unlock.'),
      ),
    }),
  ),
  v.description('Identifies one unclaim request.'),
)

export type PartnerUnclaim = v.InferOutput<typeof PartnerUnclaimSchema>

export const UpdateMetadataArgumentsSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(v.string(), v.description('Required. Device ID of the device.')),
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description('Required. Device identifier.'),
      ),
      deviceMetadata: v.pipe(
        DeviceMetadataSchema,
        v.description('Required. The metadata to update.'),
      ),
    }),
  ),
  v.description('Identifies metadata updates to one device.'),
)

export type UpdateMetadataArguments = v.InferOutput<typeof UpdateMetadataArgumentsSchema>

export const OperationPerDeviceSchema = v.pipe(
  v.partial(
    v.object({
      claim: v.pipe(
        PartnerClaimSchema,
        v.description('A copy of the original device-claim request received by the server.'),
      ),
      result: v.pipe(
        PerDeviceStatusInBatchSchema,
        v.description('The processing result for each device.'),
      ),
      unclaim: v.pipe(
        PartnerUnclaimSchema,
        v.description('A copy of the original device-unclaim request received by the server.'),
      ),
      updateMetadata: v.pipe(
        UpdateMetadataArgumentsSchema,
        v.description('A copy of the original metadata-update request received by the server.'),
      ),
    }),
  ),
  v.description(
    'A task for each device in the operation. Corresponds to each device change in the request.',
  ),
)

export type OperationPerDevice = v.InferOutput<typeof OperationPerDeviceSchema>

export const DevicesLongRunningOperationResponseSchema = v.pipe(
  v.partial(
    v.object({
      perDeviceStatus: v.pipe(
        v.array(OperationPerDeviceSchema),
        v.description(
          'The processing status for each device in the operation. One `PerDeviceStatus` per device. The list order matches the items in the original request.',
        ),
      ),
      successCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A summary of how many items in the operation the server processed successfully. Updated as the operation progresses.',
        ),
      ),
    }),
  ),
  v.description(
    'Tracks the status of a long-running operation to claim, unclaim, or attach metadata to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  ),
)

export type DevicesLongRunningOperationResponse = v.InferOutput<
  typeof DevicesLongRunningOperationResponseSchema
>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FindDevicesByDeviceIdentifierRequestSchema = v.pipe(
  v.partial(
    v.object({
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description('Required. Required. The device identifier to search for.'),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description('A token specifying which result page to return.'),
      ),
    }),
  ),
  v.description('Request to find devices.'),
)

export type FindDevicesByDeviceIdentifierRequest = v.InferOutput<
  typeof FindDevicesByDeviceIdentifierRequestSchema
>

export const FindDevicesByDeviceIdentifierResponseSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(v.array(DeviceSchema), v.description('Found devices.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token used to access the next page of results. Omitted if no further results are available.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total count of items in the list irrespective of pagination.'),
      ),
    }),
  ),
  v.description('Response containing found devices.'),
)

export type FindDevicesByDeviceIdentifierResponse = v.InferOutput<
  typeof FindDevicesByDeviceIdentifierResponseSchema
>

export const FindDevicesByOwnerRequestSchema = v.pipe(
  v.partial(
    v.object({
      customerId: v.pipe(
        v.array(v.string()),
        v.description('The list of customer IDs to search for.'),
      ),
      googleWorkspaceCustomerId: v.pipe(
        v.array(v.string()),
        v.description('The list of IDs of Google Workspace accounts to search for.'),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description('A token specifying which result page to return.'),
      ),
      sectionType: v.pipe(
        v.picklist([
          'SECTION_TYPE_UNSPECIFIED',
          'SECTION_TYPE_SIM_LOCK',
          'SECTION_TYPE_ZERO_TOUCH',
        ]),
        v.description("Required. The section type of the device's provisioning record."),
      ),
    }),
  ),
  v.description('Request to find devices by customers.'),
)

export type FindDevicesByOwnerRequest = v.InferOutput<typeof FindDevicesByOwnerRequestSchema>

export const FindDevicesByOwnerResponseSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(v.array(DeviceSchema), v.description("The customer's devices.")),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token used to access the next page of results. Omitted if no further results are available.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total count of items in the list irrespective of pagination.'),
      ),
    }),
  ),
  v.description('Response containing found devices.'),
)

export type FindDevicesByOwnerResponse = v.InferOutput<typeof FindDevicesByOwnerResponseSchema>

export const ListCustomersResponseSchema = v.pipe(
  v.partial(
    v.object({
      customers: v.pipe(
        v.array(CompanySchema),
        v.description('List of customers related to this reseller partner.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Omitted if no further results are available.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total count of items in the list irrespective of pagination.'),
      ),
    }),
  ),
  v.description('Response message of all customers related to this partner.'),
)

export type ListCustomersResponse = v.InferOutput<typeof ListCustomersResponseSchema>

export const ListVendorCustomersResponseSchema = v.pipe(
  v.partial(
    v.object({
      customers: v.pipe(v.array(CompanySchema), v.description('List of customers of the vendor.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Omitted if no further results are available.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total count of items in the list irrespective of pagination.'),
      ),
    }),
  ),
  v.description('Response message to list customers of the vendor.'),
)

export type ListVendorCustomersResponse = v.InferOutput<typeof ListVendorCustomersResponseSchema>

export const ListVendorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Omitted if no further results are available.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total count of items in the list irrespective of pagination.'),
      ),
      vendors: v.pipe(
        v.array(CompanySchema),
        v.description(
          'List of vendors of the reseller partner. Fields `name`, `companyId` and `companyName` are populated to the Company object.',
        ),
      ),
    }),
  ),
  v.description('Response message to list vendors of the partner.'),
)

export type ListVendorsResponse = v.InferOutput<typeof ListVendorsResponseSchema>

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
        v.description(
          'This field will always be not set if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`. In this case, error information for each device is set in `response.perDeviceStatus.result.status`.',
        ),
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
          'This field will contain a `DevicesLongRunningOperationMetadata` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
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
          'This field will contain a `DevicesLongRunningOperationResponse` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const UnclaimDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description('Required. The device ID returned by `ClaimDevice`.'),
      ),
      deviceIdentifier: v.pipe(
        DeviceIdentifierSchema,
        v.description('Required. The device identifier you used when you claimed this device.'),
      ),
      sectionType: v.pipe(
        v.picklist([
          'SECTION_TYPE_UNSPECIFIED',
          'SECTION_TYPE_SIM_LOCK',
          'SECTION_TYPE_ZERO_TOUCH',
        ]),
        v.description("Required. The section type of the device's provisioning record."),
      ),
      vacationModeDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
        ),
      ),
      vacationModeExpireTime: v.pipe(
        v.string(),
        v.description('The expiration time of the vacation unlock.'),
      ),
    }),
  ),
  v.description('Request message to unclaim a device.'),
)

export type UnclaimDeviceRequest = v.InferOutput<typeof UnclaimDeviceRequestSchema>

export const UnclaimDevicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      unclaims: v.pipe(
        v.array(PartnerUnclaimSchema),
        v.description('Required. The list of devices to unclaim.'),
      ),
    }),
  ),
  v.description('Request to unclaim devices asynchronously in batch.'),
)

export type UnclaimDevicesRequest = v.InferOutput<typeof UnclaimDevicesRequestSchema>

export const UpdateDeviceMetadataInBatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      updates: v.pipe(
        v.array(UpdateMetadataArgumentsSchema),
        v.description('Required. The list of metadata updates.'),
      ),
    }),
  ),
  v.description('Request to update device metadata in batch.'),
)

export type UpdateDeviceMetadataInBatchRequest = v.InferOutput<
  typeof UpdateDeviceMetadataInBatchRequestSchema
>

export const UpdateDeviceMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      deviceMetadata: v.pipe(
        DeviceMetadataSchema,
        v.description('Required. The metadata to attach to the device.'),
      ),
    }),
  ),
  v.description('Request to set metadata for a device.'),
)

export type UpdateDeviceMetadataRequest = v.InferOutput<typeof UpdateDeviceMetadataRequestSchema>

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

export const getV1CustomersHandler = defineHandler({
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
  response: CustomerListCustomersResponseSchema,
})

export const postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataHandler = defineHandler({
  param: v.object({ metadataOwnerId: v.string(), deviceId: v.string() }),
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
  json: UpdateDeviceMetadataRequestSchema,
  response: DeviceMetadataSchema,
})

export const getV1PartnersPartnerIdCustomersHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  response: ListCustomersResponseSchema,
})

export const postV1PartnersPartnerIdDevicesClaimHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: ClaimDeviceRequestSchema,
  response: ClaimDeviceResponseSchema,
})

export const postV1PartnersPartnerIdDevicesClaimAsyncHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: ClaimDevicesRequestSchema,
  response: OperationSchema,
})

export const postV1PartnersPartnerIdDevicesFindByIdentifierHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: FindDevicesByDeviceIdentifierRequestSchema,
  response: FindDevicesByDeviceIdentifierResponseSchema,
})

export const postV1PartnersPartnerIdDevicesFindByOwnerHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: FindDevicesByOwnerRequestSchema,
  response: FindDevicesByOwnerResponseSchema,
})

export const postV1PartnersPartnerIdDevicesUnclaimHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: UnclaimDeviceRequestSchema,
  response: EmptySchema,
})

export const postV1PartnersPartnerIdDevicesUnclaimAsyncHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: UnclaimDevicesRequestSchema,
  response: OperationSchema,
})

export const postV1PartnersPartnerIdDevicesUpdateMetadataAsyncHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: UpdateDeviceMetadataInBatchRequestSchema,
  response: OperationSchema,
})

export const getV1NameHandler = defineHandler({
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
  response: DeviceSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: ConfigurationSchema,
  response: ConfigurationSchema,
})

export const getV1ParentConfigurationsHandler = defineHandler({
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
  response: CustomerListConfigurationsResponseSchema,
})

export const postV1ParentConfigurationsHandler = defineHandler({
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
  json: ConfigurationSchema,
  response: ConfigurationSchema,
})

export const getV1ParentCustomersHandler = defineHandler({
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
  response: ListVendorCustomersResponseSchema,
})

export const postV1ParentCustomersHandler = defineHandler({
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
  json: CreateCustomerRequestSchema,
  response: CompanySchema,
})

export const getV1ParentDevicesHandler = defineHandler({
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
      pageSize: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: CustomerListDevicesResponseSchema,
})

export const postV1ParentDevicesApplyConfigurationHandler = defineHandler({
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
  json: CustomerApplyConfigurationRequestSchema,
  response: EmptySchema,
})

export const postV1ParentDevicesRemoveConfigurationHandler = defineHandler({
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
  json: CustomerRemoveConfigurationRequestSchema,
  response: EmptySchema,
})

export const postV1ParentDevicesUnclaimHandler = defineHandler({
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
  json: CustomerUnclaimDeviceRequestSchema,
  response: EmptySchema,
})

export const getV1ParentDpcsHandler = defineHandler({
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
  response: CustomerListDpcsResponseSchema,
})

export const getV1ParentVendorsHandler = defineHandler({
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
  response: ListVendorsResponseSchema,
})
