import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AliasSchema = type({
  'alias?': 'string',
  'etag?': 'string',
  'id?': 'string',
  'kind?': 'string',
  'primaryEmail?': 'string',
}).describe('JSON template for Alias object in Directory API.')

export type Alias = typeof AliasSchema.infer

export const AliasesSchema = type({
  'aliases?': 'unknown[]',
  'etag?': 'string',
  'kind?': 'string',
}).describe('JSON response template to list aliases in Directory API.')

export type Aliases = typeof AliasesSchema.infer

export const AspSchema = type({
  'codeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique ID of the ASP.',
  ),
  'creationTime?': type('string').describe(
    'The time when the ASP was created. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
  ),
  'etag?': type('string').describe('ETag of the ASP.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#asp`.',
  ),
  'lastTimeUsed?': type('string').describe(
    'The time when the ASP was last used. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
  ),
  'name?': type('string').describe(
    'The name of the application that the user, represented by their `userId`, entered when the ASP was created.',
  ),
  'userKey?': type('string').describe('The unique ID of the user who issued the ASP.'),
}).describe(
  'An application-specific password (ASP) is used with applications that do not accept a verification code when logging into the application on certain devices. The ASP access code is used instead of the login and password you commonly use when accessing an application through a browser. For more information about ASPs and how to create one, see the [help center](https://support.google.com/a/answer/2537800#asp).',
)

export type Asp = typeof AspSchema.infer

export const AspsSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(AspSchema).array().describe('A list of ASP resources.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#aspList`.',
  ),
})

export type Asps = typeof AspsSchema.infer

export const AuxiliaryMessageSchema = type({
  'auxiliaryMessage?': type('string').describe(
    'Human readable message in English. Example: "Given printer is invalid or no longer supported."',
  ),
  'fieldMask?': type('string').describe('Field that this message concerns.'),
  'severity?': type(
    "'SEVERITY_UNSPECIFIED' | 'SEVERITY_INFO' | 'SEVERITY_WARNING' | 'SEVERITY_ERROR'",
  ).describe('Message severity'),
}).describe(
  'Auxiliary message about issues with printers or settings. Example: {message_type:AUXILIARY_MESSAGE_WARNING, field_mask:make_and_model, message:"Given printer is invalid or no longer supported."}',
)

export type AuxiliaryMessage = typeof AuxiliaryMessageSchema.infer

export const BatchChangeChromeOsDeviceStatusRequestSchema = type({
  'changeChromeOsDeviceStatusAction?': type(
    "'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE'",
  ).describe('Required. The action to take on the ChromeOS device in order to change its status.'),
  'deprovisionReason?': type(
    "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
  ).describe(
    "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
  ),
  'deviceIds?': type('string[]').describe(
    'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
  ),
}).describe('A request for changing the status of a batch of ChromeOS devices.')

export type BatchChangeChromeOsDeviceStatusRequest =
  typeof BatchChangeChromeOsDeviceStatusRequestSchema.infer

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

export const ChangeChromeOsDeviceStatusSucceededSchema = type({}).describe(
  'Response for a successful ChromeOS device status change.',
)

export type ChangeChromeOsDeviceStatusSucceeded =
  typeof ChangeChromeOsDeviceStatusSucceededSchema.infer

export const ChangeChromeOsDeviceStatusResultSchema = type({
  'deviceId?': type('string').describe('The unique ID of the ChromeOS device.'),
  'error?': StatusSchema.describe('The error result of the operation in case of failure.'),
  'response?': ChangeChromeOsDeviceStatusSucceededSchema.describe(
    'The device could change its status successfully.',
  ),
}).describe('The result of a single ChromeOS device for a Change state operation.')

export type ChangeChromeOsDeviceStatusResult = typeof ChangeChromeOsDeviceStatusResultSchema.infer

export const BatchChangeChromeOsDeviceStatusResponseSchema = type({
  'changeChromeOsDeviceStatusResults?': type(ChangeChromeOsDeviceStatusResultSchema)
    .array()
    .describe('The results for each of the ChromeOS devices provided in the request.'),
}).describe('The response of changing the status of a batch of ChromeOS devices.')

export type BatchChangeChromeOsDeviceStatusResponse =
  typeof BatchChangeChromeOsDeviceStatusResponseSchema.infer

export const PrintServerSchema = type({
  'createTime?': type('string').describe('Output only. Time when the print server was created.'),
  'description?': type('string').describe(
    'Editable. Description of the print server (as shown in the Admin console).',
  ),
  'displayName?': type('string').describe(
    'Editable. Display name of the print server (as shown in the Admin console).',
  ),
  'id?': type('string').describe('Immutable. ID of the print server. Leave empty when creating.'),
  'name?': type('string').describe(
    'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
  ),
  'orgUnitId?': type('string').describe(
    "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
  ),
  'uri?': type('string').describe('Editable. Print server URI.'),
}).describe('Configuration for a print server.')

export type PrintServer = typeof PrintServerSchema.infer

export const CreatePrintServerRequestSchema = type({
  'parent?': type('string').describe(
    "Required. The [unique ID](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers) of the customer's Google Workspace account. Format: `customers/{id}`",
  ),
  'printServer?': PrintServerSchema.describe(
    'Required. A print server to create. If you want to place the print server under a specific organizational unit (OU), then populate the `org_unit_id`. Otherwise the print server is created under the root OU. The `org_unit_id` can be retrieved using the [Directory API](https://developers.google.com/admin-sdk/directory/v1/guides/manage-org-units).',
  ),
}).describe('Request for adding a new print server.')

export type CreatePrintServerRequest = typeof CreatePrintServerRequestSchema.infer

export const BatchCreatePrintServersRequestSchema = type({
  'requests?': type(CreatePrintServerRequestSchema)
    .array()
    .describe('Required. A list of `PrintServer` resources to be created (max `50` per batch).'),
}).describe('Request to add multiple new print servers in a batch.')

export type BatchCreatePrintServersRequest = typeof BatchCreatePrintServersRequestSchema.infer

export const PrintServerFailureInfoSchema = type({
  'errorCode?': type
    .enumerated(
      'OK',
      'CANCELLED',
      'UNKNOWN',
      'INVALID_ARGUMENT',
      'DEADLINE_EXCEEDED',
      'NOT_FOUND',
      'ALREADY_EXISTS',
      'PERMISSION_DENIED',
      'UNAUTHENTICATED',
      'RESOURCE_EXHAUSTED',
      'FAILED_PRECONDITION',
      'ABORTED',
      'OUT_OF_RANGE',
      'UNIMPLEMENTED',
      'INTERNAL',
      'UNAVAILABLE',
      'DATA_LOSS',
    )
    .describe('Canonical code for why the update failed to apply.'),
  'errorMessage?': type('string').describe('Failure reason message.'),
  'printServer?': PrintServerSchema.describe('Failed print server.'),
  'printServerId?': type('string').describe('ID of a failed print server.'),
}).describe('Info about failures')

export type PrintServerFailureInfo = typeof PrintServerFailureInfoSchema.infer

export const BatchCreatePrintServersResponseSchema = type({
  'failures?': type(PrintServerFailureInfoSchema)
    .array()
    .describe(
      'A list of create failures. `PrintServer` IDs are not populated, as print servers were not created.',
    ),
  'printServers?': type(PrintServerSchema)
    .array()
    .describe('A list of successfully created print servers with their IDs populated.'),
})

export type BatchCreatePrintServersResponse = typeof BatchCreatePrintServersResponseSchema.infer

export const PrinterSchema = type({
  'auxiliaryMessages?': type(AuxiliaryMessageSchema)
    .array()
    .describe(
      'Output only. Auxiliary messages about issues with the printer configuration if any.',
    ),
  'createTime?': type('string').describe('Output only. Time when printer was created.'),
  'description?': type('string').describe('Editable. Description of printer.'),
  'displayName?': type('string').describe('Editable. Name of printer.'),
  'id?': type('string').describe('Id of the printer. (During printer creation leave empty)'),
  'makeAndModel?': type('string').describe(
    'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
  ),
  'name?': type('string').describe(
    'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
  ),
  'orgUnitId?': type('string').describe(
    'Organization Unit that owns this printer (Only can be set during Printer creation)',
  ),
  'uri?': type('string').describe('Editable. Printer URI.'),
  'useDriverlessConfig?': type('boolean').describe(
    "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
  ),
}).describe('Printer configuration.')

export type Printer = typeof PrinterSchema.infer

export const CreatePrinterRequestSchema = type({
  'parent?': type('string').describe(
    'Required. The name of the customer. Format: customers/{customer_id}',
  ),
  'printer?': PrinterSchema.describe(
    'Required. A printer to create. If you want to place the printer under particular OU then populate printer.org_unit_id filed. Otherwise the printer will be placed under root OU.',
  ),
}).describe('Request for adding a new printer.')

export type CreatePrinterRequest = typeof CreatePrinterRequestSchema.infer

export const BatchCreatePrintersRequestSchema = type({
  'requests?': type(CreatePrinterRequestSchema)
    .array()
    .describe('A list of Printers to be created. Max 50 at a time.'),
}).describe('Request for adding new printers in batch.')

export type BatchCreatePrintersRequest = typeof BatchCreatePrintersRequestSchema.infer

export const FailureInfoSchema = type({
  'errorCode?': type
    .enumerated(
      'OK',
      'CANCELLED',
      'UNKNOWN',
      'INVALID_ARGUMENT',
      'DEADLINE_EXCEEDED',
      'NOT_FOUND',
      'ALREADY_EXISTS',
      'PERMISSION_DENIED',
      'UNAUTHENTICATED',
      'RESOURCE_EXHAUSTED',
      'FAILED_PRECONDITION',
      'ABORTED',
      'OUT_OF_RANGE',
      'UNIMPLEMENTED',
      'INTERNAL',
      'UNAVAILABLE',
      'DATA_LOSS',
    )
    .describe('Canonical code for why the update failed to apply.'),
  'errorMessage?': type('string').describe('Failure reason message.'),
  'printer?': PrinterSchema.describe('Failed printer.'),
  'printerId?': type('string').describe('Id of a failed printer.'),
}).describe('Info about failures')

export type FailureInfo = typeof FailureInfoSchema.infer

export const BatchCreatePrintersResponseSchema = type({
  'failures?': type(FailureInfoSchema)
    .array()
    .describe(
      'A list of create failures. Printer IDs are not populated, as printer were not created.',
    ),
  'printers?': type(PrinterSchema)
    .array()
    .describe('A list of successfully created printers with their IDs populated.'),
}).describe('Response for adding new printers in batch.')

export type BatchCreatePrintersResponse = typeof BatchCreatePrintersResponseSchema.infer

export const BatchDeletePrintServersRequestSchema = type({
  'printServerIds?': type('string[]').describe(
    'A list of print server IDs that should be deleted (max `100` per batch).',
  ),
}).describe('Request to delete multiple existing print servers in a batch.')

export type BatchDeletePrintServersRequest = typeof BatchDeletePrintServersRequestSchema.infer

export const BatchDeletePrintServersResponseSchema = type({
  'failedPrintServers?': type(PrintServerFailureInfoSchema)
    .array()
    .describe('A list of update failures.'),
  'printServerIds?': type('string[]').describe(
    'A list of print server IDs that were successfully deleted.',
  ),
})

export type BatchDeletePrintServersResponse = typeof BatchDeletePrintServersResponseSchema.infer

export const BatchDeletePrintersRequestSchema = type({
  'printerIds?': type('string[]').describe(
    'A list of Printer.id that should be deleted. Max 100 at a time.',
  ),
}).describe('Request for deleting existing printers in batch.')

export type BatchDeletePrintersRequest = typeof BatchDeletePrintersRequestSchema.infer

export const BatchDeletePrintersResponseSchema = type({
  'failedPrinters?': type(FailureInfoSchema).array().describe('A list of update failures.'),
  'printerIds?': type('string[]').describe('A list of Printer.id that were successfully deleted.'),
}).describe('Response for deleting existing printers in batch.')

export type BatchDeletePrintersResponse = typeof BatchDeletePrintersResponseSchema.infer

export const BuildingAddressSchema = type({
  'addressLines?': type('string[]').describe(
    'Unstructured address lines describing the lower levels of an address.',
  ),
  'administrativeArea?': type('string').describe(
    'Optional. Highest administrative subdivision which is used for postal addresses of a country or region.',
  ),
  'languageCode?': type('string').describe(
    'Optional. BCP-47 language code of the contents of this address (if known).',
  ),
  'locality?': type('string').describe(
    'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use addressLines.',
  ),
  'postalCode?': type('string').describe('Optional. Postal code of the address.'),
  'regionCode?': type('string').describe(
    'Required. CLDR region code of the country/region of the address.',
  ),
  'sublocality?': type('string').describe('Optional. Sublocality of the address.'),
}).describe('Public API: Resources.buildings')

export type BuildingAddress = typeof BuildingAddressSchema.infer

export const BuildingCoordinatesSchema = type({
  'latitude?': type('number').describe('Latitude in decimal degrees.'),
  'longitude?': type('number').describe('Longitude in decimal degrees.'),
}).describe('Public API: Resources.buildings')

export type BuildingCoordinates = typeof BuildingCoordinatesSchema.infer

export const BuildingSchema = type({
  'address?': BuildingAddressSchema.describe(
    'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
  ),
  'buildingId?': type('string').describe(
    'Unique identifier for the building. The maximum length is 100 characters.',
  ),
  'buildingName?': type('string').describe(
    'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
  ),
  'coordinates?': BuildingCoordinatesSchema.describe(
    'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
  ),
  'description?': type('string').describe(
    'A brief description of the building. For example, "Chelsea Market".',
  ),
  'etags?': type('string').describe('ETag of the resource.'),
  'floorNames?': type('string[]').describe(
    'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
  ),
  'kind?': type('string').describe('Kind of resource this is.'),
}).describe('Public API: Resources.buildings')

export type Building = typeof BuildingSchema.infer

export const BuildingsSchema = type({
  'buildings?': type(BuildingSchema).array().describe('The Buildings in this page of results.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('Public API: Resources.buildings')

export type Buildings = typeof BuildingsSchema.infer

export const CalendarResourceSchema = type({
  'buildingId?': type('string').describe('Unique ID for the building a resource is located in.'),
  'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Capacity of a resource, number of seats in a room.',
  ),
  'etags?': type('string').describe('ETag of the resource.'),
  'featureInstances?': type('unknown').describe('Instances of features for the calendar resource.'),
  'floorName?': type('string').describe('Name of the floor a resource is located on.'),
  'floorSection?': type('string').describe(
    'Name of the section within a floor a resource is located in.',
  ),
  'generatedResourceName?': type('string').describe(
    'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
  ),
  'kind?': type('string').describe(
    'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
  ),
  'resourceCategory?': type('string').describe(
    'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
  ),
  'resourceDescription?': type('string').describe(
    'Description of the resource, visible only to admins.',
  ),
  'resourceEmail?': type('string').describe(
    'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
  ),
  'resourceId?': type('string').describe('The unique ID for the calendar resource.'),
  'resourceName?': type('string').describe(
    'The name of the calendar resource. For example, "Training Room 1A".',
  ),
  'resourceType?': type('string').describe(
    'The type of the calendar resource, intended for non-room resources.',
  ),
  'userVisibleDescription?': type('string').describe(
    'Description of the resource, visible to users and admins.',
  ),
}).describe('Public API: Resources.calendars')

export type CalendarResource = typeof CalendarResourceSchema.infer

export const CalendarResourcesSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(CalendarResourceSchema)
    .array()
    .describe('The CalendarResources in this page of results.'),
  'kind?': type('string').describe(
    'Identifies this as a collection of CalendarResources. This is always `admin#directory#resources#calendars#calendarResourcesList`.',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('Public API: Resources.calendars')

export type CalendarResources = typeof CalendarResourcesSchema.infer

export const ChannelSchema = type({
  'address?': type('string').describe(
    'The address where notifications are delivered for this channel.',
  ),
  'expiration?': type('string').describe(
    'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
  ),
  'id?': type('string').describe('A UUID or similar unique string that identifies this channel.'),
  'kind?': type('string').describe(
    'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
  ),
  'params?': type({ '[string]': 'string' }).describe(
    'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
  ),
  'payload?': type('boolean').describe(
    'A Boolean value to indicate whether payload is wanted. Optional.',
  ),
  'resourceId?': type('string').describe(
    'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
  ),
  'resourceUri?': type('string').describe(
    'A version-specific identifier for the watched resource.',
  ),
  'token?': type('string').describe(
    'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
  ),
  'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
}).describe('An notification channel used to watch for resource changes.')

export type Channel = typeof ChannelSchema.infer

export const OsUpdateStatusSchema = type({
  'rebootTime?': type('string').describe('Date and time of the last reboot.'),
  'state?': type(
    "'updateStateUnspecified' | 'updateStateNotStarted' | 'updateStateDownloadInProgress' | 'updateStateNeedReboot'",
  ).describe('The update state of an OS update.'),
  'targetKioskAppVersion?': type('string').describe(
    'New required platform version from the pending updated kiosk app.',
  ),
  'targetOsVersion?': type('string').describe(
    'New platform version of the OS image being downloaded and applied. It is only set when update status is UPDATE_STATUS_DOWNLOAD_IN_PROGRESS or UPDATE_STATUS_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for UPDATE_STATUS_NEED_REBOOT for some edge cases, e.g. update engine is restarted without a reboot.',
  ),
  'updateCheckTime?': type('string').describe('Date and time of the last update check.'),
  'updateTime?': type('string').describe('Date and time of the last successful OS update.'),
}).describe('Contains information regarding the current OS update status.')

export type OsUpdateStatus = typeof OsUpdateStatusSchema.infer

export const ChromeOsDeviceSchema = type({
  'activeTimeRanges?': type(
    type({
      'activeTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Duration of usage in milliseconds.',
      ),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Date of usage'),
    }),
  )
    .array()
    .describe('A list of active time ranges (Read-only).'),
  'annotatedAssetId?': type('string').describe(
    'The asset identifier as noted by an administrator or specified during enrollment.',
  ),
  'annotatedLocation?': type('string').describe(
    'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
  ),
  'annotatedUser?': type('string').describe(
    'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
  ),
  'autoUpdateExpiration?': type('string').describe(
    '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
  ),
  'bootMode?': type('string').describe(
    "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
  ),
  'cpuInfo?': type(
    type({
      'architecture?': type('string').describe('The CPU architecture.'),
      'logicalCpus?': type(
        type({
          'cStates?': type(
            type({
              'displayName?': type('string').describe('Name of the state.'),
              'sessionDuration?': type('string').describe(
                'Time spent in the state since the last reboot.',
              ),
            }).describe(
              'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
            ),
          )
            .array()
            .describe(
              'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
            ),
          'currentScalingFrequencyKhz?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Current frequency the CPU is running at.'),
          'idleDuration?': type('string').describe('Idle time since last boot.'),
          'maxScalingFrequencyKhz?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum frequency the CPU is allowed to run at, by policy.'),
        }).describe('Status of a single logical CPU.'),
      )
        .array()
        .describe('Information for the Logical CPUs'),
      'maxClockSpeedKhz?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The max CPU clock speed in kHz.'),
      'model?': type('string').describe('The CPU model name.'),
    }).describe('CPU specs for a CPU.'),
  )
    .array()
    .describe('Information regarding CPU specs in the device.'),
  'cpuStatusReports?': type(
    type({
      'cpuTemperatureInfo?': type(
        type({
          'label?': type('string').describe('CPU label'),
          'temperature?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Temperature in Celsius degrees.'),
        }),
      )
        .array()
        .describe('A list of CPU temperature samples.'),
      'cpuUtilizationPercentageInfo?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).array(),
      'reportTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time the report was received.'),
    }),
  )
    .array()
    .describe('Reports of CPU utilization and temperature (Read-only)'),
  'deprovisionReason?': type(
    "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
  ).describe('(Read-only) Deprovision reason.'),
  'deviceFiles?': type(
    type({
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time the file was created'),
      'downloadUrl?': type('string').describe('File download URL'),
      'name?': type('string').describe('File name'),
      'type?': type('string').describe('File type'),
    }),
  )
    .array()
    .describe('A list of device files to download (Read-only)'),
  'deviceId?': type('string').describe('The unique ID of the Chrome device.'),
  'deviceLicenseType?': type(
    "'deviceLicenseTypeUnspecified' | 'enterprise' | 'enterpriseUpgrade' | 'educationUpgrade' | 'education' | 'kioskUpgrade'",
  ).describe('Output only. Device license type.'),
  'diskVolumeReports?': type(
    type({
      'volumeInfo?': type(
        type({
          'storageFree?': type('string').describe('Free disk space [in bytes]'),
          'storageTotal?': type('string').describe('Total disk space [in bytes]'),
          'volumeId?': type('string').describe('Volume id'),
        }),
      )
        .array()
        .describe('Disk volumes'),
    }),
  )
    .array()
    .describe('Reports of disk space and other info about mounted/connected volumes.'),
  'dockMacAddress?': type('string').describe(
    '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
  ),
  'etag?': type('string').describe('ETag of the resource.'),
  'ethernetMacAddress?': type('string').describe(
    "The device's MAC address on the ethernet network interface.",
  ),
  'ethernetMacAddress0?': type('string').describe(
    '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
  ),
  'firmwareVersion?': type('string').describe("The Chrome device's firmware version."),
  'firstEnrollmentTime?': type('string').describe(
    'Date and time for the first time the device was enrolled.',
  ),
  'kind?': type('string').describe(
    'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
  ),
  'lastDeprovisionTimestamp?': type('string').describe(
    '(Read-only) Date and time for the last deprovision of the device.',
  ),
  'lastEnrollmentTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time the device was last enrolled (Read-only)'),
  'lastKnownNetwork?': type(
    type({
      'ipAddress?': type('string').describe('The IP address.'),
      'wanIpAddress?': type('string').describe('The WAN IP address.'),
    }).describe('Information for an ip address.'),
  )
    .array()
    .describe('Contains last known network (Read-only)'),
  'lastSync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
  ),
  'macAddress?': type('string').describe(
    "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
  ),
  'manufactureDate?': type('string').describe(
    '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
  ),
  'meid?': type('string').describe(
    "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
  ),
  'model?': type('string').describe(
    "The device's model information. If the device does not have this information, this property is not included in the response.",
  ),
  'notes?': type('string').describe(
    "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
  ),
  'orderNumber?': type('string').describe(
    "The device's order number. Only devices directly purchased from Google have an order number.",
  ),
  'orgUnitId?': type('string').describe(
    'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
  ),
  'orgUnitPath?': type('string').describe(
    "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
  ),
  'osUpdateStatus?': OsUpdateStatusSchema.describe('The status of the OS updates for the device.'),
  'osVersion?': type('string').describe("The Chrome device's operating system version."),
  'platformVersion?': type('string').describe("The Chrome device's platform version."),
  'recentUsers?': type(
    type({
      'email?': type('string').describe(
        "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
      ),
      'type?': type('string').describe('The type of the user.'),
    }).describe('A list of recent device users, in descending order, by last login time.'),
  )
    .array()
    .describe('A list of recent device users, in descending order, by last login time.'),
  'screenshotFiles?': type(
    type({
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time the file was created'),
      'downloadUrl?': type('string').describe('File download URL'),
      'name?': type('string').describe('File name'),
      'type?': type('string').describe('File type'),
    }),
  )
    .array()
    .describe(
      'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
    ),
  'serialNumber?': type('string').describe(
    "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
  ),
  'status?': type('string').describe('The status of the device.'),
  'supportEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Final date the device will be supported (Read-only)'),
  'systemRamFreeReports?': type(
    type({
      'reportTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time the report was received.'),
      'systemRamFreeInfo?': 'string[]',
    }),
  )
    .array()
    .describe('Reports of amounts of available RAM memory (Read-only)'),
  'systemRamTotal?': type('string').describe('Total RAM on the device [in bytes] (Read-only)'),
  'tpmVersionInfo?': type({
    'family?': type('string').describe(
      'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
    ),
    'firmwareVersion?': type('string').describe('TPM firmware version.'),
    'manufacturer?': type('string').describe('TPM manufacturer code.'),
    'specLevel?': type('string').describe(
      'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
    ),
    'tpmModel?': type('string').describe('TPM model number.'),
    'vendorSpecific?': type('string').describe('Vendor-specific information such as Vendor ID.'),
  }).describe('Trusted Platform Module (TPM) (Read-only)'),
  'willAutoRenew?': type('boolean').describe(
    'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
  ),
}).describe(
  "Google Chrome devices run on the [Chrome OS](https://support.google.com/chromeos). For more information about common API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices).",
)

export type ChromeOsDevice = typeof ChromeOsDeviceSchema.infer

export const ChromeOsDeviceActionSchema = type({
  'action?': type('string').describe('Action to be taken on the Chrome OS device.'),
  'deprovisionReason?': type('string').describe(
    'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
  ),
}).describe('Data about an update to the status of a Chrome OS device.')

export type ChromeOsDeviceAction = typeof ChromeOsDeviceActionSchema.infer

export const ChromeOsDevicesSchema = type({
  'chromeosdevices?': type(ChromeOsDeviceSchema)
    .array()
    .describe('A list of Chrome OS Device objects.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'nextPageToken?': type('string').describe(
    "Token used to access the next page of this result. To access the next page, use this token's value in the `pageToken` query string of this request.",
  ),
})

export type ChromeOsDevices = typeof ChromeOsDevicesSchema.infer

export const ChromeOsMoveDevicesToOuSchema = type({
  'deviceIds?': type('string[]').describe('Chrome OS devices to be moved to OU'),
})

export type ChromeOsMoveDevicesToOu = typeof ChromeOsMoveDevicesToOuSchema.infer

export const CustomerPostalAddressSchema = type({
  'addressLine1?': type('string').describe(
    "A customer's physical address. The address can be composed of one to three lines.",
  ),
  'addressLine2?': type('string').describe('Address line 2 of the address.'),
  'addressLine3?': type('string').describe('Address line 3 of the address.'),
  'contactName?': type('string').describe("The customer contact's name."),
  'countryCode?': type('string').describe(
    'This is a required property. For `countryCode` information see the [ISO 3166 country code elements](https://www.iso.org/iso/country_codes.htm).',
  ),
  'locality?': type('string').describe(
    'Name of the locality. An example of a locality value is the city of `San Francisco`.',
  ),
  'organizationName?': type('string').describe('The company or company division name.'),
  'postalCode?': type('string').describe(
    'The postal code. A postalCode example is a postal zip code such as `10009`. This is in accordance with - http: //portablecontacts.net/draft-spec.html#address_element.',
  ),
  'region?': type('string').describe(
    'Name of the region. An example of a region value is `NY` for the state of New York.',
  ),
})

export type CustomerPostalAddress = typeof CustomerPostalAddressSchema.infer

export const CustomerSchema = type({
  'alternateEmail?': type('string').describe(
    "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
  ),
  'customerCreationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The customer's creation time (Readonly)"),
  'customerDomain?': type('string').describe(
    "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
  ),
  'etag?': type('string').describe('ETag of the resource.'),
  'id?': type('string').describe(
    "The unique ID for the customer's Google Workspace account. (Readonly)",
  ),
  'kind?': type('string').describe(
    'Identifies the resource as a customer. Value: `admin#directory#customer`',
  ),
  'language?': type('string').describe(
    "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
  ),
  'phoneNumber?': type('string').describe(
    "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
  ),
  'postalAddress?': CustomerPostalAddressSchema.describe(
    "The customer's postal address information.",
  ),
})

export type Customer = typeof CustomerSchema.infer

export const DirectoryChromeosdevicesCommandResultSchema = type({
  'commandResultPayload?': type('string').describe(
    'The payload for the command result. The following commands respond with a payload: * `DEVICE_START_CRD_SESSION`: Payload is a stringified JSON object in the form: { "url": url }. The URL provides a link to the Chrome Remote Desktop session.',
  ),
  'errorMessage?': type('string').describe(
    'The error message with a short explanation as to why the command failed. Only present if the command failed.',
  ),
  'executeTime?': type('string').describe(
    'The time at which the command was executed or failed to execute.',
  ),
  'result?': type("'COMMAND_RESULT_TYPE_UNSPECIFIED' | 'IGNORED' | 'FAILURE' | 'SUCCESS'").describe(
    'The result of the command.',
  ),
}).describe('The result of executing a command.')

export type DirectoryChromeosdevicesCommandResult =
  typeof DirectoryChromeosdevicesCommandResultSchema.infer

export const DirectoryChromeosdevicesCommandSchema = type({
  'commandExpireTime?': type('string').describe(
    "The time at which the command will expire. If the device doesn't execute the command within this time the command will become expired.",
  ),
  'commandId?': type('string').describe('Unique ID of a device command.'),
  'commandResult?': DirectoryChromeosdevicesCommandResultSchema.describe(
    'The result of the command execution.',
  ),
  'issueTime?': type('string').describe('The timestamp when the command was issued by the admin.'),
  'payload?': type('string').describe('The payload that the command specified, if any.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'EXPIRED' | 'CANCELLED' | 'SENT_TO_CLIENT' | 'ACKED_BY_CLIENT' | 'EXECUTED_BY_CLIENT'",
  ).describe('Indicates the command state.'),
  'type?': type(
    "'COMMAND_TYPE_UNSPECIFIED' | 'REBOOT' | 'TAKE_A_SCREENSHOT' | 'SET_VOLUME' | 'WIPE_USERS' | 'REMOTE_POWERWASH' | 'DEVICE_START_CRD_SESSION' | 'CAPTURE_LOGS' | 'FETCH_SUPPORT_PACKET'",
  ).describe('The type of the command.'),
}).describe('Information regarding a command that was issued to a device.')

export type DirectoryChromeosdevicesCommand = typeof DirectoryChromeosdevicesCommandSchema.infer

export const DirectoryChromeosdevicesIssueCommandRequestSchema = type({
  'commandType?': type(
    "'COMMAND_TYPE_UNSPECIFIED' | 'REBOOT' | 'TAKE_A_SCREENSHOT' | 'SET_VOLUME' | 'WIPE_USERS' | 'REMOTE_POWERWASH' | 'DEVICE_START_CRD_SESSION' | 'CAPTURE_LOGS' | 'FETCH_SUPPORT_PACKET'",
  ).describe('The type of command.'),
  'payload?': type('string').describe(
    'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
  ),
}).describe('A request for issuing a command.')

export type DirectoryChromeosdevicesIssueCommandRequest =
  typeof DirectoryChromeosdevicesIssueCommandRequestSchema.infer

export const DirectoryChromeosdevicesIssueCommandResponseSchema = type({
  'commandId?': type('string').describe(
    'The unique ID of the issued command, used to retrieve the command status.',
  ),
}).describe('A response for issuing a command.')

export type DirectoryChromeosdevicesIssueCommandResponse =
  typeof DirectoryChromeosdevicesIssueCommandResponseSchema.infer

export const DomainAliasSchema = type({
  'creationTime?': type('string').describe('The creation time of the domain alias. (Read-only).'),
  'domainAliasName?': type('string').describe('The domain alias name.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'parentDomainName?': type('string').describe(
    'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
  ),
  'verified?': type('boolean').describe(
    'Indicates the verification state of a domain alias. (Read-only)',
  ),
})

export type DomainAlias = typeof DomainAliasSchema.infer

export const DomainAliasesSchema = type({
  'domainAliases?': type(DomainAliasSchema).array().describe('A list of domain alias objects.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
})

export type DomainAliases = typeof DomainAliasesSchema.infer

export const DomainsSchema = type({
  'creationTime?': type('string').describe(
    'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
  ),
  'domainAliases?': type(DomainAliasSchema)
    .array()
    .describe('A list of domain alias objects. (Read-only)'),
  'domainName?': type('string').describe('The domain name of the customer.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'isPrimary?': type('boolean').describe(
    'Indicates if the domain is a primary domain (Read-only).',
  ),
  'kind?': type('string').describe('Kind of resource this is.'),
  'verified?': type('boolean').describe(
    'Indicates the verification state of a domain. (Read-only).',
  ),
})

export type Domains = typeof DomainsSchema.infer

export const Domains2Schema = type({
  'domains?': type(DomainsSchema).array().describe('A list of domain objects.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
})

export type Domains2 = typeof Domains2Schema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FeatureSchema = type({
  'etags?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'name?': type('string').describe('The name of the feature.'),
}).describe('JSON template for Feature object in Directory API.')

export type Feature = typeof FeatureSchema.infer

export const FeatureInstanceSchema = type({
  'feature?': FeatureSchema.describe(
    'The feature that this is an instance of. A calendar resource may have multiple instances of a feature.',
  ),
}).describe('JSON template for a feature instance.')

export type FeatureInstance = typeof FeatureInstanceSchema.infer

export const FeatureRenameSchema = type({
  'newName?': type('string').describe('New name of the feature.'),
})

export type FeatureRename = typeof FeatureRenameSchema.infer

export const FeaturesSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'features?': type(FeatureSchema).array().describe('The Features in this page of results.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('Public API: Resources.features')

export type Features = typeof FeaturesSchema.infer

export const GroupSchema = type({
  'adminCreated?': type('boolean').describe(
    'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
  ),
  'aliases?': type('string[]').describe(
    "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
  ),
  'description?': type('string').describe(
    'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
  ),
  'directMembersCount?': type('string').describe(
    'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
  ),
  'email?': type('string').describe(
    "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
  ),
  'etag?': type('string').describe('ETag of the resource.'),
  'id?': type('string').describe(
    "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
  ),
  'kind?': type('string').describe(
    'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
  ),
  'name?': type('string').describe("The group's display name."),
  'nonEditableAliases?': type('string[]').describe(
    "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
  ),
}).describe(
  "Google Groups provide your users the ability to send messages to groups of people using the group's email address. For more information about common tasks, see the [Developer's Guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-groups). For information about other types of groups, see the [Cloud Identity Groups API documentation](https://cloud.google.com/identity/docs/groups). Note: The user calling the API (or being impersonated by a service account) must have an assigned [role](https://developers.google.com/admin-sdk/directory/v1/guides/manage-roles) that includes Admin API Groups permissions, such as Super Admin or Groups Admin.",
)

export type Group = typeof GroupSchema.infer

export const GroupAliasSchema = type({
  'alias?': type('string').describe('The alias email address.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'id?': type('string').describe('The unique ID of the group.'),
  'kind?': type('string').describe(
    'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
  ),
  'primaryEmail?': type('string').describe('The primary email address of the group.'),
}).describe('The Directory API manages aliases, which are alternative email addresses.')

export type GroupAlias = typeof GroupAliasSchema.infer

export const GroupsSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'groups?': type(GroupSchema).array().describe('A list of group objects.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'nextPageToken?': type('string').describe('Token used to access next page of this result.'),
})

export type Groups = typeof GroupsSchema.infer

export const ListPrintServersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` in a request to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'printServers?': type(PrintServerSchema).array().describe('List of print servers.'),
})

export type ListPrintServersResponse = typeof ListPrintServersResponseSchema.infer

export const PrinterModelSchema = type({
  'displayName?': type('string').describe('Display name. eq. "Brother MFC-8840D"'),
  'makeAndModel?': type('string').describe(
    'Make and model as represented in "make_and_model" field in Printer object. eq. "brother mfc-8840d"',
  ),
  'manufacturer?': type('string').describe('Manufacturer. eq. "Brother"'),
}).describe('Printer manufacturer and model')

export type PrinterModel = typeof PrinterModelSchema.infer

export const ListPrinterModelsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'printerModels?': type(PrinterModelSchema)
    .array()
    .describe(
      'Printer models that are currently allowed to be configured for ChromeOs. Some printers may be added or removed over time.',
    ),
}).describe('Response for listing allowed printer models.')

export type ListPrinterModelsResponse = typeof ListPrinterModelsResponseSchema.infer

export const ListPrintersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'printers?': type(PrinterSchema)
    .array()
    .describe(
      'List of printers. If `org_unit_id` was given in the request, then only printers visible for this OU will be returned. If `org_unit_id` was not given in the request, then all printers will be returned.',
    ),
}).describe('Response for listing printers.')

export type ListPrintersResponse = typeof ListPrintersResponseSchema.infer

export const MemberSchema = type({
  'delivery_settings?': type('string').describe(
    'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
  ),
  'email?': type('string').describe(
    "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
  ),
  'etag?': type('string').describe('ETag of the resource.'),
  'id?': type('string').describe(
    "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
  ),
  'kind?': type('string').describe(
    'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
  ),
  'role?': type('string').describe(
    "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
  ),
  'status?': type('string').describe('Status of member (Immutable)'),
  'type?': type('string').describe('The type of group member.'),
}).describe(
  "A Google Groups member can be a user or another group. This member can be inside or outside of your account's domains. For more information about common group member tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-group-members).",
)

export type Member = typeof MemberSchema.infer

export const MembersSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'members?': type(MemberSchema).array().describe('A list of member objects.'),
  'nextPageToken?': type('string').describe('Token used to access next page of this result.'),
})

export type Members = typeof MembersSchema.infer

export const MembersHasMemberSchema = type({
  'isMember?': type('boolean').describe(
    'Output only. Identifies whether the given user is a member of the group. Membership can be direct or nested.',
  ),
}).describe('JSON template for Has Member response in Directory API.')

export type MembersHasMember = typeof MembersHasMemberSchema.infer

export const MobileDeviceSchema = type({
  'adbStatus?': type('boolean').describe(
    'Adb (USB debugging) enabled or disabled on device (Read-only)',
  ),
  'applications?': type(
    type({
      'displayName?': type('string').describe(
        "The application's display name. An example is `Browser`.",
      ),
      'packageName?': type('string').describe(
        "The application's package name. An example is `com.android.browser`.",
      ),
      'permission?': type('string[]').describe(
        "The list of permissions of this application. These can be either a standard Android permission or one defined by the application, and are found in an application's [Android manifest](https://developer.android.com/guide/topics/manifest/uses-permission-element.html). Examples of a Calendar application's permissions are `READ_CALENDAR`, or `MANAGE_ACCOUNTS`.",
      ),
      'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        "The application's version code. An example is `13`.",
      ),
      'versionName?': type('string').describe(
        "The application's version name. An example is `3.2-140714`.",
      ),
    }),
  )
    .array()
    .describe(
      'The list of applications installed on an Android mobile device. It is not applicable to Google Sync and iOS devices. The list includes any Android applications that access Google Workspace data. When updating an applications list, it is important to note that updates replace the existing list. If the Android device has two existing applications and the API updates the list with five applications, the is now the updated list of five applications.',
    ),
  'basebandVersion?': type('string').describe("The device's baseband version."),
  'bootloaderVersion?': type('string').describe('Mobile Device Bootloader version (Read-only)'),
  'brand?': type('string').describe('Mobile Device Brand (Read-only)'),
  'buildNumber?': type('string').describe("The device's operating system build number."),
  'defaultLanguage?': type('string').describe('The default locale used on the device.'),
  'developerOptionsStatus?': type('boolean').describe(
    'Developer options enabled or disabled on device (Read-only)',
  ),
  'deviceCompromisedStatus?': type('string').describe('The compromised device status.'),
  'deviceId?': type('string').describe(
    'The serial number for a Google Sync mobile device. For Android and iOS devices, this is a software generated unique identifier.',
  ),
  'devicePasswordStatus?': type('string').describe('DevicePasswordStatus (Read-only)'),
  'email?': type('string[]').describe(
    "The list of the owner's email addresses. If your application needs the current list of user emails, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For additional information, see the [retrieve a user](/admin-sdk/directory/v1/guides/manage-users#get_user) method.",
  ),
  'encryptionStatus?': type('string').describe('Mobile Device Encryption Status (Read-only)'),
  'etag?': type('string').describe('ETag of the resource.'),
  'firstSync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time the device was first synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
  ),
  'hardware?': type('string').describe('Mobile Device Hardware (Read-only)'),
  'hardwareId?': type('string').describe(
    'The IMEI/MEID unique identifier for Android hardware. It is not applicable to Google Sync devices. When adding an Android mobile device, this is an optional property. When updating one of these devices, this is a read-only property.',
  ),
  'imei?': type('string').describe("The device's IMEI number."),
  'kernelVersion?': type('string').describe("The device's kernel version."),
  'kind?': type('string').describe(
    'The type of the API resource. For Mobiledevices resources, the value is `admin#directory#mobiledevice`.',
  ),
  'lastSync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
  ),
  'managedAccountIsOnOwnerProfile?': type('boolean').describe(
    'Boolean indicating if this account is on owner/primary profile or not.',
  ),
  'manufacturer?': type('string').describe('Mobile Device manufacturer (Read-only)'),
  'meid?': type('string').describe("The device's MEID number."),
  'model?': type('string').describe(
    "The mobile device's model name, for example Nexus S. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile=devices#update_mobile_device).",
  ),
  'name?': type('string[]').describe(
    "The list of the owner's user names. If your application needs the current list of device owner names, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For more information about retrieving mobile device user information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-users#get_user).",
  ),
  'networkOperator?': type('string').describe(
    'Mobile Device mobile or network operator (if available) (Read-only)',
  ),
  'os?': type('string').describe(
    "The mobile device's operating system, for example IOS 4.3 or Android 2.3.5. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
  ),
  'otherAccountsInfo?': type('string[]').describe(
    'The list of accounts added on device (Read-only)',
  ),
  'privilege?': type('string').describe('DMAgentPermission (Read-only)'),
  'releaseVersion?': type('string').describe('Mobile Device release version version (Read-only)'),
  'resourceId?': type('string').describe(
    'The unique ID the API service uses to identify the mobile device.',
  ),
  'securityPatchLevel?': type('string').describe('Mobile Device Security patch level (Read-only)'),
  'serialNumber?': type('string').describe("The device's serial number."),
  'status?': type('string').describe("The device's status."),
  'supportsWorkProfile?': type('boolean').describe('Work profile supported on device (Read-only)'),
  'type?': type('string').describe('The type of mobile device.'),
  'unknownSourcesStatus?': type('boolean').describe(
    'Unknown sources enabled or disabled on device (Read-only)',
  ),
  'userAgent?': type('string').describe(
    "Gives information about the device such as `os` version. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
  ),
  'wifiMacAddress?': type('string').describe("The device's MAC address on Wi-Fi networks."),
}).describe(
  "Google Workspace Mobile Management includes Android, [Google Sync](https://support.google.com/a/answer/135937), and iOS devices. For more information about common group mobile device API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices.html).",
)

export type MobileDevice = typeof MobileDeviceSchema.infer

export const MobileDeviceActionSchema = type({
  'action?': type('string').describe('The action to be performed on the device.'),
})

export type MobileDeviceAction = typeof MobileDeviceActionSchema.infer

export const MobileDevicesSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'mobiledevices?': type(MobileDeviceSchema).array().describe('A list of Mobile Device objects.'),
  'nextPageToken?': type('string').describe('Token used to access next page of this result.'),
})

export type MobileDevices = typeof MobileDevicesSchema.infer

export const OrgUnitSchema = type({
  'blockInheritance?': type('boolean').describe(
    'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
  ),
  'description?': type('string').describe('Description of the organizational unit.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe(
    'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
  ),
  'name?': type('string').describe(
    "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
  ),
  'orgUnitId?': type('string').describe('The unique ID of the organizational unit.'),
  'orgUnitPath?': type('string').describe(
    "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
  ),
  'parentOrgUnitId?': type('string').describe(
    'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
  ),
  'parentOrgUnitPath?': type('string').describe(
    "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
  ),
}).describe(
  "Managing your account's organizational units allows you to configure your users' access to services and custom settings. For more information about common organizational unit tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-org-units.html). The customer's organizational unit hierarchy is limited to 35 levels of depth.",
)

export type OrgUnit = typeof OrgUnitSchema.infer

export const OrgUnitsSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe(
    'The type of the API resource. For Org Unit resources, the type is `admin#directory#orgUnits`.',
  ),
  'organizationUnits?': type(OrgUnitSchema)
    .array()
    .describe('A list of organizational unit objects.'),
})

export type OrgUnits = typeof OrgUnitsSchema.infer

export const PrivilegeSchema = scope({
  PrivilegeSchema: {
    'childPrivileges?': [
      'PrivilegeSchema[]',
      '@',
      'A list of child privileges. Privileges for a service form a tree. Each privilege can have a list of child privileges; this list is empty for a leaf privilege.',
    ],
    'etag?': ['string', '@', 'ETag of the resource.'],
    'isOuScopable?': [
      'boolean',
      '@',
      'If the privilege can be restricted to an organization unit.',
    ],
    'kind?': [
      'string',
      '@',
      'The type of the API resource. This is always `admin#directory#privilege`.',
    ],
    'privilegeName?': ['string', '@', 'The name of the privilege.'],
    'serviceId?': [
      'string',
      '@',
      'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
    ],
    'serviceName?': ['string', '@', 'The name of the service this privilege is for.'],
  },
}).export().PrivilegeSchema

export type Privilege = typeof PrivilegeSchema.infer

export const PrivilegesSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(PrivilegeSchema).array().describe('A list of Privilege resources.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#privileges`.',
  ),
})

export type Privileges = typeof PrivilegesSchema.infer

export const RoleSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'isSuperAdminRole?': type('boolean').describe(
    'Returns `true` if the role is a super admin role.',
  ),
  'isSystemRole?': type('boolean').describe('Returns `true` if this is a pre-defined system role.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#role`.',
  ),
  'roleDescription?': type('string').describe('A short description of the role.'),
  'roleId?': type('string').describe('ID of the role.'),
  'roleName?': type('string').describe('Name of the role.'),
  'rolePrivileges?': type(
    type({
      'privilegeName?': type('string').describe('The name of the privilege.'),
      'serviceId?': type('string').describe(
        'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
      ),
    }),
  )
    .array()
    .describe('The set of privileges that are granted to this role.'),
})

export type Role = typeof RoleSchema.infer

export const RoleAssignmentSchema = type({
  'assignedTo?': type('string').describe(
    'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
  ),
  'assigneeType?': type("'user' | 'group'").describe(
    'Output only. The type of the assignee (`USER` or `GROUP`).',
  ),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#roleAssignment`.',
  ),
  'orgUnitId?': type('string').describe(
    'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
  ),
  'roleAssignmentId?': type('string').describe('ID of this roleAssignment.'),
  'roleId?': type('string').describe('The ID of the role that is assigned.'),
  'scopeType?': type('string').describe('The scope in which this role is assigned.'),
}).describe('Defines an assignment of a role.')

export type RoleAssignment = typeof RoleAssignmentSchema.infer

export const RoleAssignmentsSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(RoleAssignmentSchema).array().describe('A list of RoleAssignment resources.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#roleAssignments`.',
  ),
  'nextPageToken?': 'string',
})

export type RoleAssignments = typeof RoleAssignmentsSchema.infer

export const RolesSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(RoleSchema).array().describe('A list of Role resources.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#roles`.',
  ),
  'nextPageToken?': 'string',
})

export type Roles = typeof RolesSchema.infer

export const SchemaFieldSpecSchema = type({
  'displayName?': type('string').describe('Display Name of the field.'),
  'etag?': type('string').describe('The ETag of the field.'),
  'fieldId?': type('string').describe('The unique identifier of the field (Read-only)'),
  'fieldName?': type('string').describe('The name of the field.'),
  'fieldType?': type('string').describe('The type of the field.'),
  'indexed?': type('boolean').describe(
    'Boolean specifying whether the field is indexed or not. Default: `true`.',
  ),
  'kind?': type('string').describe(
    'The kind of resource this is. For schema fields this is always `admin#directory#schema#fieldspec`.',
  ),
  'multiValued?': type('boolean').describe(
    'A boolean specifying whether this is a multi-valued field or not. Default: `false`.',
  ),
  'numericIndexingSpec?': type({
    'maxValue?': type('number').describe(
      'Maximum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
    ),
    'minValue?': type('number').describe(
      'Minimum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
    ),
  }).describe(
    'Indexing spec for a numeric field. By default, only exact match queries will be supported for numeric fields. Setting the `numericIndexingSpec` allows range queries to be supported.',
  ),
  'readAccessType?': type('string').describe(
    'Specifies who can view values of this field. See [Retrieve users as a non-administrator](/admin-sdk/directory/v1/guides/manage-users#retrieve_users_non_admin) for more information. Note: It may take up to 24 hours for changes to this field to be reflected.',
  ),
}).describe(
  'You can use schemas to add custom fields to user profiles. You can use these fields to store information such as the projects your users work on, their physical locations, their hire dates, or whatever else fits your business needs. For more information, see [Custom User Fields](/admin-sdk/directory/v1/guides/manage-schemas).',
)

export type SchemaFieldSpec = typeof SchemaFieldSpecSchema.infer

export const SchemaSchema = type({
  'displayName?': type('string').describe('Display name for the schema.'),
  'etag?': type('string').describe('The ETag of the resource.'),
  'fields?': type(SchemaFieldSpecSchema).array().describe('A list of fields in the schema.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'schemaId?': type('string').describe('The unique identifier of the schema (Read-only)'),
  'schemaName?': type('string').describe(
    "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
  ),
}).describe(
  'The type of API resource. For Schema resources, this is always `admin#directory#schema`.',
)

export type Schema = typeof SchemaSchema.infer

export const SchemasSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'schemas?': type(SchemaSchema).array().describe('A list of UserSchema objects.'),
}).describe('JSON response template for List Schema operation in Directory API.')

export type Schemas = typeof SchemasSchema.infer

export const TokenSchema = type({
  'anonymous?': type('boolean').describe(
    'Whether the application is registered with Google. The value is `true` if the application has an anonymous Client ID.',
  ),
  'clientId?': type('string').describe('The Client ID of the application the token is issued to.'),
  'displayText?': type('string').describe(
    'The displayable name of the application the token is issued to.',
  ),
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#token`.',
  ),
  'nativeApp?': type('boolean').describe(
    'Whether the token is issued to an installed application. The value is `true` if the application is installed to a desktop or mobile device.',
  ),
  'scopes?': type('string[]').describe(
    'A list of authorization scopes the application is granted.',
  ),
  'userKey?': type('string').describe('The unique ID of the user that issued the token.'),
}).describe('JSON template for token resource in Directory API.')

export type Token = typeof TokenSchema.infer

export const TokensSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(TokenSchema).array().describe('A list of Token resources.'),
  'kind?': type('string').describe(
    'The type of the API resource. This is always `admin#directory#tokenList`.',
  ),
}).describe('JSON response template for List tokens operation in Directory API.')

export type Tokens = typeof TokensSchema.infer

export const UserCustomPropertiesSchema = type({ '[string]': 'unknown' }).describe(
  'JSON template for a set of custom properties (i.e. all fields in a particular schema)',
)

export type UserCustomProperties = typeof UserCustomPropertiesSchema.infer

export const UserNameSchema = type({
  'displayName?': type('string').describe("The user's display name. Limit: 256 characters."),
  'familyName?': type('string').describe(
    "The user's last name. Required when creating a user account.",
  ),
  'fullName?': type('string').describe(
    "The user's full name formed by concatenating the first and last name values.",
  ),
  'givenName?': type('string').describe(
    "The user's first name. Required when creating a user account.",
  ),
})

export type UserName = typeof UserNameSchema.infer

export const UserSchema = type({
  'addresses?': type('unknown').describe(
    "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
  ),
  'agreedToTerms?': type('boolean').describe(
    'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
  ),
  'aliases?': type('string[]').describe(
    "Output only. The list of the user's alias email addresses.",
  ),
  'archived?': type('boolean').describe('Indicates if user is archived.'),
  'changePasswordAtNextLogin?': type('boolean').describe(
    "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
  ),
  'creationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's G Suite account creation time. (Read-only)"),
  'customSchemas?': type({ '[string]': UserCustomPropertiesSchema }).describe(
    "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
  ),
  'customerId?': type('string').describe(
    "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
  ),
  'deletionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'emails?': type('unknown').describe(
    "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
  ),
  'etag?': type('string').describe('Output only. ETag of the resource.'),
  'externalIds?': type('unknown').describe(
    'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
  ),
  'gender?': type('unknown').describe(
    "The user's gender. The maximum allowed data size for this field is 1KB.",
  ),
  'hashFunction?': type('string').describe(
    'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
  ),
  'id?': type('string').describe(
    "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
  ),
  'ims?': type('unknown').describe(
    "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
  ),
  'includeInGlobalAddressList?': type('boolean').describe(
    "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
  ),
  'ipWhitelisted?': type('boolean').describe(
    "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
  ),
  'isAdmin?': type('boolean').describe(
    'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
  ),
  'isDelegatedAdmin?': type('boolean').describe(
    'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
  ),
  'isEnforcedIn2Sv?': type('boolean').describe(
    'Output only. Is 2-step verification enforced (Read-only)',
  ),
  'isEnrolledIn2Sv?': type('boolean').describe(
    'Output only. Is enrolled in 2-step verification (Read-only)',
  ),
  'isMailboxSetup?': type('boolean').describe(
    "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
  ),
  'keywords?': type('unknown').describe(
    "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
  ),
  'kind?': type('string').describe(
    'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
  ),
  'languages?': type('unknown').describe(
    "The user's languages. The maximum allowed data size for this field is 1KB.",
  ),
  'lastLoginTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's last login time. (Read-only)"),
  'locations?': type('unknown').describe(
    "The user's locations. The maximum allowed data size for this field is 10KB.",
  ),
  'name?': UserNameSchema.describe(
    'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
  ),
  'nonEditableAliases?': type('string[]').describe(
    "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
  ),
  'notes?': type('unknown').describe('Notes for the user.'),
  'orgUnitPath?': type('string').describe(
    'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
  ),
  'organizations?': type('unknown').describe(
    'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
  ),
  'password?': type('string').describe("User's password"),
  'phones?': type('unknown').describe(
    "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
  ),
  'posixAccounts?': type('unknown').describe(
    'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
  ),
  'primaryEmail?': type('string').describe(
    "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
  ),
  'recoveryEmail?': type('string').describe('Recovery email of the user.'),
  'recoveryPhone?': type('string').describe(
    'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
  ),
  'relations?': type('unknown').describe(
    "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
  ),
  'sshPublicKeys?': type('unknown').describe('A list of SSH public keys.'),
  'suspended?': type('boolean').describe('Indicates if user is suspended.'),
  'suspensionReason?': type('string').describe(
    'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
  ),
  'thumbnailPhotoEtag?': type('string').describe(
    "Output only. ETag of the user's photo (Read-only)",
  ),
  'thumbnailPhotoUrl?': type('string').describe(
    "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
  ),
  'websites?': type('unknown').describe(
    "The user's websites. The maximum allowed data size for this field is 2KB.",
  ),
}).describe(
  "The Directory API allows you to create and manage your account's users, user aliases, and user Google profile photos. For more information about common tasks, see the [User Accounts Developer's Guide](/admin-sdk/directory/v1/guides/manage-users.html) and the [User Aliases Developer's Guide](/admin-sdk/directory/v1/guides/manage-user-aliases.html).",
)

export type User = typeof UserSchema.infer

export const UserAboutSchema = type({
  'contentType?': type('string').describe(
    'About entry can have a type which indicates the content type. It can either be plain or html. By default, notes contents are assumed to contain plain text.',
  ),
  'value?': type('string').describe('Actual value of notes.'),
}).describe('JSON template for About (notes) of a user in Directory API.')

export type UserAbout = typeof UserAboutSchema.infer

export const UserAddressSchema = type({
  'country?': type('string').describe('Country.'),
  'countryCode?': type('string').describe('Country code.'),
  'customType?': type('string').describe('Custom type.'),
  'extendedAddress?': type('string').describe('Extended Address.'),
  'formatted?': type('string').describe('Formatted address.'),
  'locality?': type('string').describe('Locality.'),
  'poBox?': type('string').describe('Other parts of address.'),
  'postalCode?': type('string').describe('Postal code.'),
  'primary?': type('boolean').describe(
    "If this is user's primary address. Only one entry could be marked as primary.",
  ),
  'region?': type('string').describe('Region.'),
  'sourceIsStructured?': type('boolean').describe(
    'User supplied address was structured. Structured addresses are NOT supported at this time. You might be able to write structured addresses but any values will eventually be clobbered.',
  ),
  'streetAddress?': type('string').describe('Street.'),
  'type?': type('string').describe(
    'Each entry can have a type which indicates standard values of that entry. For example address could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such type should have the CUSTOM value as type and also have a customType value.',
  ),
}).describe('JSON template for address.')

export type UserAddress = typeof UserAddressSchema.infer

export const UserAliasSchema = type({
  'alias?': type('string').describe('The alias email address.'),
  'etag?': type('string').describe('ETag of the resource.'),
  'id?': type('string').describe('The unique ID for the user.'),
  'kind?': type('string').describe(
    'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
  ),
  'primaryEmail?': type('string').describe("The user's primary email address."),
}).describe('The Directory API manages aliases, which are alternative email addresses.')

export type UserAlias = typeof UserAliasSchema.infer

export const UserEmailSchema = type({
  'address?': type('string').describe('Email id of the user.'),
  'customType?': type('string').describe('Custom Type.'),
  'primary?': type('boolean').describe(
    "If this is user's primary email. Only one entry could be marked as primary.",
  ),
  'public_key_encryption_certificates?': type({
    'certificate?': type('string').describe(
      'X.509 encryption certificate in `PEM` format. Must only be an end-entity (leaf) certificate.',
    ),
    'is_default?': type('boolean').describe(
      'Whether this is the default certificate for the given email address.',
    ),
    'state?': type('string').describe(
      "Denotes the certificate's state in its lifecycle. Possible values are `not_yet_validated`, `valid`, `invalid`, `expired`, and `revoked`.",
    ),
  }).describe(
    'Public Key Encryption Certificates. Current limit: 1 per email address, and 5 per user.',
  ),
  'type?': type('string').describe(
    'Each entry can have a type which indicates standard types of that entry. For example email could be of home, work etc. In addition to the standard type, an entry can have a custom type and can take any value Such types should have the CUSTOM value as type and also have a customType value.',
  ),
}).describe('JSON template for an email.')

export type UserEmail = typeof UserEmailSchema.infer

export const UserExternalIdSchema = type({
  'customType?': type('string').describe('Custom type.'),
  'type?': type('string').describe('The type of the Id.'),
  'value?': type('string').describe('The value of the id.'),
}).describe('JSON template for an externalId entry.')

export type UserExternalId = typeof UserExternalIdSchema.infer

export const UserGenderSchema = type({
  'addressMeAs?': type('string').describe(
    'AddressMeAs. A human-readable string containing the proper way to refer to the profile owner by humans for example he/him/his or they/them/their.',
  ),
  'customGender?': type('string').describe('Custom gender.'),
  'type?': type('string').describe('Gender.'),
})

export type UserGender = typeof UserGenderSchema.infer

export const UserImSchema = type({
  'customProtocol?': type('string').describe('Custom protocol.'),
  'customType?': type('string').describe('Custom type.'),
  'im?': type('string').describe('Instant messenger id.'),
  'primary?': type('boolean').describe(
    "If this is user's primary im. Only one entry could be marked as primary.",
  ),
  'protocol?': type('string').describe(
    'Protocol used in the instant messenger. It should be one of the values from ImProtocolTypes map. Similar to type it can take a CUSTOM value and specify the custom name in customProtocol field.',
  ),
  'type?': type('string').describe(
    'Each entry can have a type which indicates standard types of that entry. For example instant messengers could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such types should have the CUSTOM value as type and also have a customType value.',
  ),
}).describe('JSON template for instant messenger of an user.')

export type UserIm = typeof UserImSchema.infer

export const UserKeywordSchema = type({
  'customType?': type('string').describe('Custom Type.'),
  'type?': type('string').describe(
    'Each entry can have a type which indicates standard type of that entry. For example keyword could be of type occupation or outlook. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
  ),
  'value?': type('string').describe('Keyword.'),
}).describe('JSON template for a keyword entry.')

export type UserKeyword = typeof UserKeywordSchema.infer

export const UserLanguageSchema = type({
  'customLanguage?': type('string').describe(
    "Other language. User can provide their own language name if there is no corresponding ISO 639 language code. If this is set, `languageCode` can't be set.",
  ),
  'languageCode?': type('string').describe(
    "ISO 639 string representation of a language. See [Language Codes](/admin-sdk/directory/v1/languages) for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. Illegal values cause `SchemaException`. If this is set, `customLanguage` can't be set.",
  ),
  'preference?': type('string').describe(
    "Optional. If present, controls whether the specified `languageCode` is the user's preferred language. If `customLanguage` is set, this can't be set. Allowed values are `preferred` and `not_preferred`.",
  ),
}).describe('JSON template for a language entry.')

export type UserLanguage = typeof UserLanguageSchema.infer

export const UserLocationSchema = type({
  'area?': type('string').describe(
    "Textual location. This is most useful for display purposes to concisely describe the location. For example 'Mountain View, CA', 'Near Seattle', 'US-NYC-9TH 9A209A.''",
  ),
  'buildingId?': type('string').describe('Building Identifier.'),
  'customType?': type('string').describe('Custom Type.'),
  'deskCode?': type('string').describe('Most specific textual code of individual desk location.'),
  'floorName?': type('string').describe('Floor name/number.'),
  'floorSection?': type('string').describe(
    "Floor section. More specific location within the floor. For example if a floor is divided into sections 'A', 'B' and 'C' this field would identify one of those values.",
  ),
  'type?': type('string').describe(
    "Each entry can have a type which indicates standard types of that entry. For example location could be of types default and desk. In addition to standard type an entry can have a custom type and can give it any name. Such types should have 'custom' as type and also have a customType value.",
  ),
}).describe('JSON template for a location entry.')

export type UserLocation = typeof UserLocationSchema.infer

export const UserMakeAdminSchema = type({
  'status?': type('boolean').describe('Indicates the administrator status of the user.'),
})

export type UserMakeAdmin = typeof UserMakeAdminSchema.infer

export const UserOrganizationSchema = type({
  'costCenter?': type('string').describe('The cost center of the users department.'),
  'customType?': type('string').describe('Custom type.'),
  'department?': type('string').describe('Department within the organization.'),
  'description?': type('string').describe('Description of the organization.'),
  'domain?': type('string').describe('The domain to which the organization belongs to.'),
  'fullTimeEquivalent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The full-time equivalent millipercent within the organization (100000 = 100%).'),
  'location?': type('string').describe(
    'Location of the organization. This need not be fully qualified address.',
  ),
  'name?': type('string').describe('Name of the organization'),
  'primary?': type('boolean').describe("If it user's primary organization."),
  'symbol?': type('string').describe('Symbol of the organization.'),
  'title?': type('string').describe('Title (designation) of the user in the organization.'),
  'type?': type('string').describe(
    'Each entry can have a type which indicates standard types of that entry. For example organization could be of school work etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a CustomType value.',
  ),
}).describe('JSON template for an organization entry.')

export type UserOrganization = typeof UserOrganizationSchema.infer

export const UserPhoneSchema = type({
  'customType?': type('string').describe('Custom Type.'),
  'primary?': type('boolean').describe("If this is user's primary phone or not."),
  'type?': type('string').describe(
    'Each entry can have a type which indicates standard types of that entry. For example phone could be of home_fax work mobile etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
  ),
  'value?': type('string').describe('Phone number.'),
}).describe('JSON template for a phone entry.')

export type UserPhone = typeof UserPhoneSchema.infer

export const UserPhotoSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the photo in pixels.',
  ),
  'id?': type('string').describe('The ID the API uses to uniquely identify the user.'),
  'kind?': type('string').describe(
    'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
  ),
  'mimeType?': type('string').describe(
    'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
  ),
  'photoData?': type('string').describe(
    "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
  ),
  'primaryEmail?': type('string').describe("The user's primary email address."),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the photo in pixels.',
  ),
})

export type UserPhoto = typeof UserPhotoSchema.infer

export const UserPosixAccountSchema = type({
  'accountId?': type('string').describe('A POSIX account field identifier.'),
  'gecos?': type('string').describe('The GECOS (user information) for this account.'),
  'gid?': type('string').describe('The default group ID.'),
  'homeDirectory?': type('string').describe('The path to the home directory for this account.'),
  'operatingSystemType?': type('string').describe('The operating system type for this account.'),
  'primary?': type('boolean').describe("If this is user's primary account within the SystemId."),
  'shell?': type('string').describe('The path to the login shell for this account.'),
  'systemId?': type('string').describe(
    'System identifier for which account Username or Uid apply to.',
  ),
  'uid?': type('string').describe('The POSIX compliant user ID.'),
  'username?': type('string').describe('The username of the account.'),
}).describe('JSON template for a POSIX account entry.')

export type UserPosixAccount = typeof UserPosixAccountSchema.infer

export const UserRelationSchema = type({
  'customType?': type('string').describe('Custom Type.'),
  'type?': type('string').describe(
    'The relation of the user. Some of the possible values are mother father sister brother manager assistant partner.',
  ),
  'value?': type('string').describe('The name of the relation.'),
}).describe('JSON template for a relation entry.')

export type UserRelation = typeof UserRelationSchema.infer

export const UserSshPublicKeySchema = type({
  'expirationTimeUsec?': type('string').describe('An expiration time in microseconds since epoch.'),
  'fingerprint?': type('string').describe(
    'A SHA-256 fingerprint of the SSH public key. (Read-only)',
  ),
  'key?': type('string').describe('An SSH public key.'),
}).describe('JSON template for a POSIX account entry.')

export type UserSshPublicKey = typeof UserSshPublicKeySchema.infer

export const UserUndeleteSchema = type({
  'orgUnitPath?': type('string').describe('OrgUnit of User'),
})

export type UserUndelete = typeof UserUndeleteSchema.infer

export const UserWebsiteSchema = type({
  'customType?': type('string').describe('Custom Type.'),
  'primary?': type('boolean').describe("If this is user's primary website or not."),
  'type?': type('string').describe(
    'Each entry can have a type which indicates standard types of that entry. For example website could be of home work blog etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
  ),
  'value?': type('string').describe('Website.'),
}).describe('JSON template for a website entry.')

export type UserWebsite = typeof UserWebsiteSchema.infer

export const UsersSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe('Kind of resource this is.'),
  'nextPageToken?': type('string').describe('Token used to access next page of this result.'),
  'trigger_event?': type('string').describe(
    'Event that triggered this response (only used in case of Push Response)',
  ),
  'users?': type(UserSchema).array().describe('A list of user objects.'),
})

export type Users = typeof UsersSchema.infer

export const VerificationCodeSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe(
    'The type of the resource. This is always `admin#directory#verificationCode`.',
  ),
  'userId?': type('string').describe('The obfuscated unique ID of the user.'),
  'verificationCode?': type('string').describe(
    'A current verification code for the user. Invalidated or used verification codes are not returned as part of the result.',
  ),
}).describe(
  'The Directory API allows you to view, generate, and invalidate backup verification codes for a user.',
)

export type VerificationCode = typeof VerificationCodeSchema.infer

export const VerificationCodesSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(VerificationCodeSchema).array().describe('A list of verification code resources.'),
  'kind?': type('string').describe(
    'The type of the resource. This is always `admin#directory#verificationCodesList`.',
  ),
}).describe('JSON response template for list verification codes operation in Directory API.')

export type VerificationCodes = typeof VerificationCodesSchema.infer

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

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/admin.chrome.printers':
          'See, add, edit, and permanently delete the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.chrome.printers.readonly':
          'See the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.directory.customer':
          'View and manage customer related information',
        'https://www.googleapis.com/auth/admin.directory.customer.readonly':
          'View customer related information',
        'https://www.googleapis.com/auth/admin.directory.device.chromeos':
          "View and manage your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly':
          "View your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile':
          "View and manage your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile.action':
          'Manage your mobile devices by performing administrative tasks',
        'https://www.googleapis.com/auth/admin.directory.device.mobile.readonly':
          "View your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.domain':
          'View and manage the provisioning of domains for your customers',
        'https://www.googleapis.com/auth/admin.directory.domain.readonly':
          'View domains related to your customers',
        'https://www.googleapis.com/auth/admin.directory.group':
          'View and manage the provisioning of groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member':
          'View and manage group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member.readonly':
          'View group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.readonly':
          'View groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit':
          'View and manage organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit.readonly':
          'View organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar':
          'View and manage the provisioning of calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly':
          'View calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement':
          'Manage delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly':
          'View delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.user':
          'View and manage the provisioning of users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias':
          'View and manage user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias.readonly':
          'View user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.readonly':
          'See info about users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.security':
          'Manage data access permissions for users on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema':
          'View and manage the provisioning of user schemas on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema.readonly':
          'View user schemas on your domain',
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
        'https://www.googleapis.com/auth/admin.chrome.printers':
          'See, add, edit, and permanently delete the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.chrome.printers.readonly':
          'See the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.directory.customer':
          'View and manage customer related information',
        'https://www.googleapis.com/auth/admin.directory.customer.readonly':
          'View customer related information',
        'https://www.googleapis.com/auth/admin.directory.device.chromeos':
          "View and manage your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly':
          "View your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile':
          "View and manage your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile.action':
          'Manage your mobile devices by performing administrative tasks',
        'https://www.googleapis.com/auth/admin.directory.device.mobile.readonly':
          "View your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.domain':
          'View and manage the provisioning of domains for your customers',
        'https://www.googleapis.com/auth/admin.directory.domain.readonly':
          'View domains related to your customers',
        'https://www.googleapis.com/auth/admin.directory.group':
          'View and manage the provisioning of groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member':
          'View and manage group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member.readonly':
          'View group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.readonly':
          'View groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit':
          'View and manage organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit.readonly':
          'View organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar':
          'View and manage the provisioning of calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly':
          'View calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement':
          'Manage delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly':
          'View delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.user':
          'View and manage the provisioning of users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias':
          'View and manage user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias.readonly':
          'View user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.readonly':
          'See info about users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.security':
          'Manage data access permissions for users on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema':
          'View and manage the provisioning of user schemas on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema.readonly':
          'View user schemas on your domain',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
      'includeChildOrgunits?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'orderBy?':
        "'annotatedLocation' | 'annotatedUser' | 'lastSync' | 'notes' | 'serialNumber' | 'status'",
      'orgUnitPath?': 'string',
      'pageToken?': 'string',
      'projection?': "'BASIC' | 'FULL'",
      'query?': 'string',
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': ChromeOsDevicesSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
        orgUnitPath: 'string',
      })['~standard'],
    },
    json: { '~standard': ChromeOsMoveDevicesToOuSchema['~standard'] },
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', deviceId: 'string' })['~standard'] },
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
      'projection?': "'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ChromeOsDeviceSchema['~standard'] },
})

export const putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', deviceId: 'string' })['~standard'] },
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
      'projection?': "'BASIC' | 'FULL'",
    })['~standard'],
  },
  json: { '~standard': ChromeOsDeviceSchema['~standard'] },
  response: { '~standard': ChromeOsDeviceSchema['~standard'] },
})

export const patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', deviceId: 'string' })['~standard'] },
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
      'projection?': "'BASIC' | 'FULL'",
    })['~standard'],
  },
  json: { '~standard': ChromeOsDeviceSchema['~standard'] },
  response: { '~standard': ChromeOsDeviceSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdHandler =
  defineHandler({
    param: {
      '~standard': type({ customerId: 'string', deviceId: 'string', commandId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': DirectoryChromeosdevicesCommandSchema['~standard'] },
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommandHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', deviceId: 'string' })['~standard'] },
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
    json: { '~standard': DirectoryChromeosdevicesIssueCommandRequestSchema['~standard'] },
    response: { '~standard': DirectoryChromeosdevicesIssueCommandResponseSchema['~standard'] },
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', resourceId: 'string' })['~standard'] },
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
    json: { '~standard': ChromeOsDeviceActionSchema['~standard'] },
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
    json: { '~standard': BatchChangeChromeOsDeviceStatusRequestSchema['~standard'] },
    response: { '~standard': BatchChangeChromeOsDeviceStatusResponseSchema['~standard'] },
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'orderBy?': "'deviceId' | 'email' | 'lastSync' | 'model' | 'name' | 'os' | 'status' | 'type'",
      'pageToken?': 'string',
      'projection?': "'BASIC' | 'FULL'",
      'query?': 'string',
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': MobileDevicesSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', resourceId: 'string' })['~standard'] },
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
      'projection?': "'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': MobileDeviceSchema['~standard'] },
})

export const deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler(
  {
    param: { '~standard': type({ customerId: 'string', resourceId: 'string' })['~standard'] },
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
  },
)

export const postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', resourceId: 'string' })['~standard'] },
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
    json: { '~standard': MobileDeviceActionSchema['~standard'] },
  })

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
      'orgUnitPath?': 'string',
      'type?': "'all' | 'children' | 'allIncludingParent'",
    })['~standard'],
  },
  response: { '~standard': OrgUnitsSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
  json: { '~standard': OrgUnitSchema['~standard'] },
  response: { '~standard': OrgUnitSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', orgUnitPath: 'string' })['~standard'] },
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
  response: { '~standard': OrgUnitSchema['~standard'] },
})

export const putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', orgUnitPath: 'string' })['~standard'] },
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
  json: { '~standard': OrgUnitSchema['~standard'] },
  response: { '~standard': OrgUnitSchema['~standard'] },
})

export const deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', orgUnitPath: 'string' })['~standard'] },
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
})

export const patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', orgUnitPath: 'string' })['~standard'] },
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
  json: { '~standard': OrgUnitSchema['~standard'] },
  response: { '~standard': OrgUnitSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
  response: { '~standard': SchemasSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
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
  json: { '~standard': SchemaSchema['~standard'] },
  response: { '~standard': SchemaSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', schemaKey: 'string' })['~standard'] },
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
  response: { '~standard': SchemaSchema['~standard'] },
})

export const putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', schemaKey: 'string' })['~standard'] },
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
  json: { '~standard': SchemaSchema['~standard'] },
  response: { '~standard': SchemaSchema['~standard'] },
})

export const deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', schemaKey: 'string' })['~standard'] },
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
})

export const patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', schemaKey: 'string' })['~standard'] },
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
  json: { '~standard': SchemaSchema['~standard'] },
  response: { '~standard': SchemaSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
      'parentDomainName?': 'string',
    })['~standard'],
  },
  response: { '~standard': DomainAliasesSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': DomainAliasSchema['~standard'] },
  response: { '~standard': DomainAliasSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler = defineHandler(
  {
    param: { '~standard': type({ customer: 'string', domainAliasName: 'string' })['~standard'] },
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
    response: { '~standard': DomainAliasSchema['~standard'] },
  },
)

export const deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', domainAliasName: 'string' })['~standard'] },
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
  })

export const getAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  response: { '~standard': Domains2Schema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': DomainsSchema['~standard'] },
  response: { '~standard': DomainsSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', domainName: 'string' })['~standard'] },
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
  response: { '~standard': DomainsSchema['~standard'] },
})

export const deleteAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', domainName: 'string' })['~standard'] },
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
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': BuildingsSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
      'coordinatesSource?': "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
    })['~standard'],
  },
  json: { '~standard': BuildingSchema['~standard'] },
  response: { '~standard': BuildingSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: { '~standard': type({ customer: 'string', buildingId: 'string' })['~standard'] },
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
    response: { '~standard': BuildingSchema['~standard'] },
  },
)

export const putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: { '~standard': type({ customer: 'string', buildingId: 'string' })['~standard'] },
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
        'coordinatesSource?': "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
      })['~standard'],
    },
    json: { '~standard': BuildingSchema['~standard'] },
    response: { '~standard': BuildingSchema['~standard'] },
  },
)

export const deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', buildingId: 'string' })['~standard'] },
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', buildingId: 'string' })['~standard'] },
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
        'coordinatesSource?': "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
      })['~standard'],
    },
    json: { '~standard': BuildingSchema['~standard'] },
    response: { '~standard': BuildingSchema['~standard'] },
  })

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'orderBy?': 'string',
      'pageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': CalendarResourcesSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': CalendarResourceSchema['~standard'] },
  response: { '~standard': CalendarResourceSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', calendarResourceId: 'string' })['~standard'] },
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
    response: { '~standard': CalendarResourceSchema['~standard'] },
  })

export const putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', calendarResourceId: 'string' })['~standard'] },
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
    json: { '~standard': CalendarResourceSchema['~standard'] },
    response: { '~standard': CalendarResourceSchema['~standard'] },
  })

export const deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', calendarResourceId: 'string' })['~standard'] },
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', calendarResourceId: 'string' })['~standard'] },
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
    json: { '~standard': CalendarResourceSchema['~standard'] },
    response: { '~standard': CalendarResourceSchema['~standard'] },
  })

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': FeaturesSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': FeatureSchema['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', featureKey: 'string' })['~standard'] },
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
  response: { '~standard': FeatureSchema['~standard'] },
})

export const putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', featureKey: 'string' })['~standard'] },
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
  json: { '~standard': FeatureSchema['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', featureKey: 'string' })['~standard'] },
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', featureKey: 'string' })['~standard'] },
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
    json: { '~standard': FeatureSchema['~standard'] },
    response: { '~standard': FeatureSchema['~standard'] },
  })

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', oldName: 'string' })['~standard'] },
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
    json: { '~standard': FeatureRenameSchema['~standard'] },
  })

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
      'includeIndirectRoleAssignments?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'pageToken?': 'string',
      'roleId?': 'string',
      'userKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': RoleAssignmentsSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': RoleAssignmentSchema['~standard'] },
  response: { '~standard': RoleAssignmentSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', roleAssignmentId: 'string' })['~standard'] },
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
    response: { '~standard': RoleAssignmentSchema['~standard'] },
  })

export const deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string', roleAssignmentId: 'string' })['~standard'] },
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
  })

export const getAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': RolesSchema['~standard'] },
})

export const postAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  response: { '~standard': PrivilegesSchema['~standard'] },
})

export const getAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', roleId: 'string' })['~standard'] },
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
  response: { '~standard': RoleSchema['~standard'] },
})

export const putAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', roleId: 'string' })['~standard'] },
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
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const deleteAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', roleId: 'string' })['~standard'] },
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
})

export const patchAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ customer: 'string', roleId: 'string' })['~standard'] },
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
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: { '~standard': type({ customerKey: 'string' })['~standard'] },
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
  response: { '~standard': CustomerSchema['~standard'] },
})

export const putAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: { '~standard': type({ customerKey: 'string' })['~standard'] },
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
  json: { '~standard': CustomerSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const patchAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: { '~standard': type({ customerKey: 'string' })['~standard'] },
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
  json: { '~standard': CustomerSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const getAdminDirectoryV1GroupsHandler = defineHandler({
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
      'customer?': 'string',
      'domain?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'orderBy?': "'email'",
      'pageToken?': 'string',
      'query?': 'string',
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'userKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': GroupsSchema['~standard'] },
})

export const postAdminDirectoryV1GroupsHandler = defineHandler({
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
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
  response: { '~standard': GroupSchema['~standard'] },
})

export const putAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
})

export const patchAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
  response: { '~standard': AliasesSchema['~standard'] },
})

export const postAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
  json: { '~standard': AliasSchema['~standard'] },
  response: { '~standard': AliasSchema['~standard'] },
})

export const deleteAdminDirectoryV1GroupsGroupKeyAliasesAliasHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string', alias: 'string' })['~standard'] },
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
})

export const getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string', memberKey: 'string' })['~standard'] },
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
  response: { '~standard': MembersHasMemberSchema['~standard'] },
})

export const getAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
      'includeDerivedMembership?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageToken?': 'string',
      'roles?': 'string',
    })['~standard'],
  },
  response: { '~standard': MembersSchema['~standard'] },
})

export const postAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string' })['~standard'] },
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
  json: { '~standard': MemberSchema['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string', memberKey: 'string' })['~standard'] },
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
  response: { '~standard': MemberSchema['~standard'] },
})

export const putAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string', memberKey: 'string' })['~standard'] },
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
  json: { '~standard': MemberSchema['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string', memberKey: 'string' })['~standard'] },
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
})

export const patchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: { '~standard': type({ groupKey: 'string', memberKey: 'string' })['~standard'] },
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
  json: { '~standard': MemberSchema['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getAdminDirectoryV1UsersHandler = defineHandler({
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
      'customFieldMask?': 'string',
      'customer?': 'string',
      'domain?': 'string',
      'event?': "'add' | 'delete' | 'makeAdmin' | 'undelete' | 'update'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'orderBy?': "'email' | 'familyName' | 'givenName'",
      'pageToken?': 'string',
      'projection?': "'basic' | 'custom' | 'full'",
      'query?': 'string',
      'showDeleted?': 'string',
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'viewType?': "'admin_view' | 'domain_public'",
    })['~standard'],
  },
  response: { '~standard': UsersSchema['~standard'] },
})

export const postAdminDirectoryV1UsersHandler = defineHandler({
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
      'resolveConflictAccount?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postAdminDirectoryV1UsersWatchHandler = defineHandler({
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
      'customFieldMask?': 'string',
      'customer?': 'string',
      'domain?': 'string',
      'event?': "'add' | 'delete' | 'makeAdmin' | 'undelete' | 'update'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'orderBy?': "'email' | 'familyName' | 'givenName'",
      'pageToken?': 'string',
      'projection?': "'basic' | 'custom' | 'full'",
      'query?': 'string',
      'showDeleted?': 'string',
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'viewType?': "'admin_view' | 'domain_public'",
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
      'customFieldMask?': 'string',
      'projection?': "'basic' | 'custom' | 'full'",
      'viewType?': "'admin_view' | 'domain_public'",
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
})

export const patchAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
      'event?': "'add' | 'delete'",
    })['~standard'],
  },
  response: { '~standard': AliasesSchema['~standard'] },
})

export const postAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  json: { '~standard': AliasSchema['~standard'] },
  response: { '~standard': AliasSchema['~standard'] },
})

export const postAdminDirectoryV1UsersUserKeyAliasesWatchHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
      'event?': "'add' | 'delete'",
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const deleteAdminDirectoryV1UsersUserKeyAliasesAliasHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string', alias: 'string' })['~standard'] },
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
})

export const getAdminDirectoryV1UsersUserKeyAspsHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  response: { '~standard': AspsSchema['~standard'] },
})

export const getAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      userKey: 'string',
      codeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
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
  response: { '~standard': AspSchema['~standard'] },
})

export const deleteAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      userKey: 'string',
      codeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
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
})

export const postAdminDirectoryV1UsersUserKeyMakeAdminHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  json: { '~standard': UserMakeAdminSchema['~standard'] },
})

export const getAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  response: { '~standard': UserPhotoSchema['~standard'] },
})

export const putAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  json: { '~standard': UserPhotoSchema['~standard'] },
  response: { '~standard': UserPhotoSchema['~standard'] },
})

export const deleteAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
})

export const patchAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  json: { '~standard': UserPhotoSchema['~standard'] },
  response: { '~standard': UserPhotoSchema['~standard'] },
})

export const postAdminDirectoryV1UsersUserKeySignOutHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
})

export const getAdminDirectoryV1UsersUserKeyTokensHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  response: { '~standard': TokensSchema['~standard'] },
})

export const getAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string', clientId: 'string' })['~standard'] },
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
  response: { '~standard': TokenSchema['~standard'] },
})

export const deleteAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string', clientId: 'string' })['~standard'] },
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
})

export const postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
})

export const postAdminDirectoryV1UsersUserKeyUndeleteHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  json: { '~standard': UserUndeleteSchema['~standard'] },
})

export const getAdminDirectoryV1UsersUserKeyVerificationCodesHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
  response: { '~standard': VerificationCodesSchema['~standard'] },
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesGenerateHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateHandler = defineHandler({
  param: { '~standard': type({ userKey: 'string' })['~standard'] },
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
})

export const getAdminDirectoryV1NameHandler = defineHandler({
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
  response: { '~standard': PrintServerSchema['~standard'] },
})

export const deleteAdminDirectoryV1NameHandler = defineHandler({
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

export const patchAdminDirectoryV1NameHandler = defineHandler({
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
  json: { '~standard': PrintServerSchema['~standard'] },
  response: { '~standard': PrintServerSchema['~standard'] },
})

export const getAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'orgUnitId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPrintServersResponseSchema['~standard'] },
})

export const postAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
  json: { '~standard': PrintServerSchema['~standard'] },
  response: { '~standard': PrintServerSchema['~standard'] },
})

export const postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersHandler =
  defineHandler({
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
    json: { '~standard': BatchCreatePrintServersRequestSchema['~standard'] },
    response: { '~standard': BatchCreatePrintServersResponseSchema['~standard'] },
  })

export const postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersHandler =
  defineHandler({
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
    json: { '~standard': BatchDeletePrintServersRequestSchema['~standard'] },
    response: { '~standard': BatchDeletePrintServersResponseSchema['~standard'] },
  })

export const getAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'orgUnitId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPrintersResponseSchema['~standard'] },
})

export const postAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
  json: { '~standard': PrinterSchema['~standard'] },
  response: { '~standard': PrinterSchema['~standard'] },
})

export const postAdminDirectoryV1ParentChromePrintersBatchCreatePrintersHandler = defineHandler({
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
  json: { '~standard': BatchCreatePrintersRequestSchema['~standard'] },
  response: { '~standard': BatchCreatePrintersResponseSchema['~standard'] },
})

export const postAdminDirectoryV1ParentChromePrintersBatchDeletePrintersHandler = defineHandler({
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
  json: { '~standard': BatchDeletePrintersRequestSchema['~standard'] },
  response: { '~standard': BatchDeletePrintersResponseSchema['~standard'] },
})

export const getAdminDirectoryV1ParentChromePrintersListPrinterModelsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPrinterModelsResponseSchema['~standard'] },
})

export const postAdminDirectoryV1ChannelsStopHandler = defineHandler({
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
  json: { '~standard': ChannelSchema['~standard'] },
})
