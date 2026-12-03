import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeviceIdentifierSchema = z
  .object({
    chromeOsAttestedDeviceId: z
      .string()
      .meta({
        description:
          'An identifier provided by OEMs, carried through the production and sales process. Only applicable to Chrome OS devices.',
      })
      .exactOptional(),
    deviceType: z
      .enum(['DEVICE_TYPE_UNSPECIFIED', 'DEVICE_TYPE_ANDROID', 'DEVICE_TYPE_CHROME_OS'])
      .meta({ description: 'The type of the device' })
      .exactOptional(),
    imei: z
      .string()
      .meta({ description: 'The device’s IMEI number. Validated on input.' })
      .exactOptional(),
    manufacturer: z
      .string()
      .meta({
        description:
          "The device manufacturer’s name. Matches the device's built-in value returned from `android.os.Build.MANUFACTURER`. Allowed values are listed in [Android manufacturers](/zero-touch/resources/manufacturer-names#manufacturers-names).",
      })
      .exactOptional(),
    meid: z.string().meta({ description: 'The device’s MEID number.' }).exactOptional(),
    model: z
      .string()
      .meta({
        description:
          "The device model's name. Allowed values are listed in [Android models](/zero-touch/resources/manufacturer-names#model-names) and [Chrome OS models](https://support.google.com/chrome/a/answer/10130175#identify_compatible).",
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({
        description:
          "The manufacturer's serial number for the device. This value might not be unique across different device models.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates hardware and product IDs to identify a manufactured device. To understand requirements on identifier sets, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
  })

export type DeviceIdentifier = z.infer<typeof DeviceIdentifierSchema>

export const DeviceMetadataSchema = z
  .object({
    entries: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata entries recorded as key-value pairs.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata entries that can be attached to a `Device`. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
  })

export type DeviceMetadata = z.infer<typeof DeviceMetadataSchema>

export const ClaimDeviceRequestSchema = z
  .object({
    customerId: z
      .string()
      .meta({ description: 'The ID of the customer for whom the device is being claimed.' })
      .exactOptional(),
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description: 'Required. Required. The device identifier of the device to claim.',
    }).exactOptional(),
    deviceMetadata: DeviceMetadataSchema.meta({
      description: 'Optional. The metadata to attach to the device.',
    }).exactOptional(),
    googleWorkspaceCustomerId: z
      .string()
      .meta({ description: 'The Google Workspace customer ID.' })
      .exactOptional(),
    preProvisioningToken: z
      .string()
      .meta({ description: 'Optional. Must and can only be set for Chrome OS devices.' })
      .exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'])
      .meta({ description: "Required. The section type of the device's provisioning record." })
      .exactOptional(),
    simlockProfileId: z
      .string()
      .meta({
        description:
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message to claim a device on behalf of a customer.' })

export type ClaimDeviceRequest = z.infer<typeof ClaimDeviceRequestSchema>

export const ClaimDeviceResponseSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'The device ID of the claimed device.' })
      .exactOptional(),
    deviceName: z
      .string()
      .meta({
        description:
          'The resource name of the device in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing device id of the claim.' })

export type ClaimDeviceResponse = z.infer<typeof ClaimDeviceResponseSchema>

export const PartnerClaimSchema = z
  .object({
    customerId: z
      .string()
      .meta({ description: 'The ID of the customer for whom the device is being claimed.' })
      .exactOptional(),
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description: 'Required. Required. Device identifier of the device.',
    }).exactOptional(),
    deviceMetadata: DeviceMetadataSchema.meta({
      description: 'Required. The metadata to attach to the device at claim.',
    }).exactOptional(),
    googleWorkspaceCustomerId: z
      .string()
      .meta({ description: 'The Google Workspace customer ID.' })
      .exactOptional(),
    preProvisioningToken: z
      .string()
      .meta({ description: 'Optional. Must and can only be set for Chrome OS devices.' })
      .exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'])
      .meta({ description: "Required. The section type of the device's provisioning record." })
      .exactOptional(),
    simlockProfileId: z
      .string()
      .meta({
        description:
          'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Identifies one claim request.' })

export type PartnerClaim = z.infer<typeof PartnerClaimSchema>

export const ClaimDevicesRequestSchema = z
  .object({
    claims: z
      .array(PartnerClaimSchema)
      .meta({ description: 'Required. A list of device claims.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Request to claim devices asynchronously in batch. Claiming a device adds the device to zero-touch enrollment and shows the device in the customer's view of the portal.",
  })

export type ClaimDevicesRequest = z.infer<typeof ClaimDevicesRequestSchema>

export const GoogleWorkspaceAccountSchema = z
  .object({
    customerId: z.string().meta({ description: 'Required. The customer ID.' }).exactOptional(),
    preProvisioningTokens: z
      .array(z.string())
      .meta({
        description: 'Output only. The pre-provisioning tokens previously used to claim devices.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Google Workspace customer.' })

export type GoogleWorkspaceAccount = z.infer<typeof GoogleWorkspaceAccountSchema>

export const CompanySchema = z
  .object({
    adminEmails: z
      .array(z.string())
      .meta({
        description:
          "Optional. Email address of customer's users in the admin role. Each email address must be associated with a Google Account.",
      })
      .exactOptional(),
    companyId: z
      .string()
      .meta({
        description: 'Output only. The ID of the company. Assigned by the server.',
        readOnly: true,
      })
      .exactOptional(),
    companyName: z
      .string()
      .meta({
        description:
          "Required. The name of the company. For example _XYZ Corp_. Displayed to the company's employees in the zero-touch enrollment portal.",
      })
      .exactOptional(),
    googleWorkspaceAccount: GoogleWorkspaceAccountSchema.meta({
      description:
        'Output only. The Google Workspace account associated with this customer. Only used for customer Companies.',
      readOnly: true,
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Input only. The preferred locale of the customer represented as a BCP47 language code. This field is validated on input and requests containing unsupported language codes will be rejected. Supported language codes: Arabic (ar) Chinese (Hong Kong) (zh-HK) Chinese (Simplified) (zh-CN) Chinese (Traditional) (zh-TW) Czech (cs) Danish (da) Dutch (nl) English (UK) (en-GB) English (US) (en-US) Filipino (fil) Finnish (fi) French (fr) German (de) Hebrew (iw) Hindi (hi) Hungarian (hu) Indonesian (id) Italian (it) Japanese (ja) Korean (ko) Norwegian (Bokmal) (no) Polish (pl) Portuguese (Brazil) (pt-BR) Portuguese (Portugal) (pt-PT) Russian (ru) Spanish (es) Spanish (Latin America) (es-419) Swedish (sv) Thai (th) Turkish (tr) Ukrainian (uk) Vietnamese (vi)',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The API resource name of the company. The resource name is one of the following formats: * `partners/[PARTNER_ID]/customers/[CUSTOMER_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]` * `partners/[PARTNER_ID]/vendors/[VENDOR_ID]/customers/[CUSTOMER_ID]` Assigned by the server.',
        readOnly: true,
      })
      .exactOptional(),
    ownerEmails: z
      .array(z.string())
      .meta({
        description:
          "Required. Input only. Email address of customer's users in the owner role. At least one `owner_email` is required. Owners share the same access as admins but can also add, delete, and edit your organization's portal users.",
      })
      .exactOptional(),
    skipWelcomeEmail: z
      .boolean()
      .meta({
        description:
          'Input only. If set to true, welcome email will not be sent to the customer. It is recommended to skip the welcome email if devices will be claimed with additional DEVICE_PROTECTION service, as the customer will receive separate emails at device claim time. This field is ignored if this is not a Zero-touch customer.',
      })
      .exactOptional(),
    termsStatus: z
      .enum([
        'TERMS_STATUS_UNSPECIFIED',
        'TERMS_STATUS_NOT_ACCEPTED',
        'TERMS_STATUS_ACCEPTED',
        'TERMS_STATUS_STALE',
      ])
      .meta({
        description:
          'Output only. Whether any user from the company has accepted the latest Terms of Service (ToS). See TermsStatus.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A reseller, vendor, or customer in the zero-touch reseller and customer APIs.',
  })

export type Company = z.infer<typeof CompanySchema>

export const ConfigurationSchema = z
  .object({
    companyName: z
      .string()
      .meta({
        description:
          'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
      })
      .exactOptional(),
    configurationId: z
      .string()
      .meta({
        description: 'Output only. The ID of the configuration. Assigned by the server.',
        readOnly: true,
      })
      .exactOptional(),
    configurationName: z
      .string()
      .meta({
        description:
          "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
      })
      .exactOptional(),
    contactEmail: z
      .string()
      .meta({
        description:
          'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
      })
      .exactOptional(),
    contactPhone: z
      .string()
      .meta({
        description:
          'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
      })
      .exactOptional(),
    customMessage: z
      .string()
      .meta({
        description:
          'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
      })
      .exactOptional(),
    dpcExtras: z
      .string()
      .meta({
        description: 'The JSON-formatted EMM provisioning extras that are passed to the DPC.',
      })
      .exactOptional(),
    dpcResourcePath: z
      .string()
      .meta({
        description:
          'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
      })
      .exactOptional(),
    isDefault: z
      .boolean()
      .meta({
        description:
          "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`. Assigned by the server.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A configuration collects the provisioning options for Android devices. Each configuration combines the following: * The EMM device policy controller (DPC) installed on the devices. * EMM policies enforced on the devices. * Metadata displayed on the device to help users during setup. Customers can add as many configurations as they need. However, zero-touch enrollment works best when a customer sets a default configuration that's applied to any new devices the organization purchases.",
  })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const CreateCustomerRequestSchema = z
  .object({
    customer: CompanySchema.meta({
      description:
        "Required. The company data to populate the new customer. Must contain a value for `companyName` and at least one `owner_email` that's associated with a Google Account. The values for `companyId` and `name` must be empty.",
    }).exactOptional(),
  })
  .meta({ description: 'Request message to create a customer.' })

export type CreateCustomerRequest = z.infer<typeof CreateCustomerRequestSchema>

export const DeviceReferenceSchema = z
  .object({
    deviceId: z.string().meta({ description: 'The ID of the device.' }).exactOptional(),
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description: 'The hardware IDs of the device.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A `DeviceReference` is an API abstraction that lets you supply a _device_ argument to a method using one of the following identifier types: * A numeric API resource ID. * Real-world hardware IDs, such as IMEI number, belonging to the manufactured device. Methods that operate on devices take a `DeviceReference` as a parameter type because it's more flexible for the caller. To learn more about device identifiers, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).",
  })

export type DeviceReference = z.infer<typeof DeviceReferenceSchema>

export const CustomerApplyConfigurationRequestSchema = z
  .object({
    configuration: z
      .string()
      .meta({
        description:
          'Required. The configuration applied to the device in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`.',
      })
      .exactOptional(),
    device: DeviceReferenceSchema.meta({
      description:
        'Required. The device the configuration is applied to. There are custom validations in ApplyConfigurationRequestValidator',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for customer to assign a configuration to device.' })

export type CustomerApplyConfigurationRequest = z.infer<
  typeof CustomerApplyConfigurationRequestSchema
>

export const CustomerListConfigurationsResponseSchema = z
  .object({
    configurations: z
      .array(ConfigurationSchema)
      .meta({ description: 'The configurations.' })
      .exactOptional(),
  })
  .meta({ description: "Response message of customer's listing configuration." })

export type CustomerListConfigurationsResponse = z.infer<
  typeof CustomerListConfigurationsResponseSchema
>

export const CustomerListCustomersResponseSchema = z
  .object({
    customers: z
      .array(CompanySchema)
      .meta({ description: 'The customer accounts the calling user is a member of.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing my customers.' })

export type CustomerListCustomersResponse = z.infer<typeof CustomerListCustomersResponseSchema>

export const DeviceClaimSchema = z
  .object({
    additionalService: z
      .enum(['ADDITIONAL_SERVICE_UNSPECIFIED', 'DEVICE_PROTECTION'])
      .meta({ description: 'The Additional service registered for the device.' })
      .exactOptional(),
    googleWorkspaceCustomerId: z
      .string()
      .meta({
        description: 'The ID of the Google Workspace account that owns the Chrome OS device.',
      })
      .exactOptional(),
    ownerCompanyId: z
      .string()
      .meta({ description: 'The ID of the Customer that purchased the device.' })
      .exactOptional(),
    resellerId: z
      .string()
      .meta({ description: 'The ID of the reseller that claimed the device.' })
      .exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'])
      .meta({ description: 'Output only. The type of claim made on the device.', readOnly: true })
      .exactOptional(),
    vacationModeExpireTime: z
      .string()
      .meta({
        description:
          "The timestamp when the device will exit ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
      })
      .exactOptional(),
    vacationModeStartTime: z
      .string()
      .meta({
        description:
          "The timestamp when the device was put into ‘vacation mode’. This value is present iff the device is in 'vacation mode'.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A record of a device claimed by a reseller for a customer. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. To learn more, read [Claim devices for customers](/zero-touch/guides/how-it-works#claim).',
  })

export type DeviceClaim = z.infer<typeof DeviceClaimSchema>

export const DeviceSchema = z
  .object({
    claims: z
      .array(DeviceClaimSchema)
      .meta({
        description:
          'Output only. The provisioning claims for a device. Devices claimed for zero-touch enrollment have a claim with the type `SECTION_TYPE_ZERO_TOUCH`. Call `partners.devices.unclaim` or `partners.devices.unclaimAsync` to remove the device from zero-touch enrollment.',
        readOnly: true,
      })
      .exactOptional(),
    configuration: z.string().meta({ description: 'Not available to resellers.' }).exactOptional(),
    deviceId: z
      .string()
      .meta({
        description: 'Output only. The ID of the device. Assigned by the server.',
        readOnly: true,
      })
      .exactOptional(),
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description:
        'The hardware IDs that identify a manufactured device. To learn more, read [Identifiers](https://developers.google.com/zero-touch/guides/identifiers).',
    }).exactOptional(),
    deviceMetadata: DeviceMetadataSchema.meta({
      description:
        'The metadata attached to the device. Structured as key-value pairs. To learn more, read [Device metadata](https://developers.google.com/zero-touch/guides/metadata).',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The API resource name in the format `partners/[PARTNER_ID]/devices/[DEVICE_ID]`. Assigned by the server.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An Android or Chrome OS device registered for zero-touch enrollment.' })

export type Device = z.infer<typeof DeviceSchema>

export const CustomerListDevicesResponseSchema = z
  .object({
    devices: z.array(DeviceSchema).meta({ description: "The customer's devices." }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: "Response message of customer's liting devices." })

export type CustomerListDevicesResponse = z.infer<typeof CustomerListDevicesResponseSchema>

export const DpcSchema = z
  .object({
    dpcName: z
      .string()
      .meta({
        description:
          "Output only. The title of the DPC app in Google Play. For example, _Google Apps Device Policy_. Useful in an application's user interface.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/dpcs/[DPC_ID]`. Assigned by the server. To maintain a reference to a DPC across customer accounts, persist and match the last path component (`DPC_ID`).',
        readOnly: true,
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          "Output only. The DPC's Android application ID that looks like a Java package name. Zero-touch enrollment installs the DPC app onto a device using this identifier.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An EMM's DPC ([device policy controller](http://developer.android.com/work/dpc/build-dpc.html)). Zero-touch enrollment installs a DPC (listed in the `Configuration`) on a device to maintain the customer's mobile policies. All the DPCs listed by the API support zero-touch enrollment and are available in Google Play.",
  })

export type Dpc = z.infer<typeof DpcSchema>

export const CustomerListDpcsResponseSchema = z
  .object({
    dpcs: z
      .array(DpcSchema)
      .meta({
        description:
          'The list of DPCs available to the customer that support zero-touch enrollment.',
      })
      .exactOptional(),
  })
  .meta({ description: "Response message of customer's listing DPCs." })

export type CustomerListDpcsResponse = z.infer<typeof CustomerListDpcsResponseSchema>

export const CustomerRemoveConfigurationRequestSchema = z
  .object({
    device: DeviceReferenceSchema.meta({
      description:
        'Required. The device to remove the configuration from. There are custom validations in RemoveConfigurationRequestValidator',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for customer to remove the configuration from device.' })

export type CustomerRemoveConfigurationRequest = z.infer<
  typeof CustomerRemoveConfigurationRequestSchema
>

export const CustomerUnclaimDeviceRequestSchema = z
  .object({
    device: DeviceReferenceSchema.meta({
      description:
        'Required. The device to unclaim. There are custom validations in UnclaimDeviceRequestValidator.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for customer to unclaim a device.' })

export type CustomerUnclaimDeviceRequest = z.infer<typeof CustomerUnclaimDeviceRequestSchema>

export const DevicesLongRunningOperationMetadataSchema = z
  .object({
    devicesCount: z
      .int32()
      .meta({
        description:
          "The number of metadata updates in the operation. This might be different from the number of updates in the request if the API can't parse some of the updates.",
      })
      .exactOptional(),
    processingStatus: z
      .enum([
        'BATCH_PROCESS_STATUS_UNSPECIFIED',
        'BATCH_PROCESS_PENDING',
        'BATCH_PROCESS_IN_PROGRESS',
        'BATCH_PROCESS_PROCESSED',
      ])
      .meta({ description: 'The processing status of the operation.' })
      .exactOptional(),
    progress: z
      .int32()
      .meta({
        description:
          "The processing progress of the operation. Measured as a number from 0 to 100. A value of 10O doesn't always mean the operation completed—check for the inclusion of a `done` field.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Tracks the status of a long-running operation to asynchronously update a batch of reseller metadata attached to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  })

export type DevicesLongRunningOperationMetadata = z.infer<
  typeof DevicesLongRunningOperationMetadataSchema
>

export const PerDeviceStatusInBatchSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'If processing succeeds, the device ID of the device.' })
      .exactOptional(),
    errorIdentifier: z
      .string()
      .meta({ description: 'If processing fails, the error type.' })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'If processing fails, a developer message explaining what went wrong.' })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({ description: 'The result status of the device after processing.' })
      .exactOptional(),
  })
  .meta({ description: 'Captures the processing status for each device in the operation.' })

export type PerDeviceStatusInBatch = z.infer<typeof PerDeviceStatusInBatchSchema>

export const PartnerUnclaimSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'Required. Device ID of the device.' })
      .exactOptional(),
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description: 'Required. Device identifier of the device.',
    }).exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'])
      .meta({ description: "Required. The section type of the device's provisioning record." })
      .exactOptional(),
    vacationModeDays: z
      .int32()
      .meta({
        description:
          'Optional. The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
      })
      .exactOptional(),
    vacationModeExpireTime: z
      .string()
      .meta({ description: 'Optional. The expiration time of the vacation unlock.' })
      .exactOptional(),
  })
  .meta({ description: 'Identifies one unclaim request.' })

export type PartnerUnclaim = z.infer<typeof PartnerUnclaimSchema>

export const UpdateMetadataArgumentsSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'Required. Device ID of the device.' })
      .exactOptional(),
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description: 'Required. Device identifier.',
    }).exactOptional(),
    deviceMetadata: DeviceMetadataSchema.meta({
      description: 'Required. The metadata to update.',
    }).exactOptional(),
  })
  .meta({ description: 'Identifies metadata updates to one device.' })

export type UpdateMetadataArguments = z.infer<typeof UpdateMetadataArgumentsSchema>

export const OperationPerDeviceSchema = z
  .object({
    claim: PartnerClaimSchema.meta({
      description: 'A copy of the original device-claim request received by the server.',
    }).exactOptional(),
    result: PerDeviceStatusInBatchSchema.meta({
      description: 'The processing result for each device.',
    }).exactOptional(),
    unclaim: PartnerUnclaimSchema.meta({
      description: 'A copy of the original device-unclaim request received by the server.',
    }).exactOptional(),
    updateMetadata: UpdateMetadataArgumentsSchema.meta({
      description: 'A copy of the original metadata-update request received by the server.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A task for each device in the operation. Corresponds to each device change in the request.',
  })

export type OperationPerDevice = z.infer<typeof OperationPerDeviceSchema>

export const DevicesLongRunningOperationResponseSchema = z
  .object({
    perDeviceStatus: z
      .array(OperationPerDeviceSchema)
      .meta({
        description:
          'The processing status for each device in the operation. One `PerDeviceStatus` per device. The list order matches the items in the original request.',
      })
      .exactOptional(),
    successCount: z
      .int32()
      .meta({
        description:
          'A summary of how many items in the operation the server processed successfully. Updated as the operation progresses.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Tracks the status of a long-running operation to claim, unclaim, or attach metadata to devices. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
  })

export type DevicesLongRunningOperationResponse = z.infer<
  typeof DevicesLongRunningOperationResponseSchema
>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FindDevicesByDeviceIdentifierRequestSchema = z
  .object({
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description: 'Required. Required. The device identifier to search for.',
    }).exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ description: 'A token specifying which result page to return.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to find devices.' })

export type FindDevicesByDeviceIdentifierRequest = z.infer<
  typeof FindDevicesByDeviceIdentifierRequestSchema
>

export const FindDevicesByDeviceIdentifierResponseSchema = z
  .object({
    devices: z.array(DeviceSchema).meta({ description: 'Found devices.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total count of items in the list irrespective of pagination.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing found devices.' })

export type FindDevicesByDeviceIdentifierResponse = z.infer<
  typeof FindDevicesByDeviceIdentifierResponseSchema
>

export const FindDevicesByOwnerRequestSchema = z
  .object({
    customerId: z
      .array(z.string())
      .meta({ description: 'The list of customer IDs to search for.' })
      .exactOptional(),
    googleWorkspaceCustomerId: z
      .array(z.string())
      .meta({ description: 'The list of IDs of Google Workspace accounts to search for.' })
      .exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ description: 'A token specifying which result page to return.' })
      .exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'])
      .meta({ description: "Required. The section type of the device's provisioning record." })
      .exactOptional(),
  })
  .meta({ description: 'Request to find devices by customers.' })

export type FindDevicesByOwnerRequest = z.infer<typeof FindDevicesByOwnerRequestSchema>

export const FindDevicesByOwnerResponseSchema = z
  .object({
    devices: z.array(DeviceSchema).meta({ description: "The customer's devices." }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token used to access the next page of results. Omitted if no further results are available.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total count of items in the list irrespective of pagination.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing found devices.' })

export type FindDevicesByOwnerResponse = z.infer<typeof FindDevicesByOwnerResponseSchema>

export const ListCustomersResponseSchema = z
  .object({
    customers: z
      .array(CompanySchema)
      .meta({ description: 'List of customers related to this reseller partner.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total count of items in the list irrespective of pagination.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message of all customers related to this partner.' })

export type ListCustomersResponse = z.infer<typeof ListCustomersResponseSchema>

export const ListVendorCustomersResponseSchema = z
  .object({
    customers: z
      .array(CompanySchema)
      .meta({ description: 'List of customers of the vendor.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total count of items in the list irrespective of pagination.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message to list customers of the vendor.' })

export type ListVendorCustomersResponse = z.infer<typeof ListVendorCustomersResponseSchema>

export const ListVendorsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Omitted if no further results are available.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total count of items in the list irrespective of pagination.' })
      .exactOptional(),
    vendors: z
      .array(CompanySchema)
      .meta({
        description:
          'List of vendors of the reseller partner. Fields `name`, `companyId` and `companyName` are populated to the Company object.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message to list vendors of the partner.' })

export type ListVendorsResponse = z.infer<typeof ListVendorsResponseSchema>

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
      description:
        'This field will always be not set if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`. In this case, error information for each device is set in `response.perDeviceStatus.result.status`.',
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
          'This field will contain a `DevicesLongRunningOperationMetadata` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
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
          'This field will contain a `DevicesLongRunningOperationResponse` object if the operation is created by `claimAsync`, `unclaimAsync`, or `updateMetadataAsync`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const UnclaimDeviceRequestSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'Required. The device ID returned by `ClaimDevice`.' })
      .exactOptional(),
    deviceIdentifier: DeviceIdentifierSchema.meta({
      description: 'Required. The device identifier you used when you claimed this device.',
    }).exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'SECTION_TYPE_SIM_LOCK', 'SECTION_TYPE_ZERO_TOUCH'])
      .meta({ description: "Required. The section type of the device's provisioning record." })
      .exactOptional(),
    vacationModeDays: z
      .int32()
      .meta({
        description:
          'The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
      })
      .exactOptional(),
    vacationModeExpireTime: z
      .string()
      .meta({ description: 'The expiration time of the vacation unlock.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message to unclaim a device.' })

export type UnclaimDeviceRequest = z.infer<typeof UnclaimDeviceRequestSchema>

export const UnclaimDevicesRequestSchema = z
  .object({
    unclaims: z
      .array(PartnerUnclaimSchema)
      .meta({ description: 'Required. The list of devices to unclaim.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to unclaim devices asynchronously in batch.' })

export type UnclaimDevicesRequest = z.infer<typeof UnclaimDevicesRequestSchema>

export const UpdateDeviceMetadataInBatchRequestSchema = z
  .object({
    updates: z
      .array(UpdateMetadataArgumentsSchema)
      .meta({ description: 'Required. The list of metadata updates.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to update device metadata in batch.' })

export type UpdateDeviceMetadataInBatchRequest = z.infer<
  typeof UpdateDeviceMetadataInBatchRequestSchema
>

export const UpdateDeviceMetadataRequestSchema = z
  .object({
    deviceMetadata: DeviceMetadataSchema.meta({
      description: 'Required. The metadata to attach to the device.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to set metadata for a device.' })

export type UpdateDeviceMetadataRequest = z.infer<typeof UpdateDeviceMetadataRequestSchema>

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

export const getV1CustomersHandler = defineHandler({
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
  response: CustomerListCustomersResponseSchema,
})

export const postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataHandler = defineHandler({
  param: z.object({ metadataOwnerId: z.string(), deviceId: z.string() }),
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
  json: UpdateDeviceMetadataRequestSchema,
  response: DeviceMetadataSchema,
})

export const getV1PartnersPartnerIdCustomersHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  response: ListCustomersResponseSchema,
})

export const postV1PartnersPartnerIdDevicesClaimHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: ClaimDeviceRequestSchema,
  response: ClaimDeviceResponseSchema,
})

export const postV1PartnersPartnerIdDevicesClaimAsyncHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: ClaimDevicesRequestSchema,
  response: OperationSchema,
})

export const postV1PartnersPartnerIdDevicesFindByIdentifierHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: FindDevicesByDeviceIdentifierRequestSchema,
  response: FindDevicesByDeviceIdentifierResponseSchema,
})

export const postV1PartnersPartnerIdDevicesFindByOwnerHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: FindDevicesByOwnerRequestSchema,
  response: FindDevicesByOwnerResponseSchema,
})

export const postV1PartnersPartnerIdDevicesUnclaimHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: UnclaimDeviceRequestSchema,
  response: EmptySchema,
})

export const postV1PartnersPartnerIdDevicesUnclaimAsyncHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: UnclaimDevicesRequestSchema,
  response: OperationSchema,
})

export const postV1PartnersPartnerIdDevicesUpdateMetadataAsyncHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: UpdateDeviceMetadataInBatchRequestSchema,
  response: OperationSchema,
})

export const getV1NameHandler = defineHandler({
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
  response: DeviceSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: ConfigurationSchema,
  response: ConfigurationSchema,
})

export const getV1ParentConfigurationsHandler = defineHandler({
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
  response: CustomerListConfigurationsResponseSchema,
})

export const postV1ParentConfigurationsHandler = defineHandler({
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
  json: ConfigurationSchema,
  response: ConfigurationSchema,
})

export const getV1ParentCustomersHandler = defineHandler({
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
  response: ListVendorCustomersResponseSchema,
})

export const postV1ParentCustomersHandler = defineHandler({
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
  json: CreateCustomerRequestSchema,
  response: CompanySchema,
})

export const getV1ParentDevicesHandler = defineHandler({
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
    pageSize: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: CustomerListDevicesResponseSchema,
})

export const postV1ParentDevicesApplyConfigurationHandler = defineHandler({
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
  json: CustomerApplyConfigurationRequestSchema,
  response: EmptySchema,
})

export const postV1ParentDevicesRemoveConfigurationHandler = defineHandler({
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
  json: CustomerRemoveConfigurationRequestSchema,
  response: EmptySchema,
})

export const postV1ParentDevicesUnclaimHandler = defineHandler({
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
  json: CustomerUnclaimDeviceRequestSchema,
  response: EmptySchema,
})

export const getV1ParentDpcsHandler = defineHandler({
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
  response: CustomerListDpcsResponseSchema,
})

export const getV1ParentVendorsHandler = defineHandler({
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
  response: ListVendorsResponseSchema,
})
