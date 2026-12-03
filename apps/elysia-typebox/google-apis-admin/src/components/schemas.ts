import { t } from 'elysia'

export const AliasSchema = t.Object(
  {
    alias: t.Optional(t.String()),
    etag: t.Optional(t.String()),
    id: t.Optional(t.String()),
    kind: t.Optional(t.String({ default: 'admin#directory#alias' })),
    primaryEmail: t.Optional(t.String()),
  },
  { description: 'JSON template for Alias object in Directory API.' },
)

export const AliasesSchema = t.Object(
  {
    aliases: t.Optional(t.Array(t.Unknown())),
    etag: t.Optional(t.String()),
    kind: t.Optional(t.String({ default: 'admin#directory#aliases' })),
  },
  { description: 'JSON response template to list aliases in Directory API.' },
)

export const AspSchema = t.Object(
  {
    codeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The unique ID of the ASP.',
      }),
    ),
    creationTime: t.Optional(
      t.String({
        description:
          'The time when the ASP was created. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
      }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the ASP.' })),
    kind: t.Optional(
      t.String({
        description: 'The type of the API resource. This is always `admin#directory#asp`.',
        default: 'admin#directory#asp',
      }),
    ),
    lastTimeUsed: t.Optional(
      t.String({
        description:
          'The time when the ASP was last used. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the application that the user, represented by their `userId`, entered when the ASP was created.',
      }),
    ),
    userKey: t.Optional(t.String({ description: 'The unique ID of the user who issued the ASP.' })),
  },
  {
    description:
      'An application-specific password (ASP) is used with applications that do not accept a verification code when logging into the application on certain devices. The ASP access code is used instead of the login and password you commonly use when accessing an application through a browser. For more information about ASPs and how to create one, see the [help center](https://support.google.com/a/answer/2537800#asp).',
  },
)

export const AspsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  items: t.Optional(t.Array(AspSchema, { description: 'A list of ASP resources.' })),
  kind: t.Optional(
    t.String({
      description: 'The type of the API resource. This is always `admin#directory#aspList`.',
      default: 'admin#directory#aspList',
    }),
  ),
})

export const AuxiliaryMessageSchema = t.Object(
  {
    auxiliaryMessage: t.Optional(
      t.String({
        description:
          'Human readable message in English. Example: "Given printer is invalid or no longer supported."',
      }),
    ),
    fieldMask: t.Optional(t.String({ description: 'Field that this message concerns.' })),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'SEVERITY_INFO', 'SEVERITY_WARNING', 'SEVERITY_ERROR'], {
        description: 'Message severity',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Auxiliary message about issues with printers or settings. Example: {message_type:AUXILIARY_MESSAGE_WARNING, field_mask:make_and_model, message:"Given printer is invalid or no longer supported."}',
  },
)

export const BatchChangeChromeOsDeviceStatusRequestSchema = t.Object(
  {
    changeChromeOsDeviceStatusAction: t.Optional(
      t.UnionEnum(
        [
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED',
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION',
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE',
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE',
        ],
        {
          description:
            'Required. The action to take on the ChromeOS device in order to change its status.',
          default: undefined,
        },
      ),
    ),
    deprovisionReason: t.Optional(
      t.UnionEnum(
        [
          'DEPROVISION_REASON_UNSPECIFIED',
          'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT',
          'DEPROVISION_REASON_UPGRADE',
          'DEPROVISION_REASON_DOMAIN_MOVE',
          'DEPROVISION_REASON_SERVICE_EXPIRATION',
          'DEPROVISION_REASON_OTHER',
          'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT',
          'DEPROVISION_REASON_RETIRING_DEVICE',
          'DEPROVISION_REASON_UPGRADE_TRANSFER',
          'DEPROVISION_REASON_NOT_REQUIRED',
          'DEPROVISION_REASON_REPAIR_CENTER',
        ],
        {
          description:
            "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
          default: undefined,
        },
      ),
    ),
    deviceIds: t.Optional(
      t.Array(t.String(), {
        description: 'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
      }),
    ),
  },
  { description: 'A request for changing the status of a batch of ChromeOS devices.' },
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

export const ChangeChromeOsDeviceStatusSucceededSchema = t.Object(
  {},
  { description: 'Response for a successful ChromeOS device status change.' },
)

export const ChangeChromeOsDeviceStatusResultSchema = t.Object(
  {
    deviceId: t.Optional(t.String({ description: 'The unique ID of the ChromeOS device.' })),
    error: t.Optional(StatusSchema),
    response: t.Optional(ChangeChromeOsDeviceStatusSucceededSchema),
  },
  { description: 'The result of a single ChromeOS device for a Change state operation.' },
)

export const BatchChangeChromeOsDeviceStatusResponseSchema = t.Object(
  {
    changeChromeOsDeviceStatusResults: t.Optional(
      t.Array(ChangeChromeOsDeviceStatusResultSchema, {
        description: 'The results for each of the ChromeOS devices provided in the request.',
      }),
    ),
  },
  { description: 'The response of changing the status of a batch of ChromeOS devices.' },
)

export const PrintServerSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the print server was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'Editable. Description of the print server (as shown in the Admin console).',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Editable. Display name of the print server (as shown in the Admin console).',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'Immutable. ID of the print server. Leave empty when creating.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
      }),
    ),
    orgUnitId: t.Optional(
      t.String({
        description:
          "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
      }),
    ),
    uri: t.Optional(t.String({ description: 'Editable. Print server URI.' })),
  },
  { description: 'Configuration for a print server.' },
)

export const CreatePrintServerRequestSchema = t.Object(
  {
    parent: t.Optional(
      t.String({
        description:
          "Required. The [unique ID](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers) of the customer's Google Workspace account. Format: `customers/{id}`",
      }),
    ),
    printServer: t.Optional(PrintServerSchema),
  },
  { description: 'Request for adding a new print server.' },
)

export const BatchCreatePrintServersRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(CreatePrintServerRequestSchema, {
        description:
          'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
      }),
    ),
  },
  { description: 'Request to add multiple new print servers in a batch.' },
)

export const PrintServerFailureInfoSchema = t.Object(
  {
    errorCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Canonical code for why the update failed to apply.', default: undefined },
      ),
    ),
    errorMessage: t.Optional(t.String({ description: 'Failure reason message.' })),
    printServer: t.Optional(PrintServerSchema),
    printServerId: t.Optional(t.String({ description: 'ID of a failed print server.' })),
  },
  { description: 'Info about failures' },
)

export const BatchCreatePrintServersResponseSchema = t.Object({
  failures: t.Optional(
    t.Array(PrintServerFailureInfoSchema, {
      description:
        'A list of create failures. `PrintServer` IDs are not populated, as print servers were not created.',
    }),
  ),
  printServers: t.Optional(
    t.Array(PrintServerSchema, {
      description: 'A list of successfully created print servers with their IDs populated.',
    }),
  ),
})

export const PrinterSchema = t.Object(
  {
    auxiliaryMessages: t.ReadonlyOptional(
      t.Array(AuxiliaryMessageSchema, {
        description:
          'Output only. Auxiliary messages about issues with the printer configuration if any.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when printer was created.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Editable. Description of printer.' })),
    displayName: t.Optional(t.String({ description: 'Editable. Name of printer.' })),
    id: t.Optional(
      t.String({ description: 'Id of the printer. (During printer creation leave empty)' }),
    ),
    makeAndModel: t.Optional(
      t.String({
        description:
          'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
      }),
    ),
    orgUnitId: t.Optional(
      t.String({
        description:
          'Organization Unit that owns this printer (Only can be set during Printer creation)',
      }),
    ),
    uri: t.Optional(t.String({ description: 'Editable. Printer URI.' })),
    useDriverlessConfig: t.Optional(
      t.Boolean({
        description:
          "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
      }),
    ),
  },
  { description: 'Printer configuration.' },
)

export const CreatePrinterRequestSchema = t.Object(
  {
    parent: t.Optional(
      t.String({
        description: 'Required. The name of the customer. Format: customers/{customer_id}',
      }),
    ),
    printer: t.Optional(PrinterSchema),
  },
  { description: 'Request for adding a new printer.' },
)

export const BatchCreatePrintersRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(CreatePrinterRequestSchema, {
        description: 'A list of Printers to be created. Max 50 at a time.',
      }),
    ),
  },
  { description: 'Request for adding new printers in batch.' },
)

export const FailureInfoSchema = t.Object(
  {
    errorCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Canonical code for why the update failed to apply.', default: undefined },
      ),
    ),
    errorMessage: t.Optional(t.String({ description: 'Failure reason message.' })),
    printer: t.Optional(PrinterSchema),
    printerId: t.Optional(t.String({ description: 'Id of a failed printer.' })),
  },
  { description: 'Info about failures' },
)

export const BatchCreatePrintersResponseSchema = t.Object(
  {
    failures: t.Optional(
      t.Array(FailureInfoSchema, {
        description:
          'A list of create failures. Printer IDs are not populated, as printer were not created.',
      }),
    ),
    printers: t.Optional(
      t.Array(PrinterSchema, {
        description: 'A list of successfully created printers with their IDs populated.',
      }),
    ),
  },
  { description: 'Response for adding new printers in batch.' },
)

export const BatchDeletePrintServersRequestSchema = t.Object(
  {
    printServerIds: t.Optional(
      t.Array(t.String(), {
        description: 'A list of print server IDs that should be deleted (max `100` per batch).',
      }),
    ),
  },
  { description: 'Request to delete multiple existing print servers in a batch.' },
)

export const BatchDeletePrintServersResponseSchema = t.Object({
  failedPrintServers: t.Optional(
    t.Array(PrintServerFailureInfoSchema, { description: 'A list of update failures.' }),
  ),
  printServerIds: t.Optional(
    t.Array(t.String(), {
      description: 'A list of print server IDs that were successfully deleted.',
    }),
  ),
})

export const BatchDeletePrintersRequestSchema = t.Object(
  {
    printerIds: t.Optional(
      t.Array(t.String(), {
        description: 'A list of Printer.id that should be deleted. Max 100 at a time.',
      }),
    ),
  },
  { description: 'Request for deleting existing printers in batch.' },
)

export const BatchDeletePrintersResponseSchema = t.Object(
  {
    failedPrinters: t.Optional(
      t.Array(FailureInfoSchema, { description: 'A list of update failures.' }),
    ),
    printerIds: t.Optional(
      t.Array(t.String(), { description: 'A list of Printer.id that were successfully deleted.' }),
    ),
  },
  { description: 'Response for deleting existing printers in batch.' },
)

export const BuildingAddressSchema = t.Object(
  {
    addressLines: t.Optional(
      t.Array(t.String(), {
        description: 'Unstructured address lines describing the lower levels of an address.',
      }),
    ),
    administrativeArea: t.Optional(
      t.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description: 'Optional. BCP-47 language code of the contents of this address (if known).',
      }),
    ),
    locality: t.Optional(
      t.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use addressLines.',
      }),
    ),
    postalCode: t.Optional(t.String({ description: 'Optional. Postal code of the address.' })),
    regionCode: t.Optional(
      t.String({ description: 'Required. CLDR region code of the country/region of the address.' }),
    ),
    sublocality: t.Optional(t.String({ description: 'Optional. Sublocality of the address.' })),
  },
  { description: 'Public API: Resources.buildings' },
)

export const BuildingCoordinatesSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({ format: 'double', description: 'Latitude in decimal degrees.' }),
    ),
    longitude: t.Optional(
      t.Number({ format: 'double', description: 'Longitude in decimal degrees.' }),
    ),
  },
  { description: 'Public API: Resources.buildings' },
)

export const BuildingSchema = t.Object(
  {
    address: t.Optional(BuildingAddressSchema),
    buildingId: t.Optional(
      t.String({
        description: 'Unique identifier for the building. The maximum length is 100 characters.',
      }),
    ),
    buildingName: t.Optional(
      t.String({
        description:
          'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
      }),
    ),
    coordinates: t.Optional(BuildingCoordinatesSchema),
    description: t.Optional(
      t.String({
        description: 'A brief description of the building. For example, "Chelsea Market".',
      }),
    ),
    etags: t.Optional(t.String({ description: 'ETag of the resource.' })),
    floorNames: t.Optional(
      t.Array(t.String(), {
        description:
          'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#buildings#Building',
      }),
    ),
  },
  { description: 'Public API: Resources.buildings' },
)

export const BuildingsSchema = t.Object(
  {
    buildings: t.Optional(
      t.Array(BuildingSchema, { description: 'The Buildings in this page of results.' }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#buildings#buildingsList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { description: 'Public API: Resources.buildings' },
)

export const CalendarResourceSchema = t.Object(
  {
    buildingId: t.Optional(
      t.String({ description: 'Unique ID for the building a resource is located in.' }),
    ),
    capacity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Capacity of a resource, number of seats in a room.',
      }),
    ),
    etags: t.Optional(t.String({ description: 'ETag of the resource.' })),
    featureInstances: t.Optional(t.Unknown()),
    floorName: t.Optional(t.String({ description: 'Name of the floor a resource is located on.' })),
    floorSection: t.Optional(
      t.String({ description: 'Name of the section within a floor a resource is located in.' }),
    ),
    generatedResourceName: t.Optional(
      t.String({
        description:
          'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
        default: 'admin#directory#resources#calendars#CalendarResource',
      }),
    ),
    resourceCategory: t.Optional(
      t.String({
        description:
          'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
      }),
    ),
    resourceDescription: t.Optional(
      t.String({ description: 'Description of the resource, visible only to admins.' }),
    ),
    resourceEmail: t.Optional(
      t.String({
        description:
          'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
      }),
    ),
    resourceId: t.Optional(t.String({ description: 'The unique ID for the calendar resource.' })),
    resourceName: t.Optional(
      t.String({
        description: 'The name of the calendar resource. For example, "Training Room 1A".',
      }),
    ),
    resourceType: t.Optional(
      t.String({
        description: 'The type of the calendar resource, intended for non-room resources.',
      }),
    ),
    userVisibleDescription: t.Optional(
      t.String({ description: 'Description of the resource, visible to users and admins.' }),
    ),
  },
  { description: 'Public API: Resources.calendars' },
)

export const CalendarResourcesSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    items: t.Optional(
      t.Array(CalendarResourceSchema, {
        description: 'The CalendarResources in this page of results.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies this as a collection of CalendarResources. This is always `admin#directory#resources#calendars#calendarResourcesList`.',
        default: 'admin#directory#resources#calendars#calendarResourcesList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { description: 'Public API: Resources.calendars' },
)

export const ChannelSchema = t.Object(
  {
    address: t.Optional(
      t.String({ description: 'The address where notifications are delivered for this channel.' }),
    ),
    expiration: t.Optional(
      t.String({
        description:
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'A UUID or similar unique string that identifies this channel.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        default: 'api#channel',
      }),
    ),
    params: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
      }),
    ),
    payload: t.Optional(
      t.Boolean({
        description: 'A Boolean value to indicate whether payload is wanted. Optional.',
      }),
    ),
    resourceId: t.Optional(
      t.String({
        description:
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      }),
    ),
    resourceUri: t.Optional(
      t.String({ description: 'A version-specific identifier for the watched resource.' }),
    ),
    token: t.Optional(
      t.String({
        description:
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'The type of delivery mechanism used for this channel.' }),
    ),
  },
  { description: 'An notification channel used to watch for resource changes.' },
)

export const OsUpdateStatusSchema = t.Object(
  {
    rebootTime: t.Optional(t.String({ description: 'Date and time of the last reboot.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'updateStateUnspecified',
          'updateStateNotStarted',
          'updateStateDownloadInProgress',
          'updateStateNeedReboot',
        ],
        { description: 'The update state of an OS update.', default: undefined },
      ),
    ),
    targetKioskAppVersion: t.Optional(
      t.String({
        description: 'New required platform version from the pending updated kiosk app.',
      }),
    ),
    targetOsVersion: t.Optional(
      t.String({
        description:
          'New platform version of the OS image being downloaded and applied. It is only set when update status is UPDATE_STATUS_DOWNLOAD_IN_PROGRESS or UPDATE_STATUS_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for UPDATE_STATUS_NEED_REBOOT for some edge cases, e.g. update engine is restarted without a reboot.',
      }),
    ),
    updateCheckTime: t.Optional(
      t.String({ description: 'Date and time of the last update check.' }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Date and time of the last successful OS update.' }),
    ),
  },
  { description: 'Contains information regarding the current OS update status.' },
)

export const ChromeOsDeviceSchema = t.Object(
  {
    activeTimeRanges: t.Optional(
      t.Array(
        t.Object({
          activeTime: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Duration of usage in milliseconds.',
            }),
          ),
          date: t.Optional(t.Date({ description: 'Date of usage' })),
        }),
        { description: 'A list of active time ranges (Read-only).' },
      ),
    ),
    annotatedAssetId: t.Optional(
      t.String({
        description:
          'The asset identifier as noted by an administrator or specified during enrollment.',
      }),
    ),
    annotatedLocation: t.Optional(
      t.String({
        description:
          'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
      }),
    ),
    annotatedUser: t.Optional(
      t.String({
        description:
          'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
      }),
    ),
    autoUpdateExpiration: t.Optional(
      t.String({
        description:
          '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
      }),
    ),
    bootMode: t.Optional(
      t.String({
        description:
          "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
      }),
    ),
    cpuInfo: t.Optional(
      t.Array(
        t.Object(
          {
            architecture: t.Optional(t.String({ description: 'The CPU architecture.' })),
            logicalCpus: t.Optional(
              t.Array(
                t.Object(
                  {
                    cStates: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            displayName: t.Optional(
                              t.String({ description: 'Name of the state.' }),
                            ),
                            sessionDuration: t.Optional(
                              t.String({
                                description: 'Time spent in the state since the last reboot.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                          },
                        ),
                        {
                          description:
                            'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                        },
                      ),
                    ),
                    currentScalingFrequencyKhz: t.Optional(
                      t.Integer({
                        format: 'int32',
                        minimum: -2147483648,
                        maximum: 2147483647,
                        description: 'Current frequency the CPU is running at.',
                      }),
                    ),
                    idleDuration: t.Optional(
                      t.String({ description: 'Idle time since last boot.' }),
                    ),
                    maxScalingFrequencyKhz: t.Optional(
                      t.Integer({
                        format: 'int32',
                        minimum: -2147483648,
                        maximum: 2147483647,
                        description: 'Maximum frequency the CPU is allowed to run at, by policy.',
                      }),
                    ),
                  },
                  { description: 'Status of a single logical CPU.' },
                ),
                { description: 'Information for the Logical CPUs' },
              ),
            ),
            maxClockSpeedKhz: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The max CPU clock speed in kHz.',
              }),
            ),
            model: t.Optional(t.String({ description: 'The CPU model name.' })),
          },
          { description: 'CPU specs for a CPU.' },
        ),
        { description: 'Information regarding CPU specs in the device.' },
      ),
    ),
    cpuStatusReports: t.Optional(
      t.Array(
        t.Object({
          cpuTemperatureInfo: t.Optional(
            t.Array(
              t.Object({
                label: t.Optional(t.String({ description: 'CPU label' })),
                temperature: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description: 'Temperature in Celsius degrees.',
                  }),
                ),
              }),
              { description: 'A list of CPU temperature samples.' },
            ),
          ),
          cpuUtilizationPercentageInfo: t.Optional(
            t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
          ),
          reportTime: t.Optional(t.Date({ description: 'Date and time the report was received.' })),
        }),
        { description: 'Reports of CPU utilization and temperature (Read-only)' },
      ),
    ),
    deprovisionReason: t.Optional(
      t.UnionEnum(
        [
          'DEPROVISION_REASON_UNSPECIFIED',
          'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT',
          'DEPROVISION_REASON_UPGRADE',
          'DEPROVISION_REASON_DOMAIN_MOVE',
          'DEPROVISION_REASON_SERVICE_EXPIRATION',
          'DEPROVISION_REASON_OTHER',
          'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT',
          'DEPROVISION_REASON_RETIRING_DEVICE',
          'DEPROVISION_REASON_UPGRADE_TRANSFER',
          'DEPROVISION_REASON_NOT_REQUIRED',
          'DEPROVISION_REASON_REPAIR_CENTER',
        ],
        { description: '(Read-only) Deprovision reason.', default: undefined },
      ),
    ),
    deviceFiles: t.Optional(
      t.Array(
        t.Object({
          createTime: t.Optional(t.Date({ description: 'Date and time the file was created' })),
          downloadUrl: t.Optional(t.String({ description: 'File download URL' })),
          name: t.Optional(t.String({ description: 'File name' })),
          type: t.Optional(t.String({ description: 'File type' })),
        }),
        { description: 'A list of device files to download (Read-only)' },
      ),
    ),
    deviceId: t.Optional(t.String({ description: 'The unique ID of the Chrome device.' })),
    deviceLicenseType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'deviceLicenseTypeUnspecified',
          'enterprise',
          'enterpriseUpgrade',
          'educationUpgrade',
          'education',
          'kioskUpgrade',
        ],
        { description: 'Output only. Device license type.', readOnly: true, default: undefined },
      ),
    ),
    diskVolumeReports: t.Optional(
      t.Array(
        t.Object({
          volumeInfo: t.Optional(
            t.Array(
              t.Object({
                storageFree: t.Optional(t.String({ description: 'Free disk space [in bytes]' })),
                storageTotal: t.Optional(t.String({ description: 'Total disk space [in bytes]' })),
                volumeId: t.Optional(t.String({ description: 'Volume id' })),
              }),
              { description: 'Disk volumes' },
            ),
          ),
        }),
        { description: 'Reports of disk space and other info about mounted/connected volumes.' },
      ),
    ),
    dockMacAddress: t.Optional(
      t.String({
        description:
          '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    ethernetMacAddress: t.Optional(
      t.String({ description: "The device's MAC address on the ethernet network interface." }),
    ),
    ethernetMacAddress0: t.Optional(
      t.String({
        description:
          '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      }),
    ),
    firmwareVersion: t.Optional(t.String({ description: "The Chrome device's firmware version." })),
    firstEnrollmentTime: t.Optional(
      t.String({ description: 'Date and time for the first time the device was enrolled.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
        default: 'admin#directory#chromeosdevice',
      }),
    ),
    lastDeprovisionTimestamp: t.Optional(
      t.String({
        description: '(Read-only) Date and time for the last deprovision of the device.',
      }),
    ),
    lastEnrollmentTime: t.Optional(
      t.Date({ description: 'Date and time the device was last enrolled (Read-only)' }),
    ),
    lastKnownNetwork: t.Optional(
      t.Array(
        t.Object(
          {
            ipAddress: t.Optional(t.String({ description: 'The IP address.' })),
            wanIpAddress: t.Optional(t.String({ description: 'The WAN IP address.' })),
          },
          { description: 'Information for an ip address.' },
        ),
        { description: 'Contains last known network (Read-only)' },
      ),
    ),
    lastSync: t.Optional(
      t.Date({
        description:
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      }),
    ),
    macAddress: t.Optional(
      t.String({
        description:
          "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
      }),
    ),
    manufactureDate: t.Optional(
      t.String({
        description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
      }),
    ),
    meid: t.Optional(
      t.String({
        description:
          "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          "The device's model information. If the device does not have this information, this property is not included in the response.",
      }),
    ),
    notes: t.Optional(
      t.String({
        description:
          "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
      }),
    ),
    orderNumber: t.Optional(
      t.String({
        description:
          "The device's order number. Only devices directly purchased from Google have an order number.",
      }),
    ),
    orgUnitId: t.Optional(
      t.String({
        description:
          'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
      }),
    ),
    orgUnitPath: t.Optional(
      t.String({
        description:
          "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
      }),
    ),
    osUpdateStatus: t.Optional(OsUpdateStatusSchema),
    osVersion: t.Optional(
      t.String({ description: "The Chrome device's operating system version." }),
    ),
    platformVersion: t.Optional(t.String({ description: "The Chrome device's platform version." })),
    recentUsers: t.Optional(
      t.Array(
        t.Object(
          {
            email: t.Optional(
              t.String({
                description:
                  "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
              }),
            ),
            type: t.Optional(t.String({ description: 'The type of the user.' })),
          },
          {
            description: 'A list of recent device users, in descending order, by last login time.',
          },
        ),
        { description: 'A list of recent device users, in descending order, by last login time.' },
      ),
    ),
    screenshotFiles: t.Optional(
      t.Array(
        t.Object({
          createTime: t.Optional(t.Date({ description: 'Date and time the file was created' })),
          downloadUrl: t.Optional(t.String({ description: 'File download URL' })),
          name: t.Optional(t.String({ description: 'File name' })),
          type: t.Optional(t.String({ description: 'File type' })),
        }),
        {
          description:
            'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
        },
      ),
    ),
    serialNumber: t.Optional(
      t.String({
        description:
          "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
      }),
    ),
    status: t.Optional(t.String({ description: 'The status of the device.' })),
    supportEndDate: t.Optional(
      t.Date({ description: 'Final date the device will be supported (Read-only)' }),
    ),
    systemRamFreeReports: t.Optional(
      t.Array(
        t.Object({
          reportTime: t.Optional(t.Date({ description: 'Date and time the report was received.' })),
          systemRamFreeInfo: t.Optional(t.Array(t.String())),
        }),
        { description: 'Reports of amounts of available RAM memory (Read-only)' },
      ),
    ),
    systemRamTotal: t.Optional(
      t.String({ description: 'Total RAM on the device [in bytes] (Read-only)' }),
    ),
    tpmVersionInfo: t.Optional(
      t.Object(
        {
          family: t.Optional(
            t.String({
              description:
                'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
            }),
          ),
          firmwareVersion: t.Optional(t.String({ description: 'TPM firmware version.' })),
          manufacturer: t.Optional(t.String({ description: 'TPM manufacturer code.' })),
          specLevel: t.Optional(
            t.String({
              description:
                'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
            }),
          ),
          tpmModel: t.Optional(t.String({ description: 'TPM model number.' })),
          vendorSpecific: t.Optional(
            t.String({ description: 'Vendor-specific information such as Vendor ID.' }),
          ),
        },
        { description: 'Trusted Platform Module (TPM) (Read-only)' },
      ),
    ),
    willAutoRenew: t.Optional(
      t.Boolean({
        description:
          'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
      }),
    ),
  },
  {
    description:
      "Google Chrome devices run on the [Chrome OS](https://support.google.com/chromeos). For more information about common API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices).",
  },
)

export const ChromeOsDeviceActionSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'Action to be taken on the Chrome OS device.' })),
    deprovisionReason: t.Optional(
      t.String({
        description:
          'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
      }),
    ),
  },
  { description: 'Data about an update to the status of a Chrome OS device.' },
)

export const ChromeOsDevicesSchema = t.Object({
  chromeosdevices: t.Optional(
    t.Array(ChromeOsDeviceSchema, { description: 'A list of Chrome OS Device objects.' }),
  ),
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is.',
      default: 'admin#directory#chromeosdevices',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        "Token used to access the next page of this result. To access the next page, use this token's value in the `pageToken` query string of this request.",
    }),
  ),
})

export const ChromeOsMoveDevicesToOuSchema = t.Object({
  deviceIds: t.Optional(
    t.Array(t.String(), { description: 'Chrome OS devices to be moved to OU' }),
  ),
})

export const CustomerPostalAddressSchema = t.Object({
  addressLine1: t.Optional(
    t.String({
      description:
        "A customer's physical address. The address can be composed of one to three lines.",
    }),
  ),
  addressLine2: t.Optional(t.String({ description: 'Address line 2 of the address.' })),
  addressLine3: t.Optional(t.String({ description: 'Address line 3 of the address.' })),
  contactName: t.Optional(t.String({ description: "The customer contact's name." })),
  countryCode: t.Optional(
    t.String({
      description:
        'This is a required property. For `countryCode` information see the [ISO 3166 country code elements](https://www.iso.org/iso/country_codes.htm).',
    }),
  ),
  locality: t.Optional(
    t.String({
      description:
        'Name of the locality. An example of a locality value is the city of `San Francisco`.',
    }),
  ),
  organizationName: t.Optional(t.String({ description: 'The company or company division name.' })),
  postalCode: t.Optional(
    t.String({
      description:
        'The postal code. A postalCode example is a postal zip code such as `10009`. This is in accordance with - http: //portablecontacts.net/draft-spec.html#address_element.',
    }),
  ),
  region: t.Optional(
    t.String({
      description:
        'Name of the region. An example of a region value is `NY` for the state of New York.',
    }),
  ),
})

export const CustomerSchema = t.Object({
  alternateEmail: t.Optional(
    t.String({
      description:
        "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
    }),
  ),
  customerCreationTime: t.Optional(
    t.Date({ description: "The customer's creation time (Readonly)" }),
  ),
  customerDomain: t.Optional(
    t.String({
      description:
        "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
    }),
  ),
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  id: t.Optional(
    t.String({
      description: "The unique ID for the customer's Google Workspace account. (Readonly)",
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
      default: 'admin#directory#customer',
    }),
  ),
  language: t.Optional(
    t.String({
      description:
        "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
    }),
  ),
  phoneNumber: t.Optional(
    t.String({
      description:
        "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
    }),
  ),
  postalAddress: t.Optional(CustomerPostalAddressSchema),
})

export const DirectoryChromeosdevicesCommandResultSchema = t.Object(
  {
    commandResultPayload: t.Optional(
      t.String({
        description:
          'The payload for the command result. The following commands respond with a payload: * `DEVICE_START_CRD_SESSION`: Payload is a stringified JSON object in the form: { "url": url }. The URL provides a link to the Chrome Remote Desktop session.',
      }),
    ),
    errorMessage: t.Optional(
      t.String({
        description:
          'The error message with a short explanation as to why the command failed. Only present if the command failed.',
      }),
    ),
    executeTime: t.Optional(
      t.String({ description: 'The time at which the command was executed or failed to execute.' }),
    ),
    result: t.Optional(
      t.UnionEnum(['COMMAND_RESULT_TYPE_UNSPECIFIED', 'IGNORED', 'FAILURE', 'SUCCESS'], {
        description: 'The result of the command.',
        default: undefined,
      }),
    ),
  },
  { description: 'The result of executing a command.' },
)

export const DirectoryChromeosdevicesCommandSchema = t.Object(
  {
    commandExpireTime: t.Optional(
      t.String({
        description:
          "The time at which the command will expire. If the device doesn't execute the command within this time the command will become expired.",
      }),
    ),
    commandId: t.Optional(t.String({ description: 'Unique ID of a device command.' })),
    commandResult: t.Optional(DirectoryChromeosdevicesCommandResultSchema),
    issueTime: t.Optional(
      t.String({ description: 'The timestamp when the command was issued by the admin.' }),
    ),
    payload: t.Optional(
      t.String({ description: 'The payload that the command specified, if any.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'EXPIRED',
          'CANCELLED',
          'SENT_TO_CLIENT',
          'ACKED_BY_CLIENT',
          'EXECUTED_BY_CLIENT',
        ],
        { description: 'Indicates the command state.', default: undefined },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'COMMAND_TYPE_UNSPECIFIED',
          'REBOOT',
          'TAKE_A_SCREENSHOT',
          'SET_VOLUME',
          'WIPE_USERS',
          'REMOTE_POWERWASH',
          'DEVICE_START_CRD_SESSION',
          'CAPTURE_LOGS',
          'FETCH_SUPPORT_PACKET',
        ],
        { description: 'The type of the command.', default: undefined },
      ),
    ),
  },
  { description: 'Information regarding a command that was issued to a device.' },
)

export const DirectoryChromeosdevicesIssueCommandRequestSchema = t.Object(
  {
    commandType: t.Optional(
      t.UnionEnum(
        [
          'COMMAND_TYPE_UNSPECIFIED',
          'REBOOT',
          'TAKE_A_SCREENSHOT',
          'SET_VOLUME',
          'WIPE_USERS',
          'REMOTE_POWERWASH',
          'DEVICE_START_CRD_SESSION',
          'CAPTURE_LOGS',
          'FETCH_SUPPORT_PACKET',
        ],
        { description: 'The type of command.', default: undefined },
      ),
    ),
    payload: t.Optional(
      t.String({
        description:
          'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
      }),
    ),
  },
  { description: 'A request for issuing a command.' },
)

export const DirectoryChromeosdevicesIssueCommandResponseSchema = t.Object(
  {
    commandId: t.Optional(
      t.String({
        description: 'The unique ID of the issued command, used to retrieve the command status.',
      }),
    ),
  },
  { description: 'A response for issuing a command.' },
)

export const DomainAliasSchema = t.Object({
  creationTime: t.Optional(
    t.String({ description: 'The creation time of the domain alias. (Read-only).' }),
  ),
  domainAliasName: t.Optional(t.String({ description: 'The domain alias name.' })),
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({ description: 'Kind of resource this is.', default: 'admin#directory#domainAlias' }),
  ),
  parentDomainName: t.Optional(
    t.String({
      description:
        'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
    }),
  ),
  verified: t.Optional(
    t.Boolean({ description: 'Indicates the verification state of a domain alias. (Read-only)' }),
  ),
})

export const DomainAliasesSchema = t.Object({
  domainAliases: t.Optional(
    t.Array(DomainAliasSchema, { description: 'A list of domain alias objects.' }),
  ),
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is.',
      default: 'admin#directory#domainAliases',
    }),
  ),
})

export const DomainsSchema = t.Object({
  creationTime: t.Optional(
    t.String({
      description:
        'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
    }),
  ),
  domainAliases: t.Optional(
    t.Array(DomainAliasSchema, { description: 'A list of domain alias objects. (Read-only)' }),
  ),
  domainName: t.Optional(t.String({ description: 'The domain name of the customer.' })),
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  isPrimary: t.Optional(
    t.Boolean({ description: 'Indicates if the domain is a primary domain (Read-only).' }),
  ),
  kind: t.Optional(
    t.String({ description: 'Kind of resource this is.', default: 'admin#directory#domain' }),
  ),
  verified: t.Optional(
    t.Boolean({ description: 'Indicates the verification state of a domain. (Read-only).' }),
  ),
})

export const Domains2Schema = t.Object({
  domains: t.Optional(t.Array(DomainsSchema, { description: 'A list of domain objects.' })),
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({ description: 'Kind of resource this is.', default: 'admin#directory#domains' }),
  ),
})

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FeatureSchema = t.Object(
  {
    etags: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#features#Feature',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the feature.' })),
  },
  { description: 'JSON template for Feature object in Directory API.' },
)

export const FeatureInstanceSchema = t.Object(
  { feature: t.Optional(FeatureSchema) },
  { description: 'JSON template for a feature instance.' },
)

export const FeatureRenameSchema = t.Object({
  newName: t.Optional(t.String({ description: 'New name of the feature.' })),
})

export const FeaturesSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    features: t.Optional(
      t.Array(FeatureSchema, { description: 'The Features in this page of results.' }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#features#featuresList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { description: 'Public API: Resources.features' },
)

export const GroupSchema = t.Object(
  {
    adminCreated: t.Optional(
      t.Boolean({
        description:
          'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
      }),
    ),
    aliases: t.Optional(
      t.Array(t.String(), {
        description:
          "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
      }),
    ),
    directMembersCount: t.Optional(
      t.String({
        description:
          'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
      }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    id: t.Optional(
      t.String({
        description:
          "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
        default: 'admin#directory#group',
      }),
    ),
    name: t.Optional(t.String({ description: "The group's display name." })),
    nonEditableAliases: t.Optional(
      t.Array(t.String(), {
        description:
          "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
      }),
    ),
  },
  {
    description:
      "Google Groups provide your users the ability to send messages to groups of people using the group's email address. For more information about common tasks, see the [Developer's Guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-groups). For information about other types of groups, see the [Cloud Identity Groups API documentation](https://cloud.google.com/identity/docs/groups). Note: The user calling the API (or being impersonated by a service account) must have an assigned [role](https://developers.google.com/admin-sdk/directory/v1/guides/manage-roles) that includes Admin API Groups permissions, such as Super Admin or Groups Admin.",
  },
)

export const GroupAliasSchema = t.Object(
  {
    alias: t.Optional(t.String({ description: 'The alias email address.' })),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique ID of the group.' })),
    kind: t.Optional(
      t.String({
        description:
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
      }),
    ),
    primaryEmail: t.Optional(t.String({ description: 'The primary email address of the group.' })),
  },
  { description: 'The Directory API manages aliases, which are alternative email addresses.' },
)

export const GroupsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  groups: t.Optional(t.Array(GroupSchema, { description: 'A list of group objects.' })),
  kind: t.Optional(
    t.String({ description: 'Kind of resource this is.', default: 'admin#directory#groups' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Token used to access next page of this result.' }),
  ),
})

export const ListPrintServersResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token that can be sent as `page_token` in a request to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  printServers: t.Optional(t.Array(PrintServerSchema, { description: 'List of print servers.' })),
})

export const PrinterModelSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name. eq. "Brother MFC-8840D"' })),
    makeAndModel: t.Optional(
      t.String({
        description:
          'Make and model as represented in "make_and_model" field in Printer object. eq. "brother mfc-8840d"',
      }),
    ),
    manufacturer: t.Optional(t.String({ description: 'Manufacturer. eq. "Brother"' })),
  },
  { description: 'Printer manufacturer and model' },
)

export const ListPrinterModelsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    printerModels: t.Optional(
      t.Array(PrinterModelSchema, {
        description:
          'Printer models that are currently allowed to be configured for ChromeOs. Some printers may be added or removed over time.',
      }),
    ),
  },
  { description: 'Response for listing allowed printer models.' },
)

export const ListPrintersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    printers: t.Optional(
      t.Array(PrinterSchema, {
        description:
          'List of printers. If `org_unit_id` was given in the request, then only printers visible for this OU will be returned. If `org_unit_id` was not given in the request, then all printers will be returned.',
      }),
    ),
  },
  { description: 'Response for listing printers.' },
)

export const MemberSchema = t.Object(
  {
    delivery_settings: t.Optional(
      t.String({
        description:
          'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
      }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    id: t.Optional(
      t.String({
        description:
          "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
        default: 'admin#directory#member',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
      }),
    ),
    status: t.Optional(t.String({ description: 'Status of member (Immutable)' })),
    type: t.Optional(t.String({ description: 'The type of group member.' })),
  },
  {
    description:
      "A Google Groups member can be a user or another group. This member can be inside or outside of your account's domains. For more information about common group member tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-group-members).",
  },
)

export const MembersSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({ description: 'Kind of resource this is.', default: 'admin#directory#members' }),
  ),
  members: t.Optional(t.Array(MemberSchema, { description: 'A list of member objects.' })),
  nextPageToken: t.Optional(
    t.String({ description: 'Token used to access next page of this result.' }),
  ),
})

export const MembersHasMemberSchema = t.Object(
  {
    isMember: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the given user is a member of the group. Membership can be direct or nested.',
        readOnly: true,
      }),
    ),
  },
  { description: 'JSON template for Has Member response in Directory API.' },
)

export const MobileDeviceSchema = t.Object(
  {
    adbStatus: t.Optional(
      t.Boolean({ description: 'Adb (USB debugging) enabled or disabled on device (Read-only)' }),
    ),
    applications: t.Optional(
      t.Array(
        t.Object({
          displayName: t.Optional(
            t.String({ description: "The application's display name. An example is `Browser`." }),
          ),
          packageName: t.Optional(
            t.String({
              description: "The application's package name. An example is `com.android.browser`.",
            }),
          ),
          permission: t.Optional(
            t.Array(t.String(), {
              description:
                "The list of permissions of this application. These can be either a standard Android permission or one defined by the application, and are found in an application's [Android manifest](https://developer.android.com/guide/topics/manifest/uses-permission-element.html). Examples of a Calendar application's permissions are `READ_CALENDAR`, or `MANAGE_ACCOUNTS`.",
            }),
          ),
          versionCode: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: "The application's version code. An example is `13`.",
            }),
          ),
          versionName: t.Optional(
            t.String({
              description: "The application's version name. An example is `3.2-140714`.",
            }),
          ),
        }),
        {
          description:
            'The list of applications installed on an Android mobile device. It is not applicable to Google Sync and iOS devices. The list includes any Android applications that access Google Workspace data. When updating an applications list, it is important to note that updates replace the existing list. If the Android device has two existing applications and the API updates the list with five applications, the is now the updated list of five applications.',
        },
      ),
    ),
    basebandVersion: t.Optional(t.String({ description: "The device's baseband version." })),
    bootloaderVersion: t.Optional(
      t.String({ description: 'Mobile Device Bootloader version (Read-only)' }),
    ),
    brand: t.Optional(t.String({ description: 'Mobile Device Brand (Read-only)' })),
    buildNumber: t.Optional(
      t.String({ description: "The device's operating system build number." }),
    ),
    defaultLanguage: t.Optional(
      t.String({ description: 'The default locale used on the device.' }),
    ),
    developerOptionsStatus: t.Optional(
      t.Boolean({ description: 'Developer options enabled or disabled on device (Read-only)' }),
    ),
    deviceCompromisedStatus: t.Optional(
      t.String({ description: 'The compromised device status.' }),
    ),
    deviceId: t.Optional(
      t.String({
        description:
          'The serial number for a Google Sync mobile device. For Android and iOS devices, this is a software generated unique identifier.',
      }),
    ),
    devicePasswordStatus: t.Optional(t.String({ description: 'DevicePasswordStatus (Read-only)' })),
    email: t.Optional(
      t.Array(t.String(), {
        description:
          "The list of the owner's email addresses. If your application needs the current list of user emails, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For additional information, see the [retrieve a user](/admin-sdk/directory/v1/guides/manage-users#get_user) method.",
      }),
    ),
    encryptionStatus: t.Optional(
      t.String({ description: 'Mobile Device Encryption Status (Read-only)' }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    firstSync: t.Optional(
      t.Date({
        description:
          'Date and time the device was first synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      }),
    ),
    hardware: t.Optional(t.String({ description: 'Mobile Device Hardware (Read-only)' })),
    hardwareId: t.Optional(
      t.String({
        description:
          'The IMEI/MEID unique identifier for Android hardware. It is not applicable to Google Sync devices. When adding an Android mobile device, this is an optional property. When updating one of these devices, this is a read-only property.',
      }),
    ),
    imei: t.Optional(t.String({ description: "The device's IMEI number." })),
    kernelVersion: t.Optional(t.String({ description: "The device's kernel version." })),
    kind: t.Optional(
      t.String({
        description:
          'The type of the API resource. For Mobiledevices resources, the value is `admin#directory#mobiledevice`.',
        default: 'admin#directory#mobiledevice',
      }),
    ),
    lastSync: t.Optional(
      t.Date({
        description:
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      }),
    ),
    managedAccountIsOnOwnerProfile: t.Optional(
      t.Boolean({
        description: 'Boolean indicating if this account is on owner/primary profile or not.',
      }),
    ),
    manufacturer: t.Optional(t.String({ description: 'Mobile Device manufacturer (Read-only)' })),
    meid: t.Optional(t.String({ description: "The device's MEID number." })),
    model: t.Optional(
      t.String({
        description:
          "The mobile device's model name, for example Nexus S. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile=devices#update_mobile_device).",
      }),
    ),
    name: t.Optional(
      t.Array(t.String(), {
        description:
          "The list of the owner's user names. If your application needs the current list of device owner names, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For more information about retrieving mobile device user information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-users#get_user).",
      }),
    ),
    networkOperator: t.Optional(
      t.String({
        description: 'Mobile Device mobile or network operator (if available) (Read-only)',
      }),
    ),
    os: t.Optional(
      t.String({
        description:
          "The mobile device's operating system, for example IOS 4.3 or Android 2.3.5. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
      }),
    ),
    otherAccountsInfo: t.Optional(
      t.Array(t.String(), { description: 'The list of accounts added on device (Read-only)' }),
    ),
    privilege: t.Optional(t.String({ description: 'DMAgentPermission (Read-only)' })),
    releaseVersion: t.Optional(
      t.String({ description: 'Mobile Device release version version (Read-only)' }),
    ),
    resourceId: t.Optional(
      t.String({
        description: 'The unique ID the API service uses to identify the mobile device.',
      }),
    ),
    securityPatchLevel: t.Optional(
      t.String({ description: 'Mobile Device Security patch level (Read-only)' }),
    ),
    serialNumber: t.Optional(t.String({ description: "The device's serial number." })),
    status: t.Optional(t.String({ description: "The device's status." })),
    supportsWorkProfile: t.Optional(
      t.Boolean({ description: 'Work profile supported on device (Read-only)' }),
    ),
    type: t.Optional(t.String({ description: 'The type of mobile device.' })),
    unknownSourcesStatus: t.Optional(
      t.Boolean({ description: 'Unknown sources enabled or disabled on device (Read-only)' }),
    ),
    userAgent: t.Optional(
      t.String({
        description:
          "Gives information about the device such as `os` version. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
      }),
    ),
    wifiMacAddress: t.Optional(
      t.String({ description: "The device's MAC address on Wi-Fi networks." }),
    ),
  },
  {
    description:
      "Google Workspace Mobile Management includes Android, [Google Sync](https://support.google.com/a/answer/135937), and iOS devices. For more information about common group mobile device API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices.html).",
  },
)

export const MobileDeviceActionSchema = t.Object({
  action: t.Optional(t.String({ description: 'The action to be performed on the device.' })),
})

export const MobileDevicesSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is.',
      default: 'admin#directory#mobiledevices',
    }),
  ),
  mobiledevices: t.Optional(
    t.Array(MobileDeviceSchema, { description: 'A list of Mobile Device objects.' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Token used to access next page of this result.' }),
  ),
})

export const OrgUnitSchema = t.Object(
  {
    blockInheritance: t.Optional(
      t.Boolean({
        description:
          'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
        deprecated: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the organizational unit.' })),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({
        description:
          'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
        default: 'admin#directory#orgUnit',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
      }),
    ),
    orgUnitId: t.Optional(t.String({ description: 'The unique ID of the organizational unit.' })),
    orgUnitPath: t.Optional(
      t.String({
        description:
          "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
      }),
    ),
    parentOrgUnitId: t.Optional(
      t.String({
        description:
          'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
      }),
    ),
    parentOrgUnitPath: t.Optional(
      t.String({
        description:
          "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
      }),
    ),
  },
  {
    description:
      "Managing your account's organizational units allows you to configure your users' access to services and custom settings. For more information about common organizational unit tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-org-units.html). The customer's organizational unit hierarchy is limited to 35 levels of depth.",
  },
)

export const OrgUnitsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({
      description:
        'The type of the API resource. For Org Unit resources, the type is `admin#directory#orgUnits`.',
      default: 'admin#directory#orgUnits',
    }),
  ),
  organizationUnits: t.Optional(
    t.Array(OrgUnitSchema, { description: 'A list of organizational unit objects.' }),
  ),
})

export const PrivilegeSchema = t.Recursive((Self) =>
  t.Object({
    childPrivileges: t.Optional(
      t.Array(Self, {
        description:
          'A list of child privileges. Privileges for a service form a tree. Each privilege can have a list of child privileges; this list is empty for a leaf privilege.',
      }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    isOuScopable: t.Optional(
      t.Boolean({ description: 'If the privilege can be restricted to an organization unit.' }),
    ),
    kind: t.Optional(
      t.String({
        description: 'The type of the API resource. This is always `admin#directory#privilege`.',
        default: 'admin#directory#privilege',
      }),
    ),
    privilegeName: t.Optional(t.String({ description: 'The name of the privilege.' })),
    serviceId: t.Optional(
      t.String({
        description:
          'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
      }),
    ),
    serviceName: t.Optional(
      t.String({ description: 'The name of the service this privilege is for.' }),
    ),
  }),
)

export const PrivilegesSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  items: t.Optional(t.Array(PrivilegeSchema, { description: 'A list of Privilege resources.' })),
  kind: t.Optional(
    t.String({
      description: 'The type of the API resource. This is always `admin#directory#privileges`.',
      default: 'admin#directory#privileges',
    }),
  ),
})

export const RoleSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  isSuperAdminRole: t.Optional(
    t.Boolean({ description: 'Returns `true` if the role is a super admin role.' }),
  ),
  isSystemRole: t.Optional(
    t.Boolean({ description: 'Returns `true` if this is a pre-defined system role.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'The type of the API resource. This is always `admin#directory#role`.',
      default: 'admin#directory#role',
    }),
  ),
  roleDescription: t.Optional(t.String({ description: 'A short description of the role.' })),
  roleId: t.Optional(t.String({ description: 'ID of the role.' })),
  roleName: t.Optional(t.String({ description: 'Name of the role.' })),
  rolePrivileges: t.Optional(
    t.Array(
      t.Object({
        privilegeName: t.Optional(t.String({ description: 'The name of the privilege.' })),
        serviceId: t.Optional(
          t.String({
            description:
              'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
          }),
        ),
      }),
      { description: 'The set of privileges that are granted to this role.' },
    ),
  ),
})

export const RoleAssignmentSchema = t.Object(
  {
    assignedTo: t.Optional(
      t.String({
        description:
          'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
      }),
    ),
    assigneeType: t.ReadonlyOptional(
      t.UnionEnum(['user', 'group'], {
        description: 'Output only. The type of the assignee (`USER` or `GROUP`).',
        readOnly: true,
        default: undefined,
      }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({
        description:
          'The type of the API resource. This is always `admin#directory#roleAssignment`.',
        default: 'admin#directory#roleAssignment',
      }),
    ),
    orgUnitId: t.Optional(
      t.String({
        description:
          'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
      }),
    ),
    roleAssignmentId: t.Optional(t.String({ description: 'ID of this roleAssignment.' })),
    roleId: t.Optional(t.String({ description: 'The ID of the role that is assigned.' })),
    scopeType: t.Optional(t.String({ description: 'The scope in which this role is assigned.' })),
  },
  { description: 'Defines an assignment of a role.' },
)

export const RoleAssignmentsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  items: t.Optional(
    t.Array(RoleAssignmentSchema, { description: 'A list of RoleAssignment resources.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'The type of the API resource. This is always `admin#directory#roleAssignments`.',
      default: 'admin#directory#roleAssignments',
    }),
  ),
  nextPageToken: t.Optional(t.String()),
})

export const RolesSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  items: t.Optional(t.Array(RoleSchema, { description: 'A list of Role resources.' })),
  kind: t.Optional(
    t.String({
      description: 'The type of the API resource. This is always `admin#directory#roles`.',
      default: 'admin#directory#roles',
    }),
  ),
  nextPageToken: t.Optional(t.String()),
})

export const SchemaFieldSpecSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display Name of the field.' })),
    etag: t.Optional(t.String({ description: 'The ETag of the field.' })),
    fieldId: t.Optional(
      t.String({ description: 'The unique identifier of the field (Read-only)' }),
    ),
    fieldName: t.Optional(t.String({ description: 'The name of the field.' })),
    fieldType: t.Optional(t.String({ description: 'The type of the field.' })),
    indexed: t.Optional(
      t.Boolean({
        description: 'Boolean specifying whether the field is indexed or not. Default: `true`.',
        default: true,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is. For schema fields this is always `admin#directory#schema#fieldspec`.',
        default: 'admin#directory#schema#fieldspec',
      }),
    ),
    multiValued: t.Optional(
      t.Boolean({
        description:
          'A boolean specifying whether this is a multi-valued field or not. Default: `false`.',
      }),
    ),
    numericIndexingSpec: t.Optional(
      t.Object(
        {
          maxValue: t.Optional(
            t.Number({
              format: 'double',
              description:
                'Maximum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
            }),
          ),
          minValue: t.Optional(
            t.Number({
              format: 'double',
              description:
                'Minimum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
            }),
          ),
        },
        {
          description:
            'Indexing spec for a numeric field. By default, only exact match queries will be supported for numeric fields. Setting the `numericIndexingSpec` allows range queries to be supported.',
        },
      ),
    ),
    readAccessType: t.Optional(
      t.String({
        description:
          'Specifies who can view values of this field. See [Retrieve users as a non-administrator](/admin-sdk/directory/v1/guides/manage-users#retrieve_users_non_admin) for more information. Note: It may take up to 24 hours for changes to this field to be reflected.',
        default: 'ALL_DOMAIN_USERS',
      }),
    ),
  },
  {
    description:
      'You can use schemas to add custom fields to user profiles. You can use these fields to store information such as the projects your users work on, their physical locations, their hire dates, or whatever else fits your business needs. For more information, see [Custom User Fields](/admin-sdk/directory/v1/guides/manage-schemas).',
  },
)

export const SchemaSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name for the schema.' })),
    etag: t.Optional(t.String({ description: 'The ETag of the resource.' })),
    fields: t.Optional(
      t.Array(SchemaFieldSpecSchema, { description: 'A list of fields in the schema.' }),
    ),
    kind: t.Optional(
      t.String({ description: 'Kind of resource this is.', default: 'admin#directory#schema' }),
    ),
    schemaId: t.Optional(
      t.String({ description: 'The unique identifier of the schema (Read-only)' }),
    ),
    schemaName: t.Optional(
      t.String({
        description:
          "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
      }),
    ),
  },
  {
    description:
      'The type of API resource. For Schema resources, this is always `admin#directory#schema`.',
  },
)

export const SchemasSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({ description: 'Kind of resource this is.', default: 'admin#directory#schemas' }),
    ),
    schemas: t.Optional(t.Array(SchemaSchema, { description: 'A list of UserSchema objects.' })),
  },
  { description: 'JSON response template for List Schema operation in Directory API.' },
)

export const TokenSchema = t.Object(
  {
    anonymous: t.Optional(
      t.Boolean({
        description:
          'Whether the application is registered with Google. The value is `true` if the application has an anonymous Client ID.',
      }),
    ),
    clientId: t.Optional(
      t.String({ description: 'The Client ID of the application the token is issued to.' }),
    ),
    displayText: t.Optional(
      t.String({ description: 'The displayable name of the application the token is issued to.' }),
    ),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({
        description: 'The type of the API resource. This is always `admin#directory#token`.',
        default: 'admin#directory#token',
      }),
    ),
    nativeApp: t.Optional(
      t.Boolean({
        description:
          'Whether the token is issued to an installed application. The value is `true` if the application is installed to a desktop or mobile device.',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description: 'A list of authorization scopes the application is granted.',
      }),
    ),
    userKey: t.Optional(
      t.String({ description: 'The unique ID of the user that issued the token.' }),
    ),
  },
  { description: 'JSON template for token resource in Directory API.' },
)

export const TokensSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    items: t.Optional(t.Array(TokenSchema, { description: 'A list of Token resources.' })),
    kind: t.Optional(
      t.String({
        description: 'The type of the API resource. This is always `admin#directory#tokenList`.',
        default: 'admin#directory#tokenList',
      }),
    ),
  },
  { description: 'JSON response template for List tokens operation in Directory API.' },
)

export const UserCustomPropertiesSchema = t.Record(t.String(), t.Unknown(), {
  description:
    'JSON template for a set of custom properties (i.e. all fields in a particular schema)',
})

export const UserNameSchema = t.Object({
  displayName: t.Optional(
    t.String({ description: "The user's display name. Limit: 256 characters." }),
  ),
  familyName: t.Optional(
    t.String({ description: "The user's last name. Required when creating a user account." }),
  ),
  fullName: t.Optional(
    t.String({
      description: "The user's full name formed by concatenating the first and last name values.",
    }),
  ),
  givenName: t.Optional(
    t.String({ description: "The user's first name. Required when creating a user account." }),
  ),
})

export const UserSchema = t.Object(
  {
    addresses: t.Optional(t.Unknown()),
    agreedToTerms: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
        readOnly: true,
      }),
    ),
    aliases: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: "Output only. The list of the user's alias email addresses.",
        readOnly: true,
      }),
    ),
    archived: t.Optional(t.Boolean({ description: 'Indicates if user is archived.' })),
    changePasswordAtNextLogin: t.Optional(
      t.Boolean({
        description:
          "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
      }),
    ),
    creationTime: t.ReadonlyOptional(
      t.Date({ description: "User's G Suite account creation time. (Read-only)", readOnly: true }),
    ),
    customSchemas: t.Optional(
      t.Record(t.String(), UserCustomPropertiesSchema, {
        description:
          "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
      }),
    ),
    customerId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
        readOnly: true,
      }),
    ),
    deletionTime: t.ReadonlyOptional(t.Date({ readOnly: true })),
    emails: t.Optional(t.Unknown()),
    etag: t.ReadonlyOptional(
      t.String({ description: 'Output only. ETag of the resource.', readOnly: true }),
    ),
    externalIds: t.Optional(t.Unknown()),
    gender: t.Optional(t.Unknown()),
    hashFunction: t.Optional(
      t.String({
        description:
          'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
      }),
    ),
    ims: t.Optional(t.Unknown()),
    includeInGlobalAddressList: t.Optional(
      t.Boolean({
        description:
          "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
      }),
    ),
    ipWhitelisted: t.Optional(
      t.Boolean({
        description:
          "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
      }),
    ),
    isAdmin: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
        readOnly: true,
      }),
    ),
    isDelegatedAdmin: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
        readOnly: true,
      }),
    ),
    isEnforcedIn2Sv: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Is 2-step verification enforced (Read-only)',
        readOnly: true,
      }),
    ),
    isEnrolledIn2Sv: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Is enrolled in 2-step verification (Read-only)',
        readOnly: true,
      }),
    ),
    isMailboxSetup: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
        readOnly: true,
      }),
    ),
    keywords: t.Optional(t.Unknown()),
    kind: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
        default: 'admin#directory#user',
        readOnly: true,
      }),
    ),
    languages: t.Optional(t.Unknown()),
    lastLoginTime: t.ReadonlyOptional(
      t.Date({ description: "User's last login time. (Read-only)", readOnly: true }),
    ),
    locations: t.Optional(t.Unknown()),
    name: t.Optional(UserNameSchema),
    nonEditableAliases: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
        readOnly: true,
      }),
    ),
    notes: t.Optional(t.Unknown()),
    orgUnitPath: t.Optional(
      t.String({
        description:
          'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
      }),
    ),
    organizations: t.Optional(t.Unknown()),
    password: t.Optional(t.String({ description: "User's password" })),
    phones: t.Optional(t.Unknown()),
    posixAccounts: t.Optional(t.Unknown()),
    primaryEmail: t.Optional(
      t.String({
        description:
          "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
      }),
    ),
    recoveryEmail: t.Optional(t.String({ description: 'Recovery email of the user.' })),
    recoveryPhone: t.Optional(
      t.String({
        description:
          'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
      }),
    ),
    relations: t.Optional(t.Unknown()),
    sshPublicKeys: t.Optional(t.Unknown()),
    suspended: t.Optional(t.Boolean({ description: 'Indicates if user is suspended.' })),
    suspensionReason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
        readOnly: true,
      }),
    ),
    thumbnailPhotoEtag: t.ReadonlyOptional(
      t.String({
        description: "Output only. ETag of the user's photo (Read-only)",
        readOnly: true,
      }),
    ),
    thumbnailPhotoUrl: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
        readOnly: true,
      }),
    ),
    websites: t.Optional(t.Unknown()),
  },
  {
    description:
      "The Directory API allows you to create and manage your account's users, user aliases, and user Google profile photos. For more information about common tasks, see the [User Accounts Developer's Guide](/admin-sdk/directory/v1/guides/manage-users.html) and the [User Aliases Developer's Guide](/admin-sdk/directory/v1/guides/manage-user-aliases.html).",
  },
)

export const UserAboutSchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description:
          'About entry can have a type which indicates the content type. It can either be plain or html. By default, notes contents are assumed to contain plain text.',
      }),
    ),
    value: t.Optional(t.String({ description: 'Actual value of notes.' })),
  },
  { description: 'JSON template for About (notes) of a user in Directory API.' },
)

export const UserAddressSchema = t.Object(
  {
    country: t.Optional(t.String({ description: 'Country.' })),
    countryCode: t.Optional(t.String({ description: 'Country code.' })),
    customType: t.Optional(t.String({ description: 'Custom type.' })),
    extendedAddress: t.Optional(t.String({ description: 'Extended Address.' })),
    formatted: t.Optional(t.String({ description: 'Formatted address.' })),
    locality: t.Optional(t.String({ description: 'Locality.' })),
    poBox: t.Optional(t.String({ description: 'Other parts of address.' })),
    postalCode: t.Optional(t.String({ description: 'Postal code.' })),
    primary: t.Optional(
      t.Boolean({
        description:
          "If this is user's primary address. Only one entry could be marked as primary.",
      }),
    ),
    region: t.Optional(t.String({ description: 'Region.' })),
    sourceIsStructured: t.Optional(
      t.Boolean({
        description:
          'User supplied address was structured. Structured addresses are NOT supported at this time. You might be able to write structured addresses but any values will eventually be clobbered.',
      }),
    ),
    streetAddress: t.Optional(t.String({ description: 'Street.' })),
    type: t.Optional(
      t.String({
        description:
          'Each entry can have a type which indicates standard values of that entry. For example address could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such type should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
  },
  { description: 'JSON template for address.' },
)

export const UserAliasSchema = t.Object(
  {
    alias: t.Optional(t.String({ description: 'The alias email address.' })),
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique ID for the user.' })),
    kind: t.Optional(
      t.String({
        description:
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
      }),
    ),
    primaryEmail: t.Optional(t.String({ description: "The user's primary email address." })),
  },
  { description: 'The Directory API manages aliases, which are alternative email addresses.' },
)

export const UserEmailSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'Email id of the user.' })),
    customType: t.Optional(t.String({ description: 'Custom Type.' })),
    primary: t.Optional(
      t.Boolean({
        description: "If this is user's primary email. Only one entry could be marked as primary.",
      }),
    ),
    public_key_encryption_certificates: t.Optional(
      t.Object(
        {
          certificate: t.Optional(
            t.String({
              description:
                'X.509 encryption certificate in `PEM` format. Must only be an end-entity (leaf) certificate.',
            }),
          ),
          is_default: t.Optional(
            t.Boolean({
              description: 'Whether this is the default certificate for the given email address.',
            }),
          ),
          state: t.Optional(
            t.String({
              description:
                "Denotes the certificate's state in its lifecycle. Possible values are `not_yet_validated`, `valid`, `invalid`, `expired`, and `revoked`.",
            }),
          ),
        },
        {
          description:
            'Public Key Encryption Certificates. Current limit: 1 per email address, and 5 per user.',
        },
      ),
    ),
    type: t.Optional(
      t.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example email could be of home, work etc. In addition to the standard type, an entry can have a custom type and can take any value Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
  },
  { description: 'JSON template for an email.' },
)

export const UserExternalIdSchema = t.Object(
  {
    customType: t.Optional(t.String({ description: 'Custom type.' })),
    type: t.Optional(t.String({ description: 'The type of the Id.' })),
    value: t.Optional(t.String({ description: 'The value of the id.' })),
  },
  { description: 'JSON template for an externalId entry.' },
)

export const UserGenderSchema = t.Object({
  addressMeAs: t.Optional(
    t.String({
      description:
        'AddressMeAs. A human-readable string containing the proper way to refer to the profile owner by humans for example he/him/his or they/them/their.',
    }),
  ),
  customGender: t.Optional(t.String({ description: 'Custom gender.' })),
  type: t.Optional(t.String({ description: 'Gender.' })),
})

export const UserImSchema = t.Object(
  {
    customProtocol: t.Optional(t.String({ description: 'Custom protocol.' })),
    customType: t.Optional(t.String({ description: 'Custom type.' })),
    im: t.Optional(t.String({ description: 'Instant messenger id.' })),
    primary: t.Optional(
      t.Boolean({
        description: "If this is user's primary im. Only one entry could be marked as primary.",
      }),
    ),
    protocol: t.Optional(
      t.String({
        description:
          'Protocol used in the instant messenger. It should be one of the values from ImProtocolTypes map. Similar to type it can take a CUSTOM value and specify the custom name in customProtocol field.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example instant messengers could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
  },
  { description: 'JSON template for instant messenger of an user.' },
)

export const UserKeywordSchema = t.Object(
  {
    customType: t.Optional(t.String({ description: 'Custom Type.' })),
    type: t.Optional(
      t.String({
        description:
          'Each entry can have a type which indicates standard type of that entry. For example keyword could be of type occupation or outlook. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
    value: t.Optional(t.String({ description: 'Keyword.' })),
  },
  { description: 'JSON template for a keyword entry.' },
)

export const UserLanguageSchema = t.Object(
  {
    customLanguage: t.Optional(
      t.String({
        description:
          "Other language. User can provide their own language name if there is no corresponding ISO 639 language code. If this is set, `languageCode` can't be set.",
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          "ISO 639 string representation of a language. See [Language Codes](/admin-sdk/directory/v1/languages) for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. Illegal values cause `SchemaException`. If this is set, `customLanguage` can't be set.",
      }),
    ),
    preference: t.Optional(
      t.String({
        description:
          "Optional. If present, controls whether the specified `languageCode` is the user's preferred language. If `customLanguage` is set, this can't be set. Allowed values are `preferred` and `not_preferred`.",
      }),
    ),
  },
  { description: 'JSON template for a language entry.' },
)

export const UserLocationSchema = t.Object(
  {
    area: t.Optional(
      t.String({
        description:
          "Textual location. This is most useful for display purposes to concisely describe the location. For example 'Mountain View, CA', 'Near Seattle', 'US-NYC-9TH 9A209A.''",
      }),
    ),
    buildingId: t.Optional(t.String({ description: 'Building Identifier.' })),
    customType: t.Optional(t.String({ description: 'Custom Type.' })),
    deskCode: t.Optional(
      t.String({ description: 'Most specific textual code of individual desk location.' }),
    ),
    floorName: t.Optional(t.String({ description: 'Floor name/number.' })),
    floorSection: t.Optional(
      t.String({
        description:
          "Floor section. More specific location within the floor. For example if a floor is divided into sections 'A', 'B' and 'C' this field would identify one of those values.",
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          "Each entry can have a type which indicates standard types of that entry. For example location could be of types default and desk. In addition to standard type an entry can have a custom type and can give it any name. Such types should have 'custom' as type and also have a customType value.",
      }),
    ),
  },
  { description: 'JSON template for a location entry.' },
)

export const UserMakeAdminSchema = t.Object({
  status: t.Optional(t.Boolean({ description: 'Indicates the administrator status of the user.' })),
})

export const UserOrganizationSchema = t.Object(
  {
    costCenter: t.Optional(t.String({ description: 'The cost center of the users department.' })),
    customType: t.Optional(t.String({ description: 'Custom type.' })),
    department: t.Optional(t.String({ description: 'Department within the organization.' })),
    description: t.Optional(t.String({ description: 'Description of the organization.' })),
    domain: t.Optional(
      t.String({ description: 'The domain to which the organization belongs to.' }),
    ),
    fullTimeEquivalent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The full-time equivalent millipercent within the organization (100000 = 100%).',
      }),
    ),
    location: t.Optional(
      t.String({
        description: 'Location of the organization. This need not be fully qualified address.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the organization' })),
    primary: t.Optional(t.Boolean({ description: "If it user's primary organization." })),
    symbol: t.Optional(t.String({ description: 'Symbol of the organization.' })),
    title: t.Optional(
      t.String({ description: 'Title (designation) of the user in the organization.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example organization could be of school work etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a CustomType value.',
      }),
    ),
  },
  { description: 'JSON template for an organization entry.' },
)

export const UserPhoneSchema = t.Object(
  {
    customType: t.Optional(t.String({ description: 'Custom Type.' })),
    primary: t.Optional(t.Boolean({ description: "If this is user's primary phone or not." })),
    type: t.Optional(
      t.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example phone could be of home_fax work mobile etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
    value: t.Optional(t.String({ description: 'Phone number.' })),
  },
  { description: 'JSON template for a phone entry.' },
)

export const UserPhotoSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  height: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Height of the photo in pixels.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The ID the API uses to uniquely identify the user.' })),
  kind: t.Optional(
    t.String({
      description:
        'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
      default: 'admin#directory#user#photo',
    }),
  ),
  mimeType: t.Optional(
    t.String({
      description:
        'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
    }),
  ),
  photoData: t.Optional(
    t.String({
      format: 'byte',
      description:
        "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
    }),
  ),
  primaryEmail: t.Optional(t.String({ description: "The user's primary email address." })),
  width: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Width of the photo in pixels.',
    }),
  ),
})

export const UserPosixAccountSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'A POSIX account field identifier.' })),
    gecos: t.Optional(t.String({ description: 'The GECOS (user information) for this account.' })),
    gid: t.Optional(t.String({ description: 'The default group ID.' })),
    homeDirectory: t.Optional(
      t.String({ description: 'The path to the home directory for this account.' }),
    ),
    operatingSystemType: t.Optional(
      t.String({ description: 'The operating system type for this account.' }),
    ),
    primary: t.Optional(
      t.Boolean({ description: "If this is user's primary account within the SystemId." }),
    ),
    shell: t.Optional(t.String({ description: 'The path to the login shell for this account.' })),
    systemId: t.Optional(
      t.String({ description: 'System identifier for which account Username or Uid apply to.' }),
    ),
    uid: t.Optional(t.String({ description: 'The POSIX compliant user ID.' })),
    username: t.Optional(t.String({ description: 'The username of the account.' })),
  },
  { description: 'JSON template for a POSIX account entry.' },
)

export const UserRelationSchema = t.Object(
  {
    customType: t.Optional(t.String({ description: 'Custom Type.' })),
    type: t.Optional(
      t.String({
        description:
          'The relation of the user. Some of the possible values are mother father sister brother manager assistant partner.',
      }),
    ),
    value: t.Optional(t.String({ description: 'The name of the relation.' })),
  },
  { description: 'JSON template for a relation entry.' },
)

export const UserSshPublicKeySchema = t.Object(
  {
    expirationTimeUsec: t.Optional(
      t.String({ description: 'An expiration time in microseconds since epoch.' }),
    ),
    fingerprint: t.ReadonlyOptional(
      t.String({
        description: 'A SHA-256 fingerprint of the SSH public key. (Read-only)',
        readOnly: true,
      }),
    ),
    key: t.Optional(t.String({ description: 'An SSH public key.' })),
  },
  { description: 'JSON template for a POSIX account entry.' },
)

export const UserUndeleteSchema = t.Object({
  orgUnitPath: t.Optional(t.String({ description: 'OrgUnit of User' })),
})

export const UserWebsiteSchema = t.Object(
  {
    customType: t.Optional(t.String({ description: 'Custom Type.' })),
    primary: t.Optional(t.Boolean({ description: "If this is user's primary website or not." })),
    type: t.Optional(
      t.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example website could be of home work blog etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
    value: t.Optional(t.String({ description: 'Website.' })),
  },
  { description: 'JSON template for a website entry.' },
)

export const UsersSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  kind: t.Optional(
    t.String({ description: 'Kind of resource this is.', default: 'admin#directory#users' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Token used to access next page of this result.' }),
  ),
  trigger_event: t.Optional(
    t.String({
      description: 'Event that triggered this response (only used in case of Push Response)',
    }),
  ),
  users: t.Optional(t.Array(UserSchema, { description: 'A list of user objects.' })),
})

export const VerificationCodeSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({
        description: 'The type of the resource. This is always `admin#directory#verificationCode`.',
        default: 'admin#directory#verificationCode',
      }),
    ),
    userId: t.Optional(t.String({ description: 'The obfuscated unique ID of the user.' })),
    verificationCode: t.Optional(
      t.String({
        description:
          'A current verification code for the user. Invalidated or used verification codes are not returned as part of the result.',
      }),
    ),
  },
  {
    description:
      'The Directory API allows you to view, generate, and invalidate backup verification codes for a user.',
  },
)

export const VerificationCodesSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
    items: t.Optional(
      t.Array(VerificationCodeSchema, { description: 'A list of verification code resources.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The type of the resource. This is always `admin#directory#verificationCodesList`.',
        default: 'admin#directory#verificationCodesList',
      }),
    ),
  },
  { description: 'JSON response template for list verification codes operation in Directory API.' },
)
