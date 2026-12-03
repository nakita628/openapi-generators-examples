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

export const AliasSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    etag: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String({ default: 'admin#directory#alias' })),
    primaryEmail: Type.Optional(Type.String()),
  },
  { ref: 'Alias', description: 'JSON template for Alias object in Directory API.' },
)

export type Alias = Static<typeof AliasSchema>

export const AliasesSchema = Type.Object(
  {
    aliases: Type.Optional(Type.Array(Type.Any())),
    etag: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String({ default: 'admin#directory#aliases' })),
  },
  { ref: 'Aliases', description: 'JSON response template to list aliases in Directory API.' },
)

export type Aliases = Static<typeof AliasesSchema>

export const AspSchema = Type.Object(
  {
    codeId: Type.Optional(Type.Integer({ description: 'The unique ID of the ASP.' })),
    creationTime: Type.Optional(
      Type.String({
        description:
          'The time when the ASP was created. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the ASP.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the API resource. This is always `admin#directory#asp`.',
        default: 'admin#directory#asp',
      }),
    ),
    lastTimeUsed: Type.Optional(
      Type.String({
        description:
          'The time when the ASP was last used. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the application that the user, represented by their `userId`, entered when the ASP was created.',
      }),
    ),
    userKey: Type.Optional(
      Type.String({ description: 'The unique ID of the user who issued the ASP.' }),
    ),
  },
  {
    ref: 'Asp',
    description:
      'An application-specific password (ASP) is used with applications that do not accept a verification code when logging into the application on certain devices. The ASP access code is used instead of the login and password you commonly use when accessing an application through a browser. For more information about ASPs and how to create one, see the [help center](https://support.google.com/a/answer/2537800#asp).',
  },
)

export type Asp = Static<typeof AspSchema>

export const AspsSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(Type.Array(AspSchema, { description: 'A list of ASP resources.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the API resource. This is always `admin#directory#aspList`.',
        default: 'admin#directory#aspList',
      }),
    ),
  },
  { ref: 'Asps' },
)

export type Asps = Static<typeof AspsSchema>

export const AuxiliaryMessageSchema = Type.Object(
  {
    auxiliaryMessage: Type.Optional(
      Type.String({
        description:
          'Human readable message in English. Example: "Given printer is invalid or no longer supported."',
      }),
    ),
    fieldMask: Type.Optional(Type.String({ description: 'Field that this message concerns.' })),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('SEVERITY_INFO'),
          Type.Literal('SEVERITY_WARNING'),
          Type.Literal('SEVERITY_ERROR'),
        ],
        { description: 'Message severity' },
      ),
    ),
  },
  {
    ref: 'AuxiliaryMessage',
    description:
      'Auxiliary message about issues with printers or settings. Example: {message_type:AUXILIARY_MESSAGE_WARNING, field_mask:make_and_model, message:"Given printer is invalid or no longer supported."}',
  },
)

export type AuxiliaryMessage = Static<typeof AuxiliaryMessageSchema>

export const BatchChangeChromeOsDeviceStatusRequestSchema = Type.Object(
  {
    changeChromeOsDeviceStatusAction: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED'),
          Type.Literal('CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'),
          Type.Literal('CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE'),
          Type.Literal('CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE'),
        ],
        {
          description:
            'Required. The action to take on the ChromeOS device in order to change its status.',
        },
      ),
    ),
    deprovisionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEPROVISION_REASON_UNSPECIFIED'),
          Type.Literal('DEPROVISION_REASON_SAME_MODEL_REPLACEMENT'),
          Type.Literal('DEPROVISION_REASON_UPGRADE'),
          Type.Literal('DEPROVISION_REASON_DOMAIN_MOVE'),
          Type.Literal('DEPROVISION_REASON_SERVICE_EXPIRATION'),
          Type.Literal('DEPROVISION_REASON_OTHER'),
          Type.Literal('DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT'),
          Type.Literal('DEPROVISION_REASON_RETIRING_DEVICE'),
          Type.Literal('DEPROVISION_REASON_UPGRADE_TRANSFER'),
          Type.Literal('DEPROVISION_REASON_NOT_REQUIRED'),
          Type.Literal('DEPROVISION_REASON_REPAIR_CENTER'),
        ],
        {
          description:
            "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
        },
      ),
    ),
    deviceIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
      }),
    ),
  },
  {
    ref: 'BatchChangeChromeOsDeviceStatusRequest',
    description: 'A request for changing the status of a batch of ChromeOS devices.',
  },
)

export type BatchChangeChromeOsDeviceStatusRequest = Static<
  typeof BatchChangeChromeOsDeviceStatusRequestSchema
>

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

export const ChangeChromeOsDeviceStatusSucceededSchema = Type.Object(
  {},
  {
    ref: 'ChangeChromeOsDeviceStatusSucceeded',
    description: 'Response for a successful ChromeOS device status change.',
  },
)

export type ChangeChromeOsDeviceStatusSucceeded = Static<
  typeof ChangeChromeOsDeviceStatusSucceededSchema
>

export const ChangeChromeOsDeviceStatusResultSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.String({ description: 'The unique ID of the ChromeOS device.' })),
    error: Type.Optional(StatusSchema),
    response: Type.Optional(ChangeChromeOsDeviceStatusSucceededSchema),
  },
  {
    ref: 'ChangeChromeOsDeviceStatusResult',
    description: 'The result of a single ChromeOS device for a Change state operation.',
  },
)

export type ChangeChromeOsDeviceStatusResult = Static<typeof ChangeChromeOsDeviceStatusResultSchema>

export const BatchChangeChromeOsDeviceStatusResponseSchema = Type.Object(
  {
    changeChromeOsDeviceStatusResults: Type.Optional(
      Type.Array(ChangeChromeOsDeviceStatusResultSchema, {
        description: 'The results for each of the ChromeOS devices provided in the request.',
      }),
    ),
  },
  {
    ref: 'BatchChangeChromeOsDeviceStatusResponse',
    description: 'The response of changing the status of a batch of ChromeOS devices.',
  },
)

export type BatchChangeChromeOsDeviceStatusResponse = Static<
  typeof BatchChangeChromeOsDeviceStatusResponseSchema
>

export const PrintServerSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the print server was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Editable. Description of the print server (as shown in the Admin console).',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Editable. Display name of the print server (as shown in the Admin console).',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Immutable. ID of the print server. Leave empty when creating.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
      }),
    ),
    uri: Type.Optional(Type.String({ description: 'Editable. Print server URI.' })),
  },
  { ref: 'PrintServer', description: 'Configuration for a print server.' },
)

export type PrintServer = Static<typeof PrintServerSchema>

export const CreatePrintServerRequestSchema = Type.Object(
  {
    parent: Type.Optional(
      Type.String({
        description:
          "Required. The [unique ID](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers) of the customer's Google Workspace account. Format: `customers/{id}`",
      }),
    ),
    printServer: Type.Optional(PrintServerSchema),
  },
  { ref: 'CreatePrintServerRequest', description: 'Request for adding a new print server.' },
)

export type CreatePrintServerRequest = Static<typeof CreatePrintServerRequestSchema>

export const BatchCreatePrintServersRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(CreatePrintServerRequestSchema, {
        description:
          'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
      }),
    ),
  },
  {
    ref: 'BatchCreatePrintServersRequest',
    description: 'Request to add multiple new print servers in a batch.',
  },
)

export type BatchCreatePrintServersRequest = Static<typeof BatchCreatePrintServersRequestSchema>

export const PrintServerFailureInfoSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('OK'),
          Type.Literal('CANCELLED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ALREADY_EXISTS'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNAUTHENTICATED'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('FAILED_PRECONDITION'),
          Type.Literal('ABORTED'),
          Type.Literal('OUT_OF_RANGE'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('INTERNAL'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('DATA_LOSS'),
        ],
        { description: 'Canonical code for why the update failed to apply.' },
      ),
    ),
    errorMessage: Type.Optional(Type.String({ description: 'Failure reason message.' })),
    printServer: Type.Optional(PrintServerSchema),
    printServerId: Type.Optional(Type.String({ description: 'ID of a failed print server.' })),
  },
  { ref: 'PrintServerFailureInfo', description: 'Info about failures' },
)

export type PrintServerFailureInfo = Static<typeof PrintServerFailureInfoSchema>

export const BatchCreatePrintServersResponseSchema = Type.Object(
  {
    failures: Type.Optional(
      Type.Array(PrintServerFailureInfoSchema, {
        description:
          'A list of create failures. `PrintServer` IDs are not populated, as print servers were not created.',
      }),
    ),
    printServers: Type.Optional(
      Type.Array(PrintServerSchema, {
        description: 'A list of successfully created print servers with their IDs populated.',
      }),
    ),
  },
  { ref: 'BatchCreatePrintServersResponse' },
)

export type BatchCreatePrintServersResponse = Static<typeof BatchCreatePrintServersResponseSchema>

export const PrinterSchema = Type.Object(
  {
    auxiliaryMessages: Type.Optional(
      Type.Array(AuxiliaryMessageSchema, {
        description:
          'Output only. Auxiliary messages about issues with the printer configuration if any.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Time when printer was created.', readOnly: true }),
    ),
    description: Type.Optional(Type.String({ description: 'Editable. Description of printer.' })),
    displayName: Type.Optional(Type.String({ description: 'Editable. Name of printer.' })),
    id: Type.Optional(
      Type.String({ description: 'Id of the printer. (During printer creation leave empty)' }),
    ),
    makeAndModel: Type.Optional(
      Type.String({
        description:
          'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          'Organization Unit that owns this printer (Only can be set during Printer creation)',
      }),
    ),
    uri: Type.Optional(Type.String({ description: 'Editable. Printer URI.' })),
    useDriverlessConfig: Type.Optional(
      Type.Boolean({
        description:
          "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
      }),
    ),
  },
  { ref: 'Printer', description: 'Printer configuration.' },
)

export type Printer = Static<typeof PrinterSchema>

export const CreatePrinterRequestSchema = Type.Object(
  {
    parent: Type.Optional(
      Type.String({
        description: 'Required. The name of the customer. Format: customers/{customer_id}',
      }),
    ),
    printer: Type.Optional(PrinterSchema),
  },
  { ref: 'CreatePrinterRequest', description: 'Request for adding a new printer.' },
)

export type CreatePrinterRequest = Static<typeof CreatePrinterRequestSchema>

export const BatchCreatePrintersRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(CreatePrinterRequestSchema, {
        description: 'A list of Printers to be created. Max 50 at a time.',
      }),
    ),
  },
  { ref: 'BatchCreatePrintersRequest', description: 'Request for adding new printers in batch.' },
)

export type BatchCreatePrintersRequest = Static<typeof BatchCreatePrintersRequestSchema>

export const FailureInfoSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('OK'),
          Type.Literal('CANCELLED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ALREADY_EXISTS'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNAUTHENTICATED'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('FAILED_PRECONDITION'),
          Type.Literal('ABORTED'),
          Type.Literal('OUT_OF_RANGE'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('INTERNAL'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('DATA_LOSS'),
        ],
        { description: 'Canonical code for why the update failed to apply.' },
      ),
    ),
    errorMessage: Type.Optional(Type.String({ description: 'Failure reason message.' })),
    printer: Type.Optional(PrinterSchema),
    printerId: Type.Optional(Type.String({ description: 'Id of a failed printer.' })),
  },
  { ref: 'FailureInfo', description: 'Info about failures' },
)

export type FailureInfo = Static<typeof FailureInfoSchema>

export const BatchCreatePrintersResponseSchema = Type.Object(
  {
    failures: Type.Optional(
      Type.Array(FailureInfoSchema, {
        description:
          'A list of create failures. Printer IDs are not populated, as printer were not created.',
      }),
    ),
    printers: Type.Optional(
      Type.Array(PrinterSchema, {
        description: 'A list of successfully created printers with their IDs populated.',
      }),
    ),
  },
  { ref: 'BatchCreatePrintersResponse', description: 'Response for adding new printers in batch.' },
)

export type BatchCreatePrintersResponse = Static<typeof BatchCreatePrintersResponseSchema>

export const BatchDeletePrintServersRequestSchema = Type.Object(
  {
    printServerIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of print server IDs that should be deleted (max `100` per batch).',
      }),
    ),
  },
  {
    ref: 'BatchDeletePrintServersRequest',
    description: 'Request to delete multiple existing print servers in a batch.',
  },
)

export type BatchDeletePrintServersRequest = Static<typeof BatchDeletePrintServersRequestSchema>

export const BatchDeletePrintServersResponseSchema = Type.Object(
  {
    failedPrintServers: Type.Optional(
      Type.Array(PrintServerFailureInfoSchema, { description: 'A list of update failures.' }),
    ),
    printServerIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of print server IDs that were successfully deleted.',
      }),
    ),
  },
  { ref: 'BatchDeletePrintServersResponse' },
)

export type BatchDeletePrintServersResponse = Static<typeof BatchDeletePrintServersResponseSchema>

export const BatchDeletePrintersRequestSchema = Type.Object(
  {
    printerIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of Printer.id that should be deleted. Max 100 at a time.',
      }),
    ),
  },
  {
    ref: 'BatchDeletePrintersRequest',
    description: 'Request for deleting existing printers in batch.',
  },
)

export type BatchDeletePrintersRequest = Static<typeof BatchDeletePrintersRequestSchema>

export const BatchDeletePrintersResponseSchema = Type.Object(
  {
    failedPrinters: Type.Optional(
      Type.Array(FailureInfoSchema, { description: 'A list of update failures.' }),
    ),
    printerIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of Printer.id that were successfully deleted.',
      }),
    ),
  },
  {
    ref: 'BatchDeletePrintersResponse',
    description: 'Response for deleting existing printers in batch.',
  },
)

export type BatchDeletePrintersResponse = Static<typeof BatchDeletePrintersResponseSchema>

export const BuildingAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Unstructured address lines describing the lower levels of an address.',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description: 'Optional. BCP-47 language code of the contents of this address (if known).',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use addressLines.',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'Optional. Postal code of the address.' }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description: 'Required. CLDR region code of the country/region of the address.',
      }),
    ),
    sublocality: Type.Optional(
      Type.String({ description: 'Optional. Sublocality of the address.' }),
    ),
  },
  { ref: 'BuildingAddress', description: 'Public API: Resources.buildings' },
)

export type BuildingAddress = Static<typeof BuildingAddressSchema>

export const BuildingCoordinatesSchema = Type.Object(
  {
    latitude: Type.Optional(Type.Number({ description: 'Latitude in decimal degrees.' })),
    longitude: Type.Optional(Type.Number({ description: 'Longitude in decimal degrees.' })),
  },
  { ref: 'BuildingCoordinates', description: 'Public API: Resources.buildings' },
)

export type BuildingCoordinates = Static<typeof BuildingCoordinatesSchema>

export const BuildingSchema = Type.Object(
  {
    address: Type.Optional(BuildingAddressSchema),
    buildingId: Type.Optional(
      Type.String({
        description: 'Unique identifier for the building. The maximum length is 100 characters.',
      }),
    ),
    buildingName: Type.Optional(
      Type.String({
        description:
          'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
      }),
    ),
    coordinates: Type.Optional(BuildingCoordinatesSchema),
    description: Type.Optional(
      Type.String({
        description: 'A brief description of the building. For example, "Chelsea Market".',
      }),
    ),
    etags: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    floorNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#buildings#Building',
      }),
    ),
  },
  { ref: 'Building', description: 'Public API: Resources.buildings' },
)

export type Building = Static<typeof BuildingSchema>

export const BuildingsSchema = Type.Object(
  {
    buildings: Type.Optional(
      Type.Array(BuildingSchema, { description: 'The Buildings in this page of results.' }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#buildings#buildingsList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'Buildings', description: 'Public API: Resources.buildings' },
)

export type Buildings = Static<typeof BuildingsSchema>

export const CalendarResourceSchema = Type.Object(
  {
    buildingId: Type.Optional(
      Type.String({ description: 'Unique ID for the building a resource is located in.' }),
    ),
    capacity: Type.Optional(
      Type.Integer({ description: 'Capacity of a resource, number of seats in a room.' }),
    ),
    etags: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    featureInstances: Type.Optional(
      Type.Any({ description: 'Instances of features for the calendar resource.' }),
    ),
    floorName: Type.Optional(
      Type.String({ description: 'Name of the floor a resource is located on.' }),
    ),
    floorSection: Type.Optional(
      Type.String({ description: 'Name of the section within a floor a resource is located in.' }),
    ),
    generatedResourceName: Type.Optional(
      Type.String({
        description:
          'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
        default: 'admin#directory#resources#calendars#CalendarResource',
      }),
    ),
    resourceCategory: Type.Optional(
      Type.String({
        description:
          'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
      }),
    ),
    resourceDescription: Type.Optional(
      Type.String({ description: 'Description of the resource, visible only to admins.' }),
    ),
    resourceEmail: Type.Optional(
      Type.String({
        description:
          'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({ description: 'The unique ID for the calendar resource.' }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description: 'The name of the calendar resource. For example, "Training Room 1A".',
      }),
    ),
    resourceType: Type.Optional(
      Type.String({
        description: 'The type of the calendar resource, intended for non-room resources.',
      }),
    ),
    userVisibleDescription: Type.Optional(
      Type.String({ description: 'Description of the resource, visible to users and admins.' }),
    ),
  },
  { ref: 'CalendarResource', description: 'Public API: Resources.calendars' },
)

export type CalendarResource = Static<typeof CalendarResourceSchema>

export const CalendarResourcesSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(
      Type.Array(CalendarResourceSchema, {
        description: 'The CalendarResources in this page of results.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a collection of CalendarResources. This is always `admin#directory#resources#calendars#calendarResourcesList`.',
        default: 'admin#directory#resources#calendars#calendarResourcesList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'CalendarResources', description: 'Public API: Resources.calendars' },
)

export type CalendarResources = Static<typeof CalendarResourcesSchema>

export const ChannelSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'The address where notifications are delivered for this channel.',
      }),
    ),
    expiration: Type.Optional(
      Type.String({
        description:
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'A UUID or similar unique string that identifies this channel.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        default: 'api#channel',
      }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
      }),
    ),
    payload: Type.Optional(
      Type.Boolean({
        description: 'A Boolean value to indicate whether payload is wanted. Optional.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      }),
    ),
    resourceUri: Type.Optional(
      Type.String({ description: 'A version-specific identifier for the watched resource.' }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of delivery mechanism used for this channel.' }),
    ),
  },
  { ref: 'Channel', description: 'An notification channel used to watch for resource changes.' },
)

export type Channel = Static<typeof ChannelSchema>

export const OsUpdateStatusSchema = Type.Object(
  {
    rebootTime: Type.Optional(Type.String({ description: 'Date and time of the last reboot.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('updateStateUnspecified'),
          Type.Literal('updateStateNotStarted'),
          Type.Literal('updateStateDownloadInProgress'),
          Type.Literal('updateStateNeedReboot'),
        ],
        { description: 'The update state of an OS update.' },
      ),
    ),
    targetKioskAppVersion: Type.Optional(
      Type.String({
        description: 'New required platform version from the pending updated kiosk app.',
      }),
    ),
    targetOsVersion: Type.Optional(
      Type.String({
        description:
          'New platform version of the OS image being downloaded and applied. It is only set when update status is UPDATE_STATUS_DOWNLOAD_IN_PROGRESS or UPDATE_STATUS_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for UPDATE_STATUS_NEED_REBOOT for some edge cases, e.g. update engine is restarted without a reboot.',
      }),
    ),
    updateCheckTime: Type.Optional(
      Type.String({ description: 'Date and time of the last update check.' }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Date and time of the last successful OS update.' }),
    ),
  },
  {
    ref: 'OsUpdateStatus',
    description: 'Contains information regarding the current OS update status.',
  },
)

export type OsUpdateStatus = Static<typeof OsUpdateStatusSchema>

export const ChromeOsDeviceSchema = Type.Object(
  {
    activeTimeRanges: Type.Optional(
      Type.Array(
        Type.Object({
          activeTime: Type.Optional(
            Type.Integer({ description: 'Duration of usage in milliseconds.' }),
          ),
          date: Type.Optional(Type.String({ format: 'date', description: 'Date of usage' })),
        }),
        { description: 'A list of active time ranges (Read-only).' },
      ),
    ),
    annotatedAssetId: Type.Optional(
      Type.String({
        description:
          'The asset identifier as noted by an administrator or specified during enrollment.',
      }),
    ),
    annotatedLocation: Type.Optional(
      Type.String({
        description:
          'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
      }),
    ),
    annotatedUser: Type.Optional(
      Type.String({
        description:
          'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
      }),
    ),
    autoUpdateExpiration: Type.Optional(
      Type.String({
        description:
          '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
      }),
    ),
    bootMode: Type.Optional(
      Type.String({
        description:
          "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
      }),
    ),
    cpuInfo: Type.Optional(
      Type.Array(
        Type.Object(
          {
            architecture: Type.Optional(Type.String({ description: 'The CPU architecture.' })),
            logicalCpus: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    cStates: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            displayName: Type.Optional(
                              Type.String({ description: 'Name of the state.' }),
                            ),
                            sessionDuration: Type.Optional(
                              Type.String({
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
                    currentScalingFrequencyKhz: Type.Optional(
                      Type.Integer({ description: 'Current frequency the CPU is running at.' }),
                    ),
                    idleDuration: Type.Optional(
                      Type.String({ description: 'Idle time since last boot.' }),
                    ),
                    maxScalingFrequencyKhz: Type.Optional(
                      Type.Integer({
                        description: 'Maximum frequency the CPU is allowed to run at, by policy.',
                      }),
                    ),
                  },
                  { description: 'Status of a single logical CPU.' },
                ),
                { description: 'Information for the Logical CPUs' },
              ),
            ),
            maxClockSpeedKhz: Type.Optional(
              Type.Integer({ description: 'The max CPU clock speed in kHz.' }),
            ),
            model: Type.Optional(Type.String({ description: 'The CPU model name.' })),
          },
          { description: 'CPU specs for a CPU.' },
        ),
        { description: 'Information regarding CPU specs in the device.' },
      ),
    ),
    cpuStatusReports: Type.Optional(
      Type.Array(
        Type.Object({
          cpuTemperatureInfo: Type.Optional(
            Type.Array(
              Type.Object({
                label: Type.Optional(Type.String({ description: 'CPU label' })),
                temperature: Type.Optional(
                  Type.Integer({ description: 'Temperature in Celsius degrees.' }),
                ),
              }),
              { description: 'A list of CPU temperature samples.' },
            ),
          ),
          cpuUtilizationPercentageInfo: Type.Optional(Type.Array(Type.Integer())),
          reportTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Date and time the report was received.',
            }),
          ),
        }),
        { description: 'Reports of CPU utilization and temperature (Read-only)' },
      ),
    ),
    deprovisionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEPROVISION_REASON_UNSPECIFIED'),
          Type.Literal('DEPROVISION_REASON_SAME_MODEL_REPLACEMENT'),
          Type.Literal('DEPROVISION_REASON_UPGRADE'),
          Type.Literal('DEPROVISION_REASON_DOMAIN_MOVE'),
          Type.Literal('DEPROVISION_REASON_SERVICE_EXPIRATION'),
          Type.Literal('DEPROVISION_REASON_OTHER'),
          Type.Literal('DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT'),
          Type.Literal('DEPROVISION_REASON_RETIRING_DEVICE'),
          Type.Literal('DEPROVISION_REASON_UPGRADE_TRANSFER'),
          Type.Literal('DEPROVISION_REASON_NOT_REQUIRED'),
          Type.Literal('DEPROVISION_REASON_REPAIR_CENTER'),
        ],
        { description: '(Read-only) Deprovision reason.' },
      ),
    ),
    deviceFiles: Type.Optional(
      Type.Array(
        Type.Object({
          createTime: Type.Optional(
            Type.String({ format: 'date-time', description: 'Date and time the file was created' }),
          ),
          downloadUrl: Type.Optional(Type.String({ description: 'File download URL' })),
          name: Type.Optional(Type.String({ description: 'File name' })),
          type: Type.Optional(Type.String({ description: 'File type' })),
        }),
        { description: 'A list of device files to download (Read-only)' },
      ),
    ),
    deviceId: Type.Optional(Type.String({ description: 'The unique ID of the Chrome device.' })),
    deviceLicenseType: Type.Optional(
      Type.Union(
        [
          Type.Literal('deviceLicenseTypeUnspecified'),
          Type.Literal('enterprise'),
          Type.Literal('enterpriseUpgrade'),
          Type.Literal('educationUpgrade'),
          Type.Literal('education'),
          Type.Literal('kioskUpgrade'),
        ],
        { description: 'Output only. Device license type.', readOnly: true },
      ),
    ),
    diskVolumeReports: Type.Optional(
      Type.Array(
        Type.Object({
          volumeInfo: Type.Optional(
            Type.Array(
              Type.Object({
                storageFree: Type.Optional(
                  Type.String({ description: 'Free disk space [in bytes]' }),
                ),
                storageTotal: Type.Optional(
                  Type.String({ description: 'Total disk space [in bytes]' }),
                ),
                volumeId: Type.Optional(Type.String({ description: 'Volume id' })),
              }),
              { description: 'Disk volumes' },
            ),
          ),
        }),
        { description: 'Reports of disk space and other info about mounted/connected volumes.' },
      ),
    ),
    dockMacAddress: Type.Optional(
      Type.String({
        description:
          '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    ethernetMacAddress: Type.Optional(
      Type.String({ description: "The device's MAC address on the ethernet network interface." }),
    ),
    ethernetMacAddress0: Type.Optional(
      Type.String({
        description:
          '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      }),
    ),
    firmwareVersion: Type.Optional(
      Type.String({ description: "The Chrome device's firmware version." }),
    ),
    firstEnrollmentTime: Type.Optional(
      Type.String({ description: 'Date and time for the first time the device was enrolled.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
        default: 'admin#directory#chromeosdevice',
      }),
    ),
    lastDeprovisionTimestamp: Type.Optional(
      Type.String({
        description: '(Read-only) Date and time for the last deprovision of the device.',
      }),
    ),
    lastEnrollmentTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time the device was last enrolled (Read-only)',
      }),
    ),
    lastKnownNetwork: Type.Optional(
      Type.Array(
        Type.Object(
          {
            ipAddress: Type.Optional(Type.String({ description: 'The IP address.' })),
            wanIpAddress: Type.Optional(Type.String({ description: 'The WAN IP address.' })),
          },
          { description: 'Information for an ip address.' },
        ),
        { description: 'Contains last known network (Read-only)' },
      ),
    ),
    lastSync: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      }),
    ),
    macAddress: Type.Optional(
      Type.String({
        description:
          "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
      }),
    ),
    manufactureDate: Type.Optional(
      Type.String({
        description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
      }),
    ),
    meid: Type.Optional(
      Type.String({
        description:
          "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          "The device's model information. If the device does not have this information, this property is not included in the response.",
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
      }),
    ),
    orderNumber: Type.Optional(
      Type.String({
        description:
          "The device's order number. Only devices directly purchased from Google have an order number.",
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
      }),
    ),
    orgUnitPath: Type.Optional(
      Type.String({
        description:
          "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
      }),
    ),
    osUpdateStatus: Type.Optional(OsUpdateStatusSchema),
    osVersion: Type.Optional(
      Type.String({ description: "The Chrome device's operating system version." }),
    ),
    platformVersion: Type.Optional(
      Type.String({ description: "The Chrome device's platform version." }),
    ),
    recentUsers: Type.Optional(
      Type.Array(
        Type.Object(
          {
            email: Type.Optional(
              Type.String({
                description:
                  "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
              }),
            ),
            type: Type.Optional(Type.String({ description: 'The type of the user.' })),
          },
          {
            description: 'A list of recent device users, in descending order, by last login time.',
          },
        ),
        { description: 'A list of recent device users, in descending order, by last login time.' },
      ),
    ),
    screenshotFiles: Type.Optional(
      Type.Array(
        Type.Object({
          createTime: Type.Optional(
            Type.String({ format: 'date-time', description: 'Date and time the file was created' }),
          ),
          downloadUrl: Type.Optional(Type.String({ description: 'File download URL' })),
          name: Type.Optional(Type.String({ description: 'File name' })),
          type: Type.Optional(Type.String({ description: 'File type' })),
        }),
        {
          description:
            'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
        },
      ),
    ),
    serialNumber: Type.Optional(
      Type.String({
        description:
          "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
      }),
    ),
    status: Type.Optional(Type.String({ description: 'The status of the device.' })),
    supportEndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Final date the device will be supported (Read-only)',
      }),
    ),
    systemRamFreeReports: Type.Optional(
      Type.Array(
        Type.Object({
          reportTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Date and time the report was received.',
            }),
          ),
          systemRamFreeInfo: Type.Optional(Type.Array(Type.String())),
        }),
        { description: 'Reports of amounts of available RAM memory (Read-only)' },
      ),
    ),
    systemRamTotal: Type.Optional(
      Type.String({ description: 'Total RAM on the device [in bytes] (Read-only)' }),
    ),
    tpmVersionInfo: Type.Optional(
      Type.Object(
        {
          family: Type.Optional(
            Type.String({
              description:
                'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
            }),
          ),
          firmwareVersion: Type.Optional(Type.String({ description: 'TPM firmware version.' })),
          manufacturer: Type.Optional(Type.String({ description: 'TPM manufacturer code.' })),
          specLevel: Type.Optional(
            Type.String({
              description:
                'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
            }),
          ),
          tpmModel: Type.Optional(Type.String({ description: 'TPM model number.' })),
          vendorSpecific: Type.Optional(
            Type.String({ description: 'Vendor-specific information such as Vendor ID.' }),
          ),
        },
        { description: 'Trusted Platform Module (TPM) (Read-only)' },
      ),
    ),
    willAutoRenew: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
      }),
    ),
  },
  {
    ref: 'ChromeOsDevice',
    description:
      "Google Chrome devices run on the [Chrome OS](https://support.google.com/chromeos). For more information about common API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices).",
  },
)

export type ChromeOsDevice = Static<typeof ChromeOsDeviceSchema>

export const ChromeOsDeviceActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({ description: 'Action to be taken on the Chrome OS device.' }),
    ),
    deprovisionReason: Type.Optional(
      Type.String({
        description:
          'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
      }),
    ),
  },
  {
    ref: 'ChromeOsDeviceAction',
    description: 'Data about an update to the status of a Chrome OS device.',
  },
)

export type ChromeOsDeviceAction = Static<typeof ChromeOsDeviceActionSchema>

export const ChromeOsDevicesSchema = Type.Object(
  {
    chromeosdevices: Type.Optional(
      Type.Array(ChromeOsDeviceSchema, { description: 'A list of Chrome OS Device objects.' }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#chromeosdevices',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "Token used to access the next page of this result. To access the next page, use this token's value in the `pageToken` query string of this request.",
      }),
    ),
  },
  { ref: 'ChromeOsDevices' },
)

export type ChromeOsDevices = Static<typeof ChromeOsDevicesSchema>

export const ChromeOsMoveDevicesToOuSchema = Type.Object(
  {
    deviceIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Chrome OS devices to be moved to OU' }),
    ),
  },
  { ref: 'ChromeOsMoveDevicesToOu' },
)

export type ChromeOsMoveDevicesToOu = Static<typeof ChromeOsMoveDevicesToOuSchema>

export const CustomerPostalAddressSchema = Type.Object(
  {
    addressLine1: Type.Optional(
      Type.String({
        description:
          "A customer's physical address. The address can be composed of one to three lines.",
      }),
    ),
    addressLine2: Type.Optional(Type.String({ description: 'Address line 2 of the address.' })),
    addressLine3: Type.Optional(Type.String({ description: 'Address line 3 of the address.' })),
    contactName: Type.Optional(Type.String({ description: "The customer contact's name." })),
    countryCode: Type.Optional(
      Type.String({
        description:
          'This is a required property. For `countryCode` information see the [ISO 3166 country code elements](https://www.iso.org/iso/country_codes.htm).',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Name of the locality. An example of a locality value is the city of `San Francisco`.',
      }),
    ),
    organizationName: Type.Optional(
      Type.String({ description: 'The company or company division name.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code. A postalCode example is a postal zip code such as `10009`. This is in accordance with - http: //portablecontacts.net/draft-spec.html#address_element.',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'Name of the region. An example of a region value is `NY` for the state of New York.',
      }),
    ),
  },
  { ref: 'CustomerPostalAddress' },
)

export type CustomerPostalAddress = Static<typeof CustomerPostalAddressSchema>

export const CustomerSchema = Type.Object(
  {
    alternateEmail: Type.Optional(
      Type.String({
        description:
          "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
      }),
    ),
    customerCreationTime: Type.Optional(
      Type.String({ format: 'date-time', description: "The customer's creation time (Readonly)" }),
    ),
    customerDomain: Type.Optional(
      Type.String({
        description:
          "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    id: Type.Optional(
      Type.String({
        description: "The unique ID for the customer's Google Workspace account. (Readonly)",
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
        default: 'admin#directory#customer',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      }),
    ),
    postalAddress: Type.Optional(CustomerPostalAddressSchema),
  },
  { ref: 'Customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const DirectoryChromeosdevicesCommandResultSchema = Type.Object(
  {
    commandResultPayload: Type.Optional(
      Type.String({
        description:
          'The payload for the command result. The following commands respond with a payload: * `DEVICE_START_CRD_SESSION`: Payload is a stringified JSON object in the form: { "url": url }. The URL provides a link to the Chrome Remote Desktop session.',
      }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description:
          'The error message with a short explanation as to why the command failed. Only present if the command failed.',
      }),
    ),
    executeTime: Type.Optional(
      Type.String({
        description: 'The time at which the command was executed or failed to execute.',
      }),
    ),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMAND_RESULT_TYPE_UNSPECIFIED'),
          Type.Literal('IGNORED'),
          Type.Literal('FAILURE'),
          Type.Literal('SUCCESS'),
        ],
        { description: 'The result of the command.' },
      ),
    ),
  },
  {
    ref: 'DirectoryChromeosdevicesCommandResult',
    description: 'The result of executing a command.',
  },
)

export type DirectoryChromeosdevicesCommandResult = Static<
  typeof DirectoryChromeosdevicesCommandResultSchema
>

export const DirectoryChromeosdevicesCommandSchema = Type.Object(
  {
    commandExpireTime: Type.Optional(
      Type.String({
        description:
          "The time at which the command will expire. If the device doesn't execute the command within this time the command will become expired.",
      }),
    ),
    commandId: Type.Optional(Type.String({ description: 'Unique ID of a device command.' })),
    commandResult: Type.Optional(DirectoryChromeosdevicesCommandResultSchema),
    issueTime: Type.Optional(
      Type.String({ description: 'The timestamp when the command was issued by the admin.' }),
    ),
    payload: Type.Optional(
      Type.String({ description: 'The payload that the command specified, if any.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('EXPIRED'),
          Type.Literal('CANCELLED'),
          Type.Literal('SENT_TO_CLIENT'),
          Type.Literal('ACKED_BY_CLIENT'),
          Type.Literal('EXECUTED_BY_CLIENT'),
        ],
        { description: 'Indicates the command state.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMAND_TYPE_UNSPECIFIED'),
          Type.Literal('REBOOT'),
          Type.Literal('TAKE_A_SCREENSHOT'),
          Type.Literal('SET_VOLUME'),
          Type.Literal('WIPE_USERS'),
          Type.Literal('REMOTE_POWERWASH'),
          Type.Literal('DEVICE_START_CRD_SESSION'),
          Type.Literal('CAPTURE_LOGS'),
          Type.Literal('FETCH_SUPPORT_PACKET'),
        ],
        { description: 'The type of the command.' },
      ),
    ),
  },
  {
    ref: 'DirectoryChromeosdevicesCommand',
    description: 'Information regarding a command that was issued to a device.',
  },
)

export type DirectoryChromeosdevicesCommand = Static<typeof DirectoryChromeosdevicesCommandSchema>

export const DirectoryChromeosdevicesIssueCommandRequestSchema = Type.Object(
  {
    commandType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMAND_TYPE_UNSPECIFIED'),
          Type.Literal('REBOOT'),
          Type.Literal('TAKE_A_SCREENSHOT'),
          Type.Literal('SET_VOLUME'),
          Type.Literal('WIPE_USERS'),
          Type.Literal('REMOTE_POWERWASH'),
          Type.Literal('DEVICE_START_CRD_SESSION'),
          Type.Literal('CAPTURE_LOGS'),
          Type.Literal('FETCH_SUPPORT_PACKET'),
        ],
        { description: 'The type of command.' },
      ),
    ),
    payload: Type.Optional(
      Type.String({
        description:
          'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
      }),
    ),
  },
  {
    ref: 'DirectoryChromeosdevicesIssueCommandRequest',
    description: 'A request for issuing a command.',
  },
)

export type DirectoryChromeosdevicesIssueCommandRequest = Static<
  typeof DirectoryChromeosdevicesIssueCommandRequestSchema
>

export const DirectoryChromeosdevicesIssueCommandResponseSchema = Type.Object(
  {
    commandId: Type.Optional(
      Type.String({
        description: 'The unique ID of the issued command, used to retrieve the command status.',
      }),
    ),
  },
  {
    ref: 'DirectoryChromeosdevicesIssueCommandResponse',
    description: 'A response for issuing a command.',
  },
)

export type DirectoryChromeosdevicesIssueCommandResponse = Static<
  typeof DirectoryChromeosdevicesIssueCommandResponseSchema
>

export const DomainAliasSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({ description: 'The creation time of the domain alias. (Read-only).' }),
    ),
    domainAliasName: Type.Optional(Type.String({ description: 'The domain alias name.' })),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#domainAlias',
      }),
    ),
    parentDomainName: Type.Optional(
      Type.String({
        description:
          'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
      }),
    ),
    verified: Type.Optional(
      Type.Boolean({
        description: 'Indicates the verification state of a domain alias. (Read-only)',
      }),
    ),
  },
  { ref: 'DomainAlias' },
)

export type DomainAlias = Static<typeof DomainAliasSchema>

export const DomainAliasesSchema = Type.Object(
  {
    domainAliases: Type.Optional(
      Type.Array(DomainAliasSchema, { description: 'A list of domain alias objects.' }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#domainAliases',
      }),
    ),
  },
  { ref: 'DomainAliases' },
)

export type DomainAliases = Static<typeof DomainAliasesSchema>

export const DomainsSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({
        description:
          'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
      }),
    ),
    domainAliases: Type.Optional(
      Type.Array(DomainAliasSchema, { description: 'A list of domain alias objects. (Read-only)' }),
    ),
    domainName: Type.Optional(Type.String({ description: 'The domain name of the customer.' })),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    isPrimary: Type.Optional(
      Type.Boolean({ description: 'Indicates if the domain is a primary domain (Read-only).' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Kind of resource this is.', default: 'admin#directory#domain' }),
    ),
    verified: Type.Optional(
      Type.Boolean({ description: 'Indicates the verification state of a domain. (Read-only).' }),
    ),
  },
  { ref: 'Domains' },
)

export type Domains = Static<typeof DomainsSchema>

export const Domains2Schema = Type.Object(
  {
    domains: Type.Optional(Type.Array(DomainsSchema, { description: 'A list of domain objects.' })),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({ description: 'Kind of resource this is.', default: 'admin#directory#domains' }),
    ),
  },
  { ref: 'Domains2' },
)

export type Domains2 = Static<typeof Domains2Schema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FeatureSchema = Type.Object(
  {
    etags: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#features#Feature',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the feature.' })),
  },
  { ref: 'Feature', description: 'JSON template for Feature object in Directory API.' },
)

export type Feature = Static<typeof FeatureSchema>

export const FeatureInstanceSchema = Type.Object(
  { feature: Type.Optional(FeatureSchema) },
  { ref: 'FeatureInstance', description: 'JSON template for a feature instance.' },
)

export type FeatureInstance = Static<typeof FeatureInstanceSchema>

export const FeatureRenameSchema = Type.Object(
  { newName: Type.Optional(Type.String({ description: 'New name of the feature.' })) },
  { ref: 'FeatureRename' },
)

export type FeatureRename = Static<typeof FeatureRenameSchema>

export const FeaturesSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    features: Type.Optional(
      Type.Array(FeatureSchema, { description: 'The Features in this page of results.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#resources#features#featuresList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'Features', description: 'Public API: Resources.features' },
)

export type Features = Static<typeof FeaturesSchema>

export const GroupSchema = Type.Object(
  {
    adminCreated: Type.Optional(
      Type.Boolean({
        description:
          'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
      }),
    ),
    aliases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
      }),
    ),
    directMembersCount: Type.Optional(
      Type.String({
        description:
          'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    id: Type.Optional(
      Type.String({
        description:
          "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
        default: 'admin#directory#group',
      }),
    ),
    name: Type.Optional(Type.String({ description: "The group's display name." })),
    nonEditableAliases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
      }),
    ),
  },
  {
    ref: 'Group',
    description:
      "Google Groups provide your users the ability to send messages to groups of people using the group's email address. For more information about common tasks, see the [Developer's Guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-groups). For information about other types of groups, see the [Cloud Identity Groups API documentation](https://cloud.google.com/identity/docs/groups). Note: The user calling the API (or being impersonated by a service account) must have an assigned [role](https://developers.google.com/admin-sdk/directory/v1/guides/manage-roles) that includes Admin API Groups permissions, such as Super Admin or Groups Admin.",
  },
)

export type Group = Static<typeof GroupSchema>

export const GroupAliasSchema = Type.Object(
  {
    alias: Type.Optional(Type.String({ description: 'The alias email address.' })),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    id: Type.Optional(Type.String({ description: 'The unique ID of the group.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
      }),
    ),
    primaryEmail: Type.Optional(
      Type.String({ description: 'The primary email address of the group.' }),
    ),
  },
  {
    ref: 'GroupAlias',
    description: 'The Directory API manages aliases, which are alternative email addresses.',
  },
)

export type GroupAlias = Static<typeof GroupAliasSchema>

export const GroupsSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    groups: Type.Optional(Type.Array(GroupSchema, { description: 'A list of group objects.' })),
    kind: Type.Optional(
      Type.String({ description: 'Kind of resource this is.', default: 'admin#directory#groups' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token used to access next page of this result.' }),
    ),
  },
  { ref: 'Groups' },
)

export type Groups = Static<typeof GroupsSchema>

export const ListPrintServersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` in a request to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    printServers: Type.Optional(
      Type.Array(PrintServerSchema, { description: 'List of print servers.' }),
    ),
  },
  { ref: 'ListPrintServersResponse' },
)

export type ListPrintServersResponse = Static<typeof ListPrintServersResponseSchema>

export const PrinterModelSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Display name. eq. "Brother MFC-8840D"' }),
    ),
    makeAndModel: Type.Optional(
      Type.String({
        description:
          'Make and model as represented in "make_and_model" field in Printer object. eq. "brother mfc-8840d"',
      }),
    ),
    manufacturer: Type.Optional(Type.String({ description: 'Manufacturer. eq. "Brother"' })),
  },
  { ref: 'PrinterModel', description: 'Printer manufacturer and model' },
)

export type PrinterModel = Static<typeof PrinterModelSchema>

export const ListPrinterModelsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    printerModels: Type.Optional(
      Type.Array(PrinterModelSchema, {
        description:
          'Printer models that are currently allowed to be configured for ChromeOs. Some printers may be added or removed over time.',
      }),
    ),
  },
  { ref: 'ListPrinterModelsResponse', description: 'Response for listing allowed printer models.' },
)

export type ListPrinterModelsResponse = Static<typeof ListPrinterModelsResponseSchema>

export const ListPrintersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    printers: Type.Optional(
      Type.Array(PrinterSchema, {
        description:
          'List of printers. If `org_unit_id` was given in the request, then only printers visible for this OU will be returned. If `org_unit_id` was not given in the request, then all printers will be returned.',
      }),
    ),
  },
  { ref: 'ListPrintersResponse', description: 'Response for listing printers.' },
)

export type ListPrintersResponse = Static<typeof ListPrintersResponseSchema>

export const MemberSchema = Type.Object(
  {
    delivery_settings: Type.Optional(
      Type.String({
        description:
          'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    id: Type.Optional(
      Type.String({
        description:
          "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
        default: 'admin#directory#member',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Status of member (Immutable)' })),
    type: Type.Optional(Type.String({ description: 'The type of group member.' })),
  },
  {
    ref: 'Member',
    description:
      "A Google Groups member can be a user or another group. This member can be inside or outside of your account's domains. For more information about common group member tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-group-members).",
  },
)

export type Member = Static<typeof MemberSchema>

export const MembersSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({ description: 'Kind of resource this is.', default: 'admin#directory#members' }),
    ),
    members: Type.Optional(Type.Array(MemberSchema, { description: 'A list of member objects.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token used to access next page of this result.' }),
    ),
  },
  { ref: 'Members' },
)

export type Members = Static<typeof MembersSchema>

export const MembersHasMemberSchema = Type.Object(
  {
    isMember: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the given user is a member of the group. Membership can be direct or nested.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MembersHasMember',
    description: 'JSON template for Has Member response in Directory API.',
  },
)

export type MembersHasMember = Static<typeof MembersHasMemberSchema>

export const MobileDeviceSchema = Type.Object(
  {
    adbStatus: Type.Optional(
      Type.Boolean({
        description: 'Adb (USB debugging) enabled or disabled on device (Read-only)',
      }),
    ),
    applications: Type.Optional(
      Type.Array(
        Type.Object({
          displayName: Type.Optional(
            Type.String({
              description: "The application's display name. An example is `Browser`.",
            }),
          ),
          packageName: Type.Optional(
            Type.String({
              description: "The application's package name. An example is `com.android.browser`.",
            }),
          ),
          permission: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "The list of permissions of this application. These can be either a standard Android permission or one defined by the application, and are found in an application's [Android manifest](https://developer.android.com/guide/topics/manifest/uses-permission-element.html). Examples of a Calendar application's permissions are `READ_CALENDAR`, or `MANAGE_ACCOUNTS`.",
            }),
          ),
          versionCode: Type.Optional(
            Type.Integer({ description: "The application's version code. An example is `13`." }),
          ),
          versionName: Type.Optional(
            Type.String({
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
    basebandVersion: Type.Optional(Type.String({ description: "The device's baseband version." })),
    bootloaderVersion: Type.Optional(
      Type.String({ description: 'Mobile Device Bootloader version (Read-only)' }),
    ),
    brand: Type.Optional(Type.String({ description: 'Mobile Device Brand (Read-only)' })),
    buildNumber: Type.Optional(
      Type.String({ description: "The device's operating system build number." }),
    ),
    defaultLanguage: Type.Optional(
      Type.String({ description: 'The default locale used on the device.' }),
    ),
    developerOptionsStatus: Type.Optional(
      Type.Boolean({ description: 'Developer options enabled or disabled on device (Read-only)' }),
    ),
    deviceCompromisedStatus: Type.Optional(
      Type.String({ description: 'The compromised device status.' }),
    ),
    deviceId: Type.Optional(
      Type.String({
        description:
          'The serial number for a Google Sync mobile device. For Android and iOS devices, this is a software generated unique identifier.',
      }),
    ),
    devicePasswordStatus: Type.Optional(
      Type.String({ description: 'DevicePasswordStatus (Read-only)' }),
    ),
    email: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of the owner's email addresses. If your application needs the current list of user emails, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For additional information, see the [retrieve a user](/admin-sdk/directory/v1/guides/manage-users#get_user) method.",
      }),
    ),
    encryptionStatus: Type.Optional(
      Type.String({ description: 'Mobile Device Encryption Status (Read-only)' }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    firstSync: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time the device was first synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      }),
    ),
    hardware: Type.Optional(Type.String({ description: 'Mobile Device Hardware (Read-only)' })),
    hardwareId: Type.Optional(
      Type.String({
        description:
          'The IMEI/MEID unique identifier for Android hardware. It is not applicable to Google Sync devices. When adding an Android mobile device, this is an optional property. When updating one of these devices, this is a read-only property.',
      }),
    ),
    imei: Type.Optional(Type.String({ description: "The device's IMEI number." })),
    kernelVersion: Type.Optional(Type.String({ description: "The device's kernel version." })),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Mobiledevices resources, the value is `admin#directory#mobiledevice`.',
        default: 'admin#directory#mobiledevice',
      }),
    ),
    lastSync: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      }),
    ),
    managedAccountIsOnOwnerProfile: Type.Optional(
      Type.Boolean({
        description: 'Boolean indicating if this account is on owner/primary profile or not.',
      }),
    ),
    manufacturer: Type.Optional(
      Type.String({ description: 'Mobile Device manufacturer (Read-only)' }),
    ),
    meid: Type.Optional(Type.String({ description: "The device's MEID number." })),
    model: Type.Optional(
      Type.String({
        description:
          "The mobile device's model name, for example Nexus S. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile=devices#update_mobile_device).",
      }),
    ),
    name: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of the owner's user names. If your application needs the current list of device owner names, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For more information about retrieving mobile device user information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-users#get_user).",
      }),
    ),
    networkOperator: Type.Optional(
      Type.String({
        description: 'Mobile Device mobile or network operator (if available) (Read-only)',
      }),
    ),
    os: Type.Optional(
      Type.String({
        description:
          "The mobile device's operating system, for example IOS 4.3 or Android 2.3.5. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
      }),
    ),
    otherAccountsInfo: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of accounts added on device (Read-only)',
      }),
    ),
    privilege: Type.Optional(Type.String({ description: 'DMAgentPermission (Read-only)' })),
    releaseVersion: Type.Optional(
      Type.String({ description: 'Mobile Device release version version (Read-only)' }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description: 'The unique ID the API service uses to identify the mobile device.',
      }),
    ),
    securityPatchLevel: Type.Optional(
      Type.String({ description: 'Mobile Device Security patch level (Read-only)' }),
    ),
    serialNumber: Type.Optional(Type.String({ description: "The device's serial number." })),
    status: Type.Optional(Type.String({ description: "The device's status." })),
    supportsWorkProfile: Type.Optional(
      Type.Boolean({ description: 'Work profile supported on device (Read-only)' }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of mobile device.' })),
    unknownSourcesStatus: Type.Optional(
      Type.Boolean({ description: 'Unknown sources enabled or disabled on device (Read-only)' }),
    ),
    userAgent: Type.Optional(
      Type.String({
        description:
          "Gives information about the device such as `os` version. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
      }),
    ),
    wifiMacAddress: Type.Optional(
      Type.String({ description: "The device's MAC address on Wi-Fi networks." }),
    ),
  },
  {
    ref: 'MobileDevice',
    description:
      "Google Workspace Mobile Management includes Android, [Google Sync](https://support.google.com/a/answer/135937), and iOS devices. For more information about common group mobile device API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices.html).",
  },
)

export type MobileDevice = Static<typeof MobileDeviceSchema>

export const MobileDeviceActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({ description: 'The action to be performed on the device.' }),
    ),
  },
  { ref: 'MobileDeviceAction' },
)

export type MobileDeviceAction = Static<typeof MobileDeviceActionSchema>

export const MobileDevicesSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is.',
        default: 'admin#directory#mobiledevices',
      }),
    ),
    mobiledevices: Type.Optional(
      Type.Array(MobileDeviceSchema, { description: 'A list of Mobile Device objects.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token used to access next page of this result.' }),
    ),
  },
  { ref: 'MobileDevices' },
)

export type MobileDevices = Static<typeof MobileDevicesSchema>

export const OrgUnitSchema = Type.Object(
  {
    blockInheritance: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of the organizational unit.' }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
        default: 'admin#directory#orgUnit',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({ description: 'The unique ID of the organizational unit.' }),
    ),
    orgUnitPath: Type.Optional(
      Type.String({
        description:
          "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
      }),
    ),
    parentOrgUnitId: Type.Optional(
      Type.String({
        description:
          'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
      }),
    ),
    parentOrgUnitPath: Type.Optional(
      Type.String({
        description:
          "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
      }),
    ),
  },
  {
    ref: 'OrgUnit',
    description:
      "Managing your account's organizational units allows you to configure your users' access to services and custom settings. For more information about common organizational unit tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-org-units.html). The customer's organizational unit hierarchy is limited to 35 levels of depth.",
  },
)

export type OrgUnit = Static<typeof OrgUnitSchema>

export const OrgUnitsSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Org Unit resources, the type is `admin#directory#orgUnits`.',
        default: 'admin#directory#orgUnits',
      }),
    ),
    organizationUnits: Type.Optional(
      Type.Array(OrgUnitSchema, { description: 'A list of organizational unit objects.' }),
    ),
  },
  { ref: 'OrgUnits' },
)

export type OrgUnits = Static<typeof OrgUnitsSchema>

export const PrivilegeSchema = Type.Cyclic(
  {
    PrivilegeSchema: Type.Object({
      childPrivileges: Type.Optional(
        Type.Array(Type.Ref('PrivilegeSchema'), {
          description:
            'A list of child privileges. Privileges for a service form a tree. Each privilege can have a list of child privileges; this list is empty for a leaf privilege.',
        }),
      ),
      etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
      isOuScopable: Type.Optional(
        Type.Boolean({
          description: 'If the privilege can be restricted to an organization unit.',
        }),
      ),
      kind: Type.Optional(
        Type.String({
          description: 'The type of the API resource. This is always `admin#directory#privilege`.',
          default: 'admin#directory#privilege',
        }),
      ),
      privilegeName: Type.Optional(Type.String({ description: 'The name of the privilege.' })),
      serviceId: Type.Optional(
        Type.String({
          description:
            'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
        }),
      ),
      serviceName: Type.Optional(
        Type.String({ description: 'The name of the service this privilege is for.' }),
      ),
    }),
  },
  'PrivilegeSchema',
  { ref: 'Privilege' },
)

export type Privilege = Static<typeof PrivilegeSchema>

export const PrivilegesSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(
      Type.Array(PrivilegeSchema, { description: 'A list of Privilege resources.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the API resource. This is always `admin#directory#privileges`.',
        default: 'admin#directory#privileges',
      }),
    ),
  },
  { ref: 'Privileges' },
)

export type Privileges = Static<typeof PrivilegesSchema>

export const RoleSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    isSuperAdminRole: Type.Optional(
      Type.Boolean({ description: 'Returns `true` if the role is a super admin role.' }),
    ),
    isSystemRole: Type.Optional(
      Type.Boolean({ description: 'Returns `true` if this is a pre-defined system role.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the API resource. This is always `admin#directory#role`.',
        default: 'admin#directory#role',
      }),
    ),
    roleDescription: Type.Optional(
      Type.String({ description: 'A short description of the role.' }),
    ),
    roleId: Type.Optional(Type.String({ description: 'ID of the role.' })),
    roleName: Type.Optional(Type.String({ description: 'Name of the role.' })),
    rolePrivileges: Type.Optional(
      Type.Array(
        Type.Object({
          privilegeName: Type.Optional(Type.String({ description: 'The name of the privilege.' })),
          serviceId: Type.Optional(
            Type.String({
              description:
                'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
            }),
          ),
        }),
        { description: 'The set of privileges that are granted to this role.' },
      ),
    ),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const RoleAssignmentSchema = Type.Object(
  {
    assignedTo: Type.Optional(
      Type.String({
        description:
          'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
      }),
    ),
    assigneeType: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('group')], {
        description: 'Output only. The type of the assignee (`USER` or `GROUP`).',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. This is always `admin#directory#roleAssignment`.',
        default: 'admin#directory#roleAssignment',
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
      }),
    ),
    roleAssignmentId: Type.Optional(Type.String({ description: 'ID of this roleAssignment.' })),
    roleId: Type.Optional(Type.String({ description: 'The ID of the role that is assigned.' })),
    scopeType: Type.Optional(
      Type.String({ description: 'The scope in which this role is assigned.' }),
    ),
  },
  { ref: 'RoleAssignment', description: 'Defines an assignment of a role.' },
)

export type RoleAssignment = Static<typeof RoleAssignmentSchema>

export const RoleAssignmentsSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(
      Type.Array(RoleAssignmentSchema, { description: 'A list of RoleAssignment resources.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. This is always `admin#directory#roleAssignments`.',
        default: 'admin#directory#roleAssignments',
      }),
    ),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'RoleAssignments' },
)

export type RoleAssignments = Static<typeof RoleAssignmentsSchema>

export const RolesSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(Type.Array(RoleSchema, { description: 'A list of Role resources.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the API resource. This is always `admin#directory#roles`.',
        default: 'admin#directory#roles',
      }),
    ),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'Roles' },
)

export type Roles = Static<typeof RolesSchema>

export const SchemaFieldSpecSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display Name of the field.' })),
    etag: Type.Optional(Type.String({ description: 'The ETag of the field.' })),
    fieldId: Type.Optional(
      Type.String({ description: 'The unique identifier of the field (Read-only)' }),
    ),
    fieldName: Type.Optional(Type.String({ description: 'The name of the field.' })),
    fieldType: Type.Optional(Type.String({ description: 'The type of the field.' })),
    indexed: Type.Optional(
      Type.Boolean({
        description: 'Boolean specifying whether the field is indexed or not. Default: `true`.',
        default: true,
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is. For schema fields this is always `admin#directory#schema#fieldspec`.',
        default: 'admin#directory#schema#fieldspec',
      }),
    ),
    multiValued: Type.Optional(
      Type.Boolean({
        description:
          'A boolean specifying whether this is a multi-valued field or not. Default: `false`.',
      }),
    ),
    numericIndexingSpec: Type.Optional(
      Type.Object(
        {
          maxValue: Type.Optional(
            Type.Number({
              description:
                'Maximum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
            }),
          ),
          minValue: Type.Optional(
            Type.Number({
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
    readAccessType: Type.Optional(
      Type.String({
        description:
          'Specifies who can view values of this field. See [Retrieve users as a non-administrator](/admin-sdk/directory/v1/guides/manage-users#retrieve_users_non_admin) for more information. Note: It may take up to 24 hours for changes to this field to be reflected.',
        default: 'ALL_DOMAIN_USERS',
      }),
    ),
  },
  {
    ref: 'SchemaFieldSpec',
    description:
      'You can use schemas to add custom fields to user profiles. You can use these fields to store information such as the projects your users work on, their physical locations, their hire dates, or whatever else fits your business needs. For more information, see [Custom User Fields](/admin-sdk/directory/v1/guides/manage-schemas).',
  },
)

export type SchemaFieldSpec = Static<typeof SchemaFieldSpecSchema>

export const SchemaSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name for the schema.' })),
    etag: Type.Optional(Type.String({ description: 'The ETag of the resource.' })),
    fields: Type.Optional(
      Type.Array(SchemaFieldSpecSchema, { description: 'A list of fields in the schema.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Kind of resource this is.', default: 'admin#directory#schema' }),
    ),
    schemaId: Type.Optional(
      Type.String({ description: 'The unique identifier of the schema (Read-only)' }),
    ),
    schemaName: Type.Optional(
      Type.String({
        description:
          "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
      }),
    ),
  },
  {
    ref: 'Schema',
    description:
      'The type of API resource. For Schema resources, this is always `admin#directory#schema`.',
  },
)

export type Schema = Static<typeof SchemaSchema>

export const SchemasSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({ description: 'Kind of resource this is.', default: 'admin#directory#schemas' }),
    ),
    schemas: Type.Optional(
      Type.Array(SchemaSchema, { description: 'A list of UserSchema objects.' }),
    ),
  },
  {
    ref: 'Schemas',
    description: 'JSON response template for List Schema operation in Directory API.',
  },
)

export type Schemas = Static<typeof SchemasSchema>

export const TokenSchema = Type.Object(
  {
    anonymous: Type.Optional(
      Type.Boolean({
        description:
          'Whether the application is registered with Google. The value is `true` if the application has an anonymous Client ID.',
      }),
    ),
    clientId: Type.Optional(
      Type.String({ description: 'The Client ID of the application the token is issued to.' }),
    ),
    displayText: Type.Optional(
      Type.String({
        description: 'The displayable name of the application the token is issued to.',
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the API resource. This is always `admin#directory#token`.',
        default: 'admin#directory#token',
      }),
    ),
    nativeApp: Type.Optional(
      Type.Boolean({
        description:
          'Whether the token is issued to an installed application. The value is `true` if the application is installed to a desktop or mobile device.',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of authorization scopes the application is granted.',
      }),
    ),
    userKey: Type.Optional(
      Type.String({ description: 'The unique ID of the user that issued the token.' }),
    ),
  },
  { ref: 'Token', description: 'JSON template for token resource in Directory API.' },
)

export type Token = Static<typeof TokenSchema>

export const TokensSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(Type.Array(TokenSchema, { description: 'A list of Token resources.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the API resource. This is always `admin#directory#tokenList`.',
        default: 'admin#directory#tokenList',
      }),
    ),
  },
  {
    ref: 'Tokens',
    description: 'JSON response template for List tokens operation in Directory API.',
  },
)

export type Tokens = Static<typeof TokensSchema>

export const UserCustomPropertiesSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'UserCustomProperties',
  description:
    'JSON template for a set of custom properties (i.e. all fields in a particular schema)',
})

export type UserCustomProperties = Static<typeof UserCustomPropertiesSchema>

export const UserNameSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: "The user's display name. Limit: 256 characters." }),
    ),
    familyName: Type.Optional(
      Type.String({ description: "The user's last name. Required when creating a user account." }),
    ),
    fullName: Type.Optional(
      Type.String({
        description: "The user's full name formed by concatenating the first and last name values.",
      }),
    ),
    givenName: Type.Optional(
      Type.String({ description: "The user's first name. Required when creating a user account." }),
    ),
  },
  { ref: 'UserName' },
)

export type UserName = Static<typeof UserNameSchema>

export const UserSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Any({
        description:
          "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
      }),
    ),
    agreedToTerms: Type.Optional(
      Type.Boolean({
        description:
          'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
        readOnly: true,
      }),
    ),
    aliases: Type.Optional(
      Type.Array(Type.String(), {
        description: "Output only. The list of the user's alias email addresses.",
        readOnly: true,
      }),
    ),
    archived: Type.Optional(Type.Boolean({ description: 'Indicates if user is archived.' })),
    changePasswordAtNextLogin: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
      }),
    ),
    creationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's G Suite account creation time. (Read-only)",
        readOnly: true,
      }),
    ),
    customSchemas: Type.Optional(
      Type.Record(Type.String(), UserCustomPropertiesSchema, {
        description:
          "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
      }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
        readOnly: true,
      }),
    ),
    deletionTime: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    emails: Type.Optional(
      Type.Any({
        description:
          "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
      }),
    ),
    etag: Type.Optional(
      Type.String({ description: 'Output only. ETag of the resource.', readOnly: true }),
    ),
    externalIds: Type.Optional(
      Type.Any({
        description:
          'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
      }),
    ),
    gender: Type.Optional(
      Type.Any({
        description: "The user's gender. The maximum allowed data size for this field is 1KB.",
      }),
    ),
    hashFunction: Type.Optional(
      Type.String({
        description:
          'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
      }),
    ),
    ims: Type.Optional(
      Type.Any({
        description:
          "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
      }),
    ),
    includeInGlobalAddressList: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
      }),
    ),
    ipWhitelisted: Type.Optional(
      Type.Boolean({
        description:
          "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
      }),
    ),
    isAdmin: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
        readOnly: true,
      }),
    ),
    isDelegatedAdmin: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
        readOnly: true,
      }),
    ),
    isEnforcedIn2Sv: Type.Optional(
      Type.Boolean({
        description: 'Output only. Is 2-step verification enforced (Read-only)',
        readOnly: true,
      }),
    ),
    isEnrolledIn2Sv: Type.Optional(
      Type.Boolean({
        description: 'Output only. Is enrolled in 2-step verification (Read-only)',
        readOnly: true,
      }),
    ),
    isMailboxSetup: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
        readOnly: true,
      }),
    ),
    keywords: Type.Optional(
      Type.Any({
        description:
          "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
        readOnly: true,
        default: 'admin#directory#user',
      }),
    ),
    languages: Type.Optional(
      Type.Any({
        description: "The user's languages. The maximum allowed data size for this field is 1KB.",
      }),
    ),
    lastLoginTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's last login time. (Read-only)",
        readOnly: true,
      }),
    ),
    locations: Type.Optional(
      Type.Any({
        description: "The user's locations. The maximum allowed data size for this field is 10KB.",
      }),
    ),
    name: Type.Optional(UserNameSchema),
    nonEditableAliases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
        readOnly: true,
      }),
    ),
    notes: Type.Optional(Type.Any({ description: 'Notes for the user.' })),
    orgUnitPath: Type.Optional(
      Type.String({
        description:
          'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
      }),
    ),
    organizations: Type.Optional(
      Type.Any({
        description:
          'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
      }),
    ),
    password: Type.Optional(Type.String({ description: "User's password" })),
    phones: Type.Optional(
      Type.Any({
        description:
          "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
      }),
    ),
    posixAccounts: Type.Optional(
      Type.Any({
        description:
          'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
      }),
    ),
    primaryEmail: Type.Optional(
      Type.String({
        description:
          "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
      }),
    ),
    recoveryEmail: Type.Optional(Type.String({ description: 'Recovery email of the user.' })),
    recoveryPhone: Type.Optional(
      Type.String({
        description:
          'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
      }),
    ),
    relations: Type.Optional(
      Type.Any({
        description:
          "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
      }),
    ),
    sshPublicKeys: Type.Optional(Type.Any({ description: 'A list of SSH public keys.' })),
    suspended: Type.Optional(Type.Boolean({ description: 'Indicates if user is suspended.' })),
    suspensionReason: Type.Optional(
      Type.String({
        description:
          'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
        readOnly: true,
      }),
    ),
    thumbnailPhotoEtag: Type.Optional(
      Type.String({
        description: "Output only. ETag of the user's photo (Read-only)",
        readOnly: true,
      }),
    ),
    thumbnailPhotoUrl: Type.Optional(
      Type.String({
        description:
          "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
        readOnly: true,
      }),
    ),
    websites: Type.Optional(
      Type.Any({
        description: "The user's websites. The maximum allowed data size for this field is 2KB.",
      }),
    ),
  },
  {
    ref: 'User',
    description:
      "The Directory API allows you to create and manage your account's users, user aliases, and user Google profile photos. For more information about common tasks, see the [User Accounts Developer's Guide](/admin-sdk/directory/v1/guides/manage-users.html) and the [User Aliases Developer's Guide](/admin-sdk/directory/v1/guides/manage-user-aliases.html).",
  },
)

export type User = Static<typeof UserSchema>

export const UserAboutSchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description:
          'About entry can have a type which indicates the content type. It can either be plain or html. By default, notes contents are assumed to contain plain text.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'Actual value of notes.' })),
  },
  { ref: 'UserAbout', description: 'JSON template for About (notes) of a user in Directory API.' },
)

export type UserAbout = Static<typeof UserAboutSchema>

export const UserAddressSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'Country.' })),
    countryCode: Type.Optional(Type.String({ description: 'Country code.' })),
    customType: Type.Optional(Type.String({ description: 'Custom type.' })),
    extendedAddress: Type.Optional(Type.String({ description: 'Extended Address.' })),
    formatted: Type.Optional(Type.String({ description: 'Formatted address.' })),
    locality: Type.Optional(Type.String({ description: 'Locality.' })),
    poBox: Type.Optional(Type.String({ description: 'Other parts of address.' })),
    postalCode: Type.Optional(Type.String({ description: 'Postal code.' })),
    primary: Type.Optional(
      Type.Boolean({
        description:
          "If this is user's primary address. Only one entry could be marked as primary.",
      }),
    ),
    region: Type.Optional(Type.String({ description: 'Region.' })),
    sourceIsStructured: Type.Optional(
      Type.Boolean({
        description:
          'User supplied address was structured. Structured addresses are NOT supported at this time. You might be able to write structured addresses but any values will eventually be clobbered.',
      }),
    ),
    streetAddress: Type.Optional(Type.String({ description: 'Street.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Each entry can have a type which indicates standard values of that entry. For example address could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such type should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
  },
  { ref: 'UserAddress', description: 'JSON template for address.' },
)

export type UserAddress = Static<typeof UserAddressSchema>

export const UserAliasSchema = Type.Object(
  {
    alias: Type.Optional(Type.String({ description: 'The alias email address.' })),
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    id: Type.Optional(Type.String({ description: 'The unique ID for the user.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
      }),
    ),
    primaryEmail: Type.Optional(Type.String({ description: "The user's primary email address." })),
  },
  {
    ref: 'UserAlias',
    description: 'The Directory API manages aliases, which are alternative email addresses.',
  },
)

export type UserAlias = Static<typeof UserAliasSchema>

export const UserEmailSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Email id of the user.' })),
    customType: Type.Optional(Type.String({ description: 'Custom Type.' })),
    primary: Type.Optional(
      Type.Boolean({
        description: "If this is user's primary email. Only one entry could be marked as primary.",
      }),
    ),
    public_key_encryption_certificates: Type.Optional(
      Type.Object(
        {
          certificate: Type.Optional(
            Type.String({
              description:
                'X.509 encryption certificate in `PEM` format. Must only be an end-entity (leaf) certificate.',
            }),
          ),
          is_default: Type.Optional(
            Type.Boolean({
              description: 'Whether this is the default certificate for the given email address.',
            }),
          ),
          state: Type.Optional(
            Type.String({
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
    type: Type.Optional(
      Type.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example email could be of home, work etc. In addition to the standard type, an entry can have a custom type and can take any value Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
  },
  { ref: 'UserEmail', description: 'JSON template for an email.' },
)

export type UserEmail = Static<typeof UserEmailSchema>

export const UserExternalIdSchema = Type.Object(
  {
    customType: Type.Optional(Type.String({ description: 'Custom type.' })),
    type: Type.Optional(Type.String({ description: 'The type of the Id.' })),
    value: Type.Optional(Type.String({ description: 'The value of the id.' })),
  },
  { ref: 'UserExternalId', description: 'JSON template for an externalId entry.' },
)

export type UserExternalId = Static<typeof UserExternalIdSchema>

export const UserGenderSchema = Type.Object(
  {
    addressMeAs: Type.Optional(
      Type.String({
        description:
          'AddressMeAs. A human-readable string containing the proper way to refer to the profile owner by humans for example he/him/his or they/them/their.',
      }),
    ),
    customGender: Type.Optional(Type.String({ description: 'Custom gender.' })),
    type: Type.Optional(Type.String({ description: 'Gender.' })),
  },
  { ref: 'UserGender' },
)

export type UserGender = Static<typeof UserGenderSchema>

export const UserImSchema = Type.Object(
  {
    customProtocol: Type.Optional(Type.String({ description: 'Custom protocol.' })),
    customType: Type.Optional(Type.String({ description: 'Custom type.' })),
    im: Type.Optional(Type.String({ description: 'Instant messenger id.' })),
    primary: Type.Optional(
      Type.Boolean({
        description: "If this is user's primary im. Only one entry could be marked as primary.",
      }),
    ),
    protocol: Type.Optional(
      Type.String({
        description:
          'Protocol used in the instant messenger. It should be one of the values from ImProtocolTypes map. Similar to type it can take a CUSTOM value and specify the custom name in customProtocol field.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example instant messengers could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
  },
  { ref: 'UserIm', description: 'JSON template for instant messenger of an user.' },
)

export type UserIm = Static<typeof UserImSchema>

export const UserKeywordSchema = Type.Object(
  {
    customType: Type.Optional(Type.String({ description: 'Custom Type.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Each entry can have a type which indicates standard type of that entry. For example keyword could be of type occupation or outlook. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'Keyword.' })),
  },
  { ref: 'UserKeyword', description: 'JSON template for a keyword entry.' },
)

export type UserKeyword = Static<typeof UserKeywordSchema>

export const UserLanguageSchema = Type.Object(
  {
    customLanguage: Type.Optional(
      Type.String({
        description:
          "Other language. User can provide their own language name if there is no corresponding ISO 639 language code. If this is set, `languageCode` can't be set.",
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          "ISO 639 string representation of a language. See [Language Codes](/admin-sdk/directory/v1/languages) for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. Illegal values cause `SchemaException`. If this is set, `customLanguage` can't be set.",
      }),
    ),
    preference: Type.Optional(
      Type.String({
        description:
          "Optional. If present, controls whether the specified `languageCode` is the user's preferred language. If `customLanguage` is set, this can't be set. Allowed values are `preferred` and `not_preferred`.",
      }),
    ),
  },
  { ref: 'UserLanguage', description: 'JSON template for a language entry.' },
)

export type UserLanguage = Static<typeof UserLanguageSchema>

export const UserLocationSchema = Type.Object(
  {
    area: Type.Optional(
      Type.String({
        description:
          "Textual location. This is most useful for display purposes to concisely describe the location. For example 'Mountain View, CA', 'Near Seattle', 'US-NYC-9TH 9A209A.''",
      }),
    ),
    buildingId: Type.Optional(Type.String({ description: 'Building Identifier.' })),
    customType: Type.Optional(Type.String({ description: 'Custom Type.' })),
    deskCode: Type.Optional(
      Type.String({ description: 'Most specific textual code of individual desk location.' }),
    ),
    floorName: Type.Optional(Type.String({ description: 'Floor name/number.' })),
    floorSection: Type.Optional(
      Type.String({
        description:
          "Floor section. More specific location within the floor. For example if a floor is divided into sections 'A', 'B' and 'C' this field would identify one of those values.",
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          "Each entry can have a type which indicates standard types of that entry. For example location could be of types default and desk. In addition to standard type an entry can have a custom type and can give it any name. Such types should have 'custom' as type and also have a customType value.",
      }),
    ),
  },
  { ref: 'UserLocation', description: 'JSON template for a location entry.' },
)

export type UserLocation = Static<typeof UserLocationSchema>

export const UserMakeAdminSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Boolean({ description: 'Indicates the administrator status of the user.' }),
    ),
  },
  { ref: 'UserMakeAdmin' },
)

export type UserMakeAdmin = Static<typeof UserMakeAdminSchema>

export const UserOrganizationSchema = Type.Object(
  {
    costCenter: Type.Optional(
      Type.String({ description: 'The cost center of the users department.' }),
    ),
    customType: Type.Optional(Type.String({ description: 'Custom type.' })),
    department: Type.Optional(Type.String({ description: 'Department within the organization.' })),
    description: Type.Optional(Type.String({ description: 'Description of the organization.' })),
    domain: Type.Optional(
      Type.String({ description: 'The domain to which the organization belongs to.' }),
    ),
    fullTimeEquivalent: Type.Optional(
      Type.Integer({
        description:
          'The full-time equivalent millipercent within the organization (100000 = 100%).',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'Location of the organization. This need not be fully qualified address.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the organization' })),
    primary: Type.Optional(Type.Boolean({ description: "If it user's primary organization." })),
    symbol: Type.Optional(Type.String({ description: 'Symbol of the organization.' })),
    title: Type.Optional(
      Type.String({ description: 'Title (designation) of the user in the organization.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example organization could be of school work etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a CustomType value.',
      }),
    ),
  },
  { ref: 'UserOrganization', description: 'JSON template for an organization entry.' },
)

export type UserOrganization = Static<typeof UserOrganizationSchema>

export const UserPhoneSchema = Type.Object(
  {
    customType: Type.Optional(Type.String({ description: 'Custom Type.' })),
    primary: Type.Optional(
      Type.Boolean({ description: "If this is user's primary phone or not." }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example phone could be of home_fax work mobile etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'Phone number.' })),
  },
  { ref: 'UserPhone', description: 'JSON template for a phone entry.' },
)

export type UserPhone = Static<typeof UserPhoneSchema>

export const UserPhotoSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    height: Type.Optional(Type.Integer({ description: 'Height of the photo in pixels.' })),
    id: Type.Optional(
      Type.String({ description: 'The ID the API uses to uniquely identify the user.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
        default: 'admin#directory#user#photo',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
      }),
    ),
    photoData: Type.Optional(
      Type.String({
        description:
          "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
      }),
    ),
    primaryEmail: Type.Optional(Type.String({ description: "The user's primary email address." })),
    width: Type.Optional(Type.Integer({ description: 'Width of the photo in pixels.' })),
  },
  { ref: 'UserPhoto' },
)

export type UserPhoto = Static<typeof UserPhotoSchema>

export const UserPosixAccountSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'A POSIX account field identifier.' })),
    gecos: Type.Optional(
      Type.String({ description: 'The GECOS (user information) for this account.' }),
    ),
    gid: Type.Optional(Type.String({ description: 'The default group ID.' })),
    homeDirectory: Type.Optional(
      Type.String({ description: 'The path to the home directory for this account.' }),
    ),
    operatingSystemType: Type.Optional(
      Type.String({ description: 'The operating system type for this account.' }),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: "If this is user's primary account within the SystemId." }),
    ),
    shell: Type.Optional(
      Type.String({ description: 'The path to the login shell for this account.' }),
    ),
    systemId: Type.Optional(
      Type.String({ description: 'System identifier for which account Username or Uid apply to.' }),
    ),
    uid: Type.Optional(Type.String({ description: 'The POSIX compliant user ID.' })),
    username: Type.Optional(Type.String({ description: 'The username of the account.' })),
  },
  { ref: 'UserPosixAccount', description: 'JSON template for a POSIX account entry.' },
)

export type UserPosixAccount = Static<typeof UserPosixAccountSchema>

export const UserRelationSchema = Type.Object(
  {
    customType: Type.Optional(Type.String({ description: 'Custom Type.' })),
    type: Type.Optional(
      Type.String({
        description:
          'The relation of the user. Some of the possible values are mother father sister brother manager assistant partner.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The name of the relation.' })),
  },
  { ref: 'UserRelation', description: 'JSON template for a relation entry.' },
)

export type UserRelation = Static<typeof UserRelationSchema>

export const UserSshPublicKeySchema = Type.Object(
  {
    expirationTimeUsec: Type.Optional(
      Type.String({ description: 'An expiration time in microseconds since epoch.' }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description: 'A SHA-256 fingerprint of the SSH public key. (Read-only)',
        readOnly: true,
      }),
    ),
    key: Type.Optional(Type.String({ description: 'An SSH public key.' })),
  },
  { ref: 'UserSshPublicKey', description: 'JSON template for a POSIX account entry.' },
)

export type UserSshPublicKey = Static<typeof UserSshPublicKeySchema>

export const UserUndeleteSchema = Type.Object(
  { orgUnitPath: Type.Optional(Type.String({ description: 'OrgUnit of User' })) },
  { ref: 'UserUndelete' },
)

export type UserUndelete = Static<typeof UserUndeleteSchema>

export const UserWebsiteSchema = Type.Object(
  {
    customType: Type.Optional(Type.String({ description: 'Custom Type.' })),
    primary: Type.Optional(
      Type.Boolean({ description: "If this is user's primary website or not." }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example website could be of home work blog etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'Website.' })),
  },
  { ref: 'UserWebsite', description: 'JSON template for a website entry.' },
)

export type UserWebsite = Static<typeof UserWebsiteSchema>

export const UsersSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({ description: 'Kind of resource this is.', default: 'admin#directory#users' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token used to access next page of this result.' }),
    ),
    trigger_event: Type.Optional(
      Type.String({
        description: 'Event that triggered this response (only used in case of Push Response)',
      }),
    ),
    users: Type.Optional(Type.Array(UserSchema, { description: 'A list of user objects.' })),
  },
  { ref: 'Users' },
)

export type Users = Static<typeof UsersSchema>

export const VerificationCodeSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The type of the resource. This is always `admin#directory#verificationCode`.',
        default: 'admin#directory#verificationCode',
      }),
    ),
    userId: Type.Optional(Type.String({ description: 'The obfuscated unique ID of the user.' })),
    verificationCode: Type.Optional(
      Type.String({
        description:
          'A current verification code for the user. Invalidated or used verification codes are not returned as part of the result.',
      }),
    ),
  },
  {
    ref: 'VerificationCode',
    description:
      'The Directory API allows you to view, generate, and invalidate backup verification codes for a user.',
  },
)

export type VerificationCode = Static<typeof VerificationCodeSchema>

export const VerificationCodesSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(
      Type.Array(VerificationCodeSchema, { description: 'A list of verification code resources.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The type of the resource. This is always `admin#directory#verificationCodesList`.',
        default: 'admin#directory#verificationCodesList',
      }),
    ),
  },
  {
    ref: 'VerificationCodes',
    description: 'JSON response template for list verification codes operation in Directory API.',
  },
)

export type VerificationCodes = Static<typeof VerificationCodesSchema>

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
