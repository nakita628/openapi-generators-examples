import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const DeviceIdentifierSchema = Schema.Struct({
  chromeOsAttestedDeviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identifier provided by OEMs, carried through the production and sales process. Only applicable to Chrome OS devices.',
    }),
  ),
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_TYPE_UNSPECIFIED',
      'DEVICE_TYPE_ANDROID',
      'DEVICE_TYPE_CHROME_OS',
    ]).annotate({ description: 'The type of the device' }),
  ),
  imei: Schema.optionalKey(
    Schema.String.annotate({ description: 'The device’s IMEI number. Validated on input.' }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device manufacturer’s name. Matches the device's built-in value returned from `android.os.Build.MANUFACTURER`. Allowed values are listed in [Android manufacturers](/zero-touch/resources/manufacturer-names#manufacturers-names).",
    }),
  ),
  meid: Schema.optionalKey(Schema.String.annotate({ description: 'The device’s MEID number.' })),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device model's name. Allowed values are listed in [Android models](/zero-touch/resources/manufacturer-names#model-names) and [Chrome OS models](https://support.google.com/chrome/a/answer/10130175#identify_compatible).",
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The manufacturer's serial number for the device. This value might not be unique across different device models.",
    }),
  ),
}).annotate({
  description:
    'Encapsulates hardware and product IDs to identify a manufactured device. To understand requirements on identifier sets, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
})

export type DeviceIdentifier = Schema.Schema.Type<typeof DeviceIdentifierSchema>

export const DeviceMetadataSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Metadata entries recorded as key-value pairs.',
    }),
  ),
}).annotate({
  description:
    'Metadata entries that can be attached to a `Device`. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
})

export type DeviceMetadata = Schema.Schema.Type<typeof DeviceMetadataSchema>

export const ClaimDeviceRequestSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the customer for whom the device is being claimed.',
    }),
  ),
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({
      description: 'Required. Required. The device identifier of the device to claim.',
    }),
  ),
  deviceMetadata: Schema.optionalKey(
    DeviceMetadataSchema.annotate({
      description: 'Optional. The metadata to attach to the device.',
    }),
  ),
  googleWorkspaceCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Google Workspace customer ID.' }),
  ),
  preProvisioningToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Must and can only be set for Chrome OS devices.',
    }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals([
      'SECTION_TYPE_UNSPECIFIED',
      'SECTION_TYPE_SIM_LOCK',
      'SECTION_TYPE_ZERO_TOUCH',
    ]).annotate({ description: "Required. The section type of the device's provisioning record." }),
  ),
  simlockProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
    }),
  ),
}).annotate({ description: 'Request message to claim a device on behalf of a customer.' })

export type ClaimDeviceRequest = Schema.Schema.Type<typeof ClaimDeviceRequestSchema>

export const ClaimDeviceResponseSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The device ID of the claimed device.' }),
  ),
  deviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the device in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`.',
    }),
  ),
}).annotate({ description: 'Response message containing device id of the claim.' })

export type ClaimDeviceResponse = Schema.Schema.Type<typeof ClaimDeviceResponseSchema>

export const PartnerClaimSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the customer for whom the device is being claimed.',
    }),
  ),
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({
      description: 'Required. Required. Device identifier of the device.',
    }),
  ),
  deviceMetadata: Schema.optionalKey(
    DeviceMetadataSchema.annotate({
      description: 'Required. The metadata to attach to the device at claim.',
    }),
  ),
  googleWorkspaceCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Google Workspace customer ID.' }),
  ),
  preProvisioningToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Must and can only be set for Chrome OS devices.',
    }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals([
      'SECTION_TYPE_UNSPECIFIED',
      'SECTION_TYPE_SIM_LOCK',
      'SECTION_TYPE_ZERO_TOUCH',
    ]).annotate({ description: "Required. The section type of the device's provisioning record." }),
  ),
  simlockProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
    }),
  ),
}).annotate({ description: 'Identifies one claim request.' })

export type PartnerClaim = Schema.Schema.Type<typeof PartnerClaimSchema>

export const ClaimDevicesRequestSchema = Schema.Struct({
  claims: Schema.optionalKey(
    Schema.Array(PartnerClaimSchema).annotate({
      description: 'Required. A list of device claims.',
    }),
  ),
}).annotate({
  description:
    "Request to claim devices asynchronously in batch. Claiming a device adds the device to zero-touch enrollment and shows the device in the customer's view of the portal.",
})

export type ClaimDevicesRequest = Schema.Schema.Type<typeof ClaimDevicesRequestSchema>

export const GoogleWorkspaceAccountSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The customer ID.' }),
  ),
  preProvisioningTokens: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The pre-provisioning tokens previously used to claim devices.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Google Workspace customer.' })

export type GoogleWorkspaceAccount = Schema.Schema.Type<typeof GoogleWorkspaceAccountSchema>

export const CompanySchema = Schema.Struct({
  adminEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. Email address of customer's users in the admin role. Each email address must be associated with a Google Account.",
    }),
  ),
  companyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the company. Assigned by the server.',
      readOnly: true,
    }),
  ),
  companyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The name of the company. For example _XYZ Corp_. Displayed to the company's employees in the zero-touch enrollment portal.",
    }),
  ),
  googleWorkspaceAccount: Schema.optionalKey(
    GoogleWorkspaceAccountSchema.annotate({
      description:
        'Output only. The Google Workspace account associated with this customer. Only used for customer Companies.',
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The preferred locale of the customer represented as a BCP47 language code. This field is validated on input and requests containing unsupported language codes will be rejected. Supported language codes: Arabic (ar) Chinese (Hong Kong) (zh-HK) Chinese (Simplified) (zh-CN) Chinese (Traditional) (zh-TW) Czech (cs) Danish (da) Dutch (nl) English (UK) (en-GB) English (US) (en-US) Filipino (fil) Finnish (fi) French (fr) German (de) Hebrew (iw) Hindi (hi) Hungarian (hu) Indonesian (id) Italian (it) Japanese (ja) Korean (ko) Norwegian (Bokmal) (no) Polish (pl) Portuguese (Brazil) (pt-BR) Portuguese (Portugal) (pt-PT) Russian (ru) Spanish (es) Spanish (Latin America) (es-419) Swedish (sv) Thai (th) Turkish (tr) Ukrainian (uk) Vietnamese (vi)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The API resource name of the company. The resource name is one of the following formats: * `partners/[PARTNER_ID]/customers/[CUSTOMER_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]/customers/[CUSTOMER_ID]` Assigned by the server.',
      readOnly: true,
    }),
  ),
  ownerEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Required. Input only. Email address of customer's users in the owner role. At least one `owner_email` is required. Owners share the same access as admins but can also add, delete, and edit your organization's portal users.",
    }),
  ),
  skipWelcomeEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Input only. If set to true, welcome email will not be sent to the customer. It is recommended to skip the welcome email if devices will be claimed with additional DEVICE_PROTECTION service, as the customer will receive separate emails at device claim time. This field is ignored if this is not a Zero-touch customer.',
    }),
  ),
  termsStatus: Schema.optionalKey(
    Schema.Literals([
      'TERMS_STATUS_UNSPECIFIED',
      'TERMS_STATUS_NOT_ACCEPTED',
      'TERMS_STATUS_ACCEPTED',
      'TERMS_STATUS_STALE',
    ]).annotate({
      description:
        'Output only. Whether any user from the company has accepted the latest Terms of Service (ToS). See TermsStatus.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A reseller, vendor, or customer in the zero-touch reseller and customer APIs.',
})

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const ConfigurationSchema = Schema.Struct({
  companyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
    }),
  ),
  configurationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the configuration. Assigned by the server.',
      readOnly: true,
    }),
  ),
  configurationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
    }),
  ),
  contactEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
    }),
  ),
  contactPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
    }),
  ),
  customMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
    }),
  ),
  dpcExtras: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The JSON-formatted EMM provisioning extras that are passed to the DPC.',
    }),
  ),
  dpcResourcePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
    }),
  ),
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`. Assigned by the server.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "A configuration collects the provisioning options for Android devices. Each configuration combines the following: * The EMM device policy controller (DPC) installed on the devices. * EMM policies enforced on the devices. * Metadata displayed on the device to help users during setup. Customers can add as many configurations as they need. However, zero-touch enrollment works best when a customer sets a default configuration that's applied to any new devices the organization purchases.",
})

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const CreateCustomerRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    CompanySchema.annotate({
      description:
        "Required. The company data to populate the new customer. Must contain a value for `companyName` and at least one `owner_email` that's associated with a Google Account. The values for `companyId` and `name` must be empty.",
    }),
  ),
}).annotate({ description: 'Request message to create a customer.' })

export type CreateCustomerRequest = Schema.Schema.Type<typeof CreateCustomerRequestSchema>

export const DeviceReferenceSchema = Schema.Struct({
  deviceId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device.' })),
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({ description: 'The hardware IDs of the device.' }),
  ),
}).annotate({
  description:
    "A `DeviceReference` is an API abstraction that lets you supply a _device_ argument to a method using one of the following identifier types: * A numeric API resource ID. * Real-world hardware IDs, such as IMEI number, belonging to the manufactured device. Methods that operate on devices take a `DeviceReference` as a parameter type because it's more flexible for the caller. To learn more about device identifiers, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).",
})

export type DeviceReference = Schema.Schema.Type<typeof DeviceReferenceSchema>

export const CustomerApplyConfigurationRequestSchema = Schema.Struct({
  configuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The configuration applied to the device in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`.',
    }),
  ),
  device: Schema.optionalKey(
    DeviceReferenceSchema.annotate({
      description:
        'Required. The device the configuration is applied to. There are custom validations in ApplyConfigurationRequestValidator',
    }),
  ),
}).annotate({ description: 'Request message for customer to assign a configuration to device.' })

export type CustomerApplyConfigurationRequest = Schema.Schema.Type<
  typeof CustomerApplyConfigurationRequestSchema
>

export const CustomerListConfigurationsResponseSchema = Schema.Struct({
  configurations: Schema.optionalKey(
    Schema.Array(ConfigurationSchema).annotate({ description: 'The configurations.' }),
  ),
}).annotate({ description: "Response message of customer's listing configuration." })

export type CustomerListConfigurationsResponse = Schema.Schema.Type<
  typeof CustomerListConfigurationsResponseSchema
>

export const CustomerListCustomersResponseSchema = Schema.Struct({
  customers: Schema.optionalKey(
    Schema.Array(CompanySchema).annotate({
      description: 'The customer accounts the calling user is a member of.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token used to access the next page of results. Omitted if no further results are available.',
    }),
  ),
}).annotate({ description: 'Response message for listing my customers.' })

export type CustomerListCustomersResponse = Schema.Schema.Type<
  typeof CustomerListCustomersResponseSchema
>

export const DeviceClaimSchema = Schema.Struct({
  additionalService: Schema.optionalKey(
    Schema.Literals(['ADDITIONAL_SERVICE_UNSPECIFIED', 'DEVICE_PROTECTION']).annotate({
      description: 'The Additional service registered for the device.',
    }),
  ),
  googleWorkspaceCustomerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Google Workspace account that owns the Chrome OS device.',
    }),
  ),
  ownerCompanyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Customer that purchased the device.' }),
  ),
  resellerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the reseller that claimed the device.' }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals([
      'SECTION_TYPE_UNSPECIFIED',
      'SECTION_TYPE_SIM_LOCK',
      'SECTION_TYPE_ZERO_TOUCH',
    ]).annotate({
      description: 'Output only. The type of claim made on the device.',
      readOnly: true,
    }),
  ),
  vacationModeExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the device will exit ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
    }),
  ),
  vacationModeStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the device was put into ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
    }),
  ),
}).annotate({
  description:
    'A record of a device claimed by a reseller for a customer. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. To learn more, read [Claim devices for customers](/zero-touch/guides/how-it-works#claim).',
})

export type DeviceClaim = Schema.Schema.Type<typeof DeviceClaimSchema>

export const DeviceSchema = Schema.Struct({
  claims: Schema.optionalKey(
    Schema.Array(DeviceClaimSchema).annotate({
      description:
        'Output only. The provisioning claims for a device. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. Call `partners.devices.unclaim` or `partners.devices.unclaimAsync` to remove the device from zero-touch enrollment.',
      readOnly: true,
    }),
  ),
  configuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Not available to resellers.' }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the device. Assigned by the server.',
      readOnly: true,
    }),
  ),
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({
      description:
        'The hardware IDs that identify a manufactured device. To learn more, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
    }),
  ),
  deviceMetadata: Schema.optionalKey(
    DeviceMetadataSchema.annotate({
      description:
        'The metadata attached to the device. Structured as key-value pairs. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The API resource name in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`. Assigned by the server.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An Android or Chrome OS device registered for zero-touch enrollment.' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const CustomerListDevicesResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(DeviceSchema).annotate({ description: "The customer's devices." }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token used to access the next page of results. Omitted if no further results are available.',
    }),
  ),
}).annotate({ description: "Response message of customer's liting devices." })

export type CustomerListDevicesResponse = Schema.Schema.Type<
  typeof CustomerListDevicesResponseSchema
>

export const DpcSchema = Schema.Struct({
  dpcName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The title of the DPC app in Google Play. For example, _Google Apps Device Policy_. Useful in an application's user interface.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/dpcs/[DPC_ID]`. Assigned by the server. To maintain a reference to a DPC across customer accounts, persist and match the last path component (`DPC_ID`).',
      readOnly: true,
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The DPC's Android application ID that looks like a Java package name. Zero-touch enrollment installs the DPC app onto a device using this identifier.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "An EMM's DPC ([device policy controller](http://developer.android.com/work/dpc/build-dpc.html)). Zero-touch enrollment installs a DPC (listed in the `Configuration`) on a device to maintain the customer's mobile policies. All the DPCs listed by the API support zero-touch enrollment and are available in Google Play.",
})

export type Dpc = Schema.Schema.Type<typeof DpcSchema>

export const CustomerListDpcsResponseSchema = Schema.Struct({
  dpcs: Schema.optionalKey(
    Schema.Array(DpcSchema).annotate({
      description: 'The list of DPCs available to the customer that support zero-touch enrollment.',
    }),
  ),
}).annotate({ description: "Response message of customer's listing DPCs." })

export type CustomerListDpcsResponse = Schema.Schema.Type<typeof CustomerListDpcsResponseSchema>

export const CustomerRemoveConfigurationRequestSchema = Schema.Struct({
  device: Schema.optionalKey(
    DeviceReferenceSchema.annotate({
      description:
        'Required. The device to remove the configuration from. There are custom validations in RemoveConfigurationRequestValidator',
    }),
  ),
}).annotate({
  description: 'Request message for customer to remove the configuration from device.',
})

export type CustomerRemoveConfigurationRequest = Schema.Schema.Type<
  typeof CustomerRemoveConfigurationRequestSchema
>

export const CustomerUnclaimDeviceRequestSchema = Schema.Struct({
  device: Schema.optionalKey(
    DeviceReferenceSchema.annotate({
      description:
        'Required. The device to unclaim. There are custom validations in UnclaimDeviceRequestValidator.',
    }),
  ),
}).annotate({ description: 'Request message for customer to unclaim a device.' })

export type CustomerUnclaimDeviceRequest = Schema.Schema.Type<
  typeof CustomerUnclaimDeviceRequestSchema
>

export const DevicesLongRunningOperationMetadataSchema = Schema.Struct({
  devicesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The number of metadata updates in the operation. This might be different from the number of updates in the request if the API can't parse some of the updates.",
    }),
  ),
  processingStatus: Schema.optionalKey(
    Schema.Literals([
      'BATCH_PROCESS_STATUS_UNSPECIFIED',
      'BATCH_PROCESS_PENDING',
      'BATCH_PROCESS_IN_PROGRESS',
      'BATCH_PROCESS_PROCESSED',
    ]).annotate({ description: 'The processing status of the operation.' }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The processing progress of the operation. Measured as a number from 0 to 100. A value of 10O doesn't always mean the operation completed—check for the inclusion of a `done` field.",
    }),
  ),
}).annotate({
  description:
    'Tracks the status of a long-running operation to asynchronously update a batch of reseller metadata attached to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
})

export type DevicesLongRunningOperationMetadata = Schema.Schema.Type<
  typeof DevicesLongRunningOperationMetadataSchema
>

export const PerDeviceStatusInBatchSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'If processing succeeds, the device ID of the device.' }),
  ),
  errorIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'If processing fails, the error type.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If processing fails, a developer message explaining what went wrong.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The result status of the device after processing.' }),
  ),
}).annotate({ description: 'Captures the processing status for each device in the operation.' })

export type PerDeviceStatusInBatch = Schema.Schema.Type<typeof PerDeviceStatusInBatchSchema>

export const PartnerUnclaimSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Device ID of the device.' }),
  ),
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({ description: 'Required. Device identifier of the device.' }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals([
      'SECTION_TYPE_UNSPECIFIED',
      'SECTION_TYPE_SIM_LOCK',
      'SECTION_TYPE_ZERO_TOUCH',
    ]).annotate({ description: "Required. The section type of the device's provisioning record." }),
  ),
  vacationModeDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
    }),
  ),
  vacationModeExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The expiration time of the vacation unlock.',
    }),
  ),
}).annotate({ description: 'Identifies one unclaim request.' })

export type PartnerUnclaim = Schema.Schema.Type<typeof PartnerUnclaimSchema>

export const UpdateMetadataArgumentsSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Device ID of the device.' }),
  ),
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({ description: 'Required. Device identifier.' }),
  ),
  deviceMetadata: Schema.optionalKey(
    DeviceMetadataSchema.annotate({ description: 'Required. The metadata to update.' }),
  ),
}).annotate({ description: 'Identifies metadata updates to one device.' })

export type UpdateMetadataArguments = Schema.Schema.Type<typeof UpdateMetadataArgumentsSchema>

export const OperationPerDeviceSchema = Schema.Struct({
  claim: Schema.optionalKey(
    PartnerClaimSchema.annotate({
      description: 'A copy of the original device-claim request received by the server.',
    }),
  ),
  result: Schema.optionalKey(
    PerDeviceStatusInBatchSchema.annotate({
      description: 'The processing result for each device.',
    }),
  ),
  unclaim: Schema.optionalKey(
    PartnerUnclaimSchema.annotate({
      description: 'A copy of the original device-unclaim request received by the server.',
    }),
  ),
  updateMetadata: Schema.optionalKey(
    UpdateMetadataArgumentsSchema.annotate({
      description: 'A copy of the original metadata-update request received by the server.',
    }),
  ),
}).annotate({
  description:
    'A task for each device in the operation. Corresponds to each device change in the request.',
})

export type OperationPerDevice = Schema.Schema.Type<typeof OperationPerDeviceSchema>

export const DevicesLongRunningOperationResponseSchema = Schema.Struct({
  perDeviceStatus: Schema.optionalKey(
    Schema.Array(OperationPerDeviceSchema).annotate({
      description:
        'The processing status for each device in the operation. One `PerDeviceStatus` per device. The list order matches the items in the original request.',
    }),
  ),
  successCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A summary of how many items in the operation the server processed successfully. Updated as the operation progresses.',
    }),
  ),
}).annotate({
  description:
    'Tracks the status of a long-running operation to claim, unclaim, or attach metadata to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
})

export type DevicesLongRunningOperationResponse = Schema.Schema.Type<
  typeof DevicesLongRunningOperationResponseSchema
>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FindDevicesByDeviceIdentifierRequestSchema = Schema.Struct({
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({
      description: 'Required. Required. The device identifier to search for.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token specifying which result page to return.' }),
  ),
}).annotate({ description: 'Request to find devices.' })

export type FindDevicesByDeviceIdentifierRequest = Schema.Schema.Type<
  typeof FindDevicesByDeviceIdentifierRequestSchema
>

export const FindDevicesByDeviceIdentifierResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(DeviceSchema).annotate({ description: 'Found devices.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token used to access the next page of results. Omitted if no further results are available.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total count of items in the list irrespective of pagination.',
    }),
  ),
}).annotate({ description: 'Response containing found devices.' })

export type FindDevicesByDeviceIdentifierResponse = Schema.Schema.Type<
  typeof FindDevicesByDeviceIdentifierResponseSchema
>

export const FindDevicesByOwnerRequestSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of customer IDs to search for.',
    }),
  ),
  googleWorkspaceCustomerId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of IDs of Google Workspace accounts to search for.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token specifying which result page to return.' }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals([
      'SECTION_TYPE_UNSPECIFIED',
      'SECTION_TYPE_SIM_LOCK',
      'SECTION_TYPE_ZERO_TOUCH',
    ]).annotate({ description: "Required. The section type of the device's provisioning record." }),
  ),
}).annotate({ description: 'Request to find devices by customers.' })

export type FindDevicesByOwnerRequest = Schema.Schema.Type<typeof FindDevicesByOwnerRequestSchema>

export const FindDevicesByOwnerResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(DeviceSchema).annotate({ description: "The customer's devices." }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token used to access the next page of results. Omitted if no further results are available.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total count of items in the list irrespective of pagination.',
    }),
  ),
}).annotate({ description: 'Response containing found devices.' })

export type FindDevicesByOwnerResponse = Schema.Schema.Type<typeof FindDevicesByOwnerResponseSchema>

export const ListCustomersResponseSchema = Schema.Struct({
  customers: Schema.optionalKey(
    Schema.Array(CompanySchema).annotate({
      description: 'List of customers related to this reseller partner.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Omitted if no further results are available.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total count of items in the list irrespective of pagination.',
    }),
  ),
}).annotate({ description: 'Response message of all customers related to this partner.' })

export type ListCustomersResponse = Schema.Schema.Type<typeof ListCustomersResponseSchema>

export const ListVendorCustomersResponseSchema = Schema.Struct({
  customers: Schema.optionalKey(
    Schema.Array(CompanySchema).annotate({ description: 'List of customers of the vendor.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Omitted if no further results are available.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total count of items in the list irrespective of pagination.',
    }),
  ),
}).annotate({ description: 'Response message to list customers of the vendor.' })

export type ListVendorCustomersResponse = Schema.Schema.Type<
  typeof ListVendorCustomersResponseSchema
>

export const ListVendorsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Omitted if no further results are available.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total count of items in the list irrespective of pagination.',
    }),
  ),
  vendors: Schema.optionalKey(
    Schema.Array(CompanySchema).annotate({
      description:
        'List of vendors of the reseller partner. Fields `name`, `companyId` and `companyName` are populated to the Company object.',
    }),
  ),
}).annotate({ description: 'Response message to list vendors of the partner.' })

export type ListVendorsResponse = Schema.Schema.Type<typeof ListVendorsResponseSchema>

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
      description:
        'This field will always be not set if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`. In this case, error information for each device is set in `response.perDeviceStatus.result.status`.',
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
        'This field will contain a `DevicesLongRunningOperationMetadata` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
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
        'This field will contain a `DevicesLongRunningOperationResponse` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const UnclaimDeviceRequestSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The device ID returned by `ClaimDevice`.' }),
  ),
  deviceIdentifier: Schema.optionalKey(
    DeviceIdentifierSchema.annotate({
      description: 'Required. The device identifier you used when you claimed this device.',
    }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals([
      'SECTION_TYPE_UNSPECIFIED',
      'SECTION_TYPE_SIM_LOCK',
      'SECTION_TYPE_ZERO_TOUCH',
    ]).annotate({ description: "Required. The section type of the device's provisioning record." }),
  ),
  vacationModeDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
    }),
  ),
  vacationModeExpireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiration time of the vacation unlock.' }),
  ),
}).annotate({ description: 'Request message to unclaim a device.' })

export type UnclaimDeviceRequest = Schema.Schema.Type<typeof UnclaimDeviceRequestSchema>

export const UnclaimDevicesRequestSchema = Schema.Struct({
  unclaims: Schema.optionalKey(
    Schema.Array(PartnerUnclaimSchema).annotate({
      description: 'Required. The list of devices to unclaim.',
    }),
  ),
}).annotate({ description: 'Request to unclaim devices asynchronously in batch.' })

export type UnclaimDevicesRequest = Schema.Schema.Type<typeof UnclaimDevicesRequestSchema>

export const UpdateDeviceMetadataInBatchRequestSchema = Schema.Struct({
  updates: Schema.optionalKey(
    Schema.Array(UpdateMetadataArgumentsSchema).annotate({
      description: 'Required. The list of metadata updates.',
    }),
  ),
}).annotate({ description: 'Request to update device metadata in batch.' })

export type UpdateDeviceMetadataInBatchRequest = Schema.Schema.Type<
  typeof UpdateDeviceMetadataInBatchRequestSchema
>

export const UpdateDeviceMetadataRequestSchema = Schema.Struct({
  deviceMetadata: Schema.optionalKey(
    DeviceMetadataSchema.annotate({
      description: 'Required. The metadata to attach to the device.',
    }),
  ),
}).annotate({ description: 'Request to set metadata for a device.' })

export type UpdateDeviceMetadataRequest = Schema.Schema.Type<
  typeof UpdateDeviceMetadataRequestSchema
>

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

export const getV1CustomersHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(CustomerListCustomersResponseSchema),
})

export const postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ metadataOwnerId: Schema.String, deviceId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(UpdateDeviceMetadataRequestSchema),
  response: Schema.toStandardSchemaV1(DeviceMetadataSchema),
})

export const getV1PartnersPartnerIdCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListCustomersResponseSchema),
})

export const postV1PartnersPartnerIdDevicesClaimHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ClaimDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(ClaimDeviceResponseSchema),
})

export const postV1PartnersPartnerIdDevicesClaimAsyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ClaimDevicesRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1PartnersPartnerIdDevicesFindByIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(FindDevicesByDeviceIdentifierRequestSchema),
  response: Schema.toStandardSchemaV1(FindDevicesByDeviceIdentifierResponseSchema),
})

export const postV1PartnersPartnerIdDevicesFindByOwnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(FindDevicesByOwnerRequestSchema),
  response: Schema.toStandardSchemaV1(FindDevicesByOwnerResponseSchema),
})

export const postV1PartnersPartnerIdDevicesUnclaimHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UnclaimDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1PartnersPartnerIdDevicesUnclaimAsyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UnclaimDevicesRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1PartnersPartnerIdDevicesUpdateMetadataAsyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UpdateDeviceMetadataInBatchRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const deleteV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ConfigurationSchema),
  response: Schema.toStandardSchemaV1(ConfigurationSchema),
})

export const getV1ParentConfigurationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(CustomerListConfigurationsResponseSchema),
})

export const postV1ParentConfigurationsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ConfigurationSchema),
  response: Schema.toStandardSchemaV1(ConfigurationSchema),
})

export const getV1ParentCustomersHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListVendorCustomersResponseSchema),
})

export const postV1ParentCustomersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateCustomerRequestSchema),
  response: Schema.toStandardSchemaV1(CompanySchema),
})

export const getV1ParentDevicesHandler = defineHandler({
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
      pageSize: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerListDevicesResponseSchema),
})

export const postV1ParentDevicesApplyConfigurationHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CustomerApplyConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1ParentDevicesRemoveConfigurationHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CustomerRemoveConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1ParentDevicesUnclaimHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CustomerUnclaimDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1ParentDpcsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(CustomerListDpcsResponseSchema),
})

export const getV1ParentVendorsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListVendorsResponseSchema),
})
