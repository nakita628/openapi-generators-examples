import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AliasSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  etag: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('admin#directory#alias'))),
  primaryEmail: Schema.optionalKey(Schema.String),
}).annotate({ description: 'JSON template for Alias object in Directory API.' })

export type Alias = Schema.Schema.Type<typeof AliasSchema>

export const AliasesSchema = Schema.Struct({
  aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  etag: Schema.optionalKey(Schema.String),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('admin#directory#aliases'))),
}).annotate({ description: 'JSON response template to list aliases in Directory API.' })

export type Aliases = Schema.Schema.Type<typeof AliasesSchema>

export const AspSchema = Schema.Struct({
  codeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The unique ID of the ASP.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the ASP was created. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the ASP.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#asp')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#asp`.',
  }),
  lastTimeUsed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the ASP was last used. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the application that the user, represented by their `userId`, entered when the ASP was created.',
    }),
  ),
  userKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the user who issued the ASP.' }),
  ),
}).annotate({
  description:
    'An application-specific password (ASP) is used with applications that do not accept a verification code when logging into the application on certain devices. The ASP access code is used instead of the login and password you commonly use when accessing an application through a browser. For more information about ASPs and how to create one, see the [help center](https://support.google.com/a/answer/2537800#asp).',
})

export type Asp = Schema.Schema.Type<typeof AspSchema>

export const AspsSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(AspSchema).annotate({ description: 'A list of ASP resources.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#aspList')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#aspList`.',
  }),
})

export type Asps = Schema.Schema.Type<typeof AspsSchema>

export const AuxiliaryMessageSchema = Schema.Struct({
  auxiliaryMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human readable message in English. Example: "Given printer is invalid or no longer supported."',
    }),
  ),
  fieldMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'Field that this message concerns.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals([
      'SEVERITY_UNSPECIFIED',
      'SEVERITY_INFO',
      'SEVERITY_WARNING',
      'SEVERITY_ERROR',
    ]).annotate({ description: 'Message severity' }),
  ),
}).annotate({
  description:
    'Auxiliary message about issues with printers or settings. Example: {message_type:AUXILIARY_MESSAGE_WARNING, field_mask:make_and_model, message:"Given printer is invalid or no longer supported."}',
})

export type AuxiliaryMessage = Schema.Schema.Type<typeof AuxiliaryMessageSchema>

export const BatchChangeChromeOsDeviceStatusRequestSchema = Schema.Struct({
  changeChromeOsDeviceStatusAction: Schema.optionalKey(
    Schema.Literals([
      'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED',
      'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION',
      'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE',
      'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE',
    ]).annotate({
      description:
        'Required. The action to take on the ChromeOS device in order to change its status.',
    }),
  ),
  deprovisionReason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
    }),
  ),
  deviceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
    }),
  ),
}).annotate({ description: 'A request for changing the status of a batch of ChromeOS devices.' })

export type BatchChangeChromeOsDeviceStatusRequest = Schema.Schema.Type<
  typeof BatchChangeChromeOsDeviceStatusRequestSchema
>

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

export const ChangeChromeOsDeviceStatusSucceededSchema = Schema.Struct({}).annotate({
  description: 'Response for a successful ChromeOS device status change.',
})

export type ChangeChromeOsDeviceStatusSucceeded = Schema.Schema.Type<
  typeof ChangeChromeOsDeviceStatusSucceededSchema
>

export const ChangeChromeOsDeviceStatusResultSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the ChromeOS device.' }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({ description: 'The error result of the operation in case of failure.' }),
  ),
  response: Schema.optionalKey(
    ChangeChromeOsDeviceStatusSucceededSchema.annotate({
      description: 'The device could change its status successfully.',
    }),
  ),
}).annotate({ description: 'The result of a single ChromeOS device for a Change state operation.' })

export type ChangeChromeOsDeviceStatusResult = Schema.Schema.Type<
  typeof ChangeChromeOsDeviceStatusResultSchema
>

export const BatchChangeChromeOsDeviceStatusResponseSchema = Schema.Struct({
  changeChromeOsDeviceStatusResults: Schema.optionalKey(
    Schema.Array(ChangeChromeOsDeviceStatusResultSchema).annotate({
      description: 'The results for each of the ChromeOS devices provided in the request.',
    }),
  ),
}).annotate({ description: 'The response of changing the status of a batch of ChromeOS devices.' })

export type BatchChangeChromeOsDeviceStatusResponse = Schema.Schema.Type<
  typeof BatchChangeChromeOsDeviceStatusResponseSchema
>

export const PrintServerSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the print server was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Editable. Description of the print server (as shown in the Admin console).',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Editable. Display name of the print server (as shown in the Admin console).',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. ID of the print server. Leave empty when creating.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
    }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Editable. Print server URI.' })),
}).annotate({ description: 'Configuration for a print server.' })

export type PrintServer = Schema.Schema.Type<typeof PrintServerSchema>

export const CreatePrintServerRequestSchema = Schema.Struct({
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The [unique ID](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers) of the customer's Google Workspace account. Format: `customers/{id}`",
    }),
  ),
  printServer: Schema.optionalKey(
    PrintServerSchema.annotate({
      description:
        'Required. A print server to create. If you want to place the print server under a specific organizational unit (OU), then populate the `org_unit_id`. Otherwise the print server is created under the root OU. The `org_unit_id` can be retrieved using the [Directory API](https://developers.google.com/admin-sdk/directory/v1/guides/manage-org-units).',
    }),
  ),
}).annotate({ description: 'Request for adding a new print server.' })

export type CreatePrintServerRequest = Schema.Schema.Type<typeof CreatePrintServerRequestSchema>

export const BatchCreatePrintServersRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreatePrintServerRequestSchema).annotate({
      description:
        'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
    }),
  ),
}).annotate({ description: 'Request to add multiple new print servers in a batch.' })

export type BatchCreatePrintServersRequest = Schema.Schema.Type<
  typeof BatchCreatePrintServersRequestSchema
>

export const PrintServerFailureInfoSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Canonical code for why the update failed to apply.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Failure reason message.' }),
  ),
  printServer: Schema.optionalKey(
    PrintServerSchema.annotate({ description: 'Failed print server.' }),
  ),
  printServerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of a failed print server.' }),
  ),
}).annotate({ description: 'Info about failures' })

export type PrintServerFailureInfo = Schema.Schema.Type<typeof PrintServerFailureInfoSchema>

export const BatchCreatePrintServersResponseSchema = Schema.Struct({
  failures: Schema.optionalKey(
    Schema.Array(PrintServerFailureInfoSchema).annotate({
      description:
        'A list of create failures. `PrintServer` IDs are not populated, as print servers were not created.',
    }),
  ),
  printServers: Schema.optionalKey(
    Schema.Array(PrintServerSchema).annotate({
      description: 'A list of successfully created print servers with their IDs populated.',
    }),
  ),
})

export type BatchCreatePrintServersResponse = Schema.Schema.Type<
  typeof BatchCreatePrintServersResponseSchema
>

export const PrinterSchema = Schema.Struct({
  auxiliaryMessages: Schema.optionalKey(
    Schema.Array(AuxiliaryMessageSchema).annotate({
      description:
        'Output only. Auxiliary messages about issues with the printer configuration if any.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when printer was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Editable. Description of printer.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Editable. Name of printer.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the printer. (During printer creation leave empty)',
    }),
  ),
  makeAndModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Organization Unit that owns this printer (Only can be set during Printer creation)',
    }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Editable. Printer URI.' })),
  useDriverlessConfig: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
    }),
  ),
}).annotate({ description: 'Printer configuration.' })

export type Printer = Schema.Schema.Type<typeof PrinterSchema>

export const CreatePrinterRequestSchema = Schema.Struct({
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the customer. Format: customers/{customer_id}',
    }),
  ),
  printer: Schema.optionalKey(
    PrinterSchema.annotate({
      description:
        'Required. A printer to create. If you want to place the printer under particular OU then populate printer.org_unit_id filed. Otherwise the printer will be placed under root OU.',
    }),
  ),
}).annotate({ description: 'Request for adding a new printer.' })

export type CreatePrinterRequest = Schema.Schema.Type<typeof CreatePrinterRequestSchema>

export const BatchCreatePrintersRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreatePrinterRequestSchema).annotate({
      description: 'A list of Printers to be created. Max 50 at a time.',
    }),
  ),
}).annotate({ description: 'Request for adding new printers in batch.' })

export type BatchCreatePrintersRequest = Schema.Schema.Type<typeof BatchCreatePrintersRequestSchema>

export const FailureInfoSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Canonical code for why the update failed to apply.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Failure reason message.' }),
  ),
  printer: Schema.optionalKey(PrinterSchema.annotate({ description: 'Failed printer.' })),
  printerId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of a failed printer.' })),
}).annotate({ description: 'Info about failures' })

export type FailureInfo = Schema.Schema.Type<typeof FailureInfoSchema>

export const BatchCreatePrintersResponseSchema = Schema.Struct({
  failures: Schema.optionalKey(
    Schema.Array(FailureInfoSchema).annotate({
      description:
        'A list of create failures. Printer IDs are not populated, as printer were not created.',
    }),
  ),
  printers: Schema.optionalKey(
    Schema.Array(PrinterSchema).annotate({
      description: 'A list of successfully created printers with their IDs populated.',
    }),
  ),
}).annotate({ description: 'Response for adding new printers in batch.' })

export type BatchCreatePrintersResponse = Schema.Schema.Type<
  typeof BatchCreatePrintersResponseSchema
>

export const BatchDeletePrintServersRequestSchema = Schema.Struct({
  printServerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of print server IDs that should be deleted (max `100` per batch).',
    }),
  ),
}).annotate({ description: 'Request to delete multiple existing print servers in a batch.' })

export type BatchDeletePrintServersRequest = Schema.Schema.Type<
  typeof BatchDeletePrintServersRequestSchema
>

export const BatchDeletePrintServersResponseSchema = Schema.Struct({
  failedPrintServers: Schema.optionalKey(
    Schema.Array(PrintServerFailureInfoSchema).annotate({
      description: 'A list of update failures.',
    }),
  ),
  printServerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of print server IDs that were successfully deleted.',
    }),
  ),
})

export type BatchDeletePrintServersResponse = Schema.Schema.Type<
  typeof BatchDeletePrintServersResponseSchema
>

export const BatchDeletePrintersRequestSchema = Schema.Struct({
  printerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of Printer.id that should be deleted. Max 100 at a time.',
    }),
  ),
}).annotate({ description: 'Request for deleting existing printers in batch.' })

export type BatchDeletePrintersRequest = Schema.Schema.Type<typeof BatchDeletePrintersRequestSchema>

export const BatchDeletePrintersResponseSchema = Schema.Struct({
  failedPrinters: Schema.optionalKey(
    Schema.Array(FailureInfoSchema).annotate({ description: 'A list of update failures.' }),
  ),
  printerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of Printer.id that were successfully deleted.',
    }),
  ),
}).annotate({ description: 'Response for deleting existing printers in batch.' })

export type BatchDeletePrintersResponse = Schema.Schema.Type<
  typeof BatchDeletePrintersResponseSchema
>

export const BuildingAddressSchema = Schema.Struct({
  addressLines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Unstructured address lines describing the lower levels of an address.',
    }),
  ),
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Highest administrative subdivision which is used for postal addresses of a country or region.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. BCP-47 language code of the contents of this address (if known).',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use addressLines.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Postal code of the address.' }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. CLDR region code of the country/region of the address.',
    }),
  ),
  sublocality: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Sublocality of the address.' }),
  ),
}).annotate({ description: 'Public API: Resources.buildings' })

export type BuildingAddress = Schema.Schema.Type<typeof BuildingAddressSchema>

export const BuildingCoordinatesSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude in decimal degrees.' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude in decimal degrees.' }),
  ),
}).annotate({ description: 'Public API: Resources.buildings' })

export type BuildingCoordinates = Schema.Schema.Type<typeof BuildingCoordinatesSchema>

export const BuildingSchema = Schema.Struct({
  address: Schema.optionalKey(
    BuildingAddressSchema.annotate({
      description:
        'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
    }),
  ),
  buildingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the building. The maximum length is 100 characters.',
    }),
  ),
  buildingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
    }),
  ),
  coordinates: Schema.optionalKey(
    BuildingCoordinatesSchema.annotate({
      description:
        'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief description of the building. For example, "Chelsea Market".',
    }),
  ),
  etags: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  floorNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#resources#buildings#Building')),
  ).annotate({ description: 'Kind of resource this is.' }),
}).annotate({ description: 'Public API: Resources.buildings' })

export type Building = Schema.Schema.Type<typeof BuildingSchema>

export const BuildingsSchema = Schema.Struct({
  buildings: Schema.optionalKey(
    Schema.Array(BuildingSchema).annotate({
      description: 'The Buildings in this page of results.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#resources#buildings#buildingsList')),
  ).annotate({ description: 'Kind of resource this is.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'Public API: Resources.buildings' })

export type Buildings = Schema.Schema.Type<typeof BuildingsSchema>

export const CalendarResourceSchema = Schema.Struct({
  buildingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for the building a resource is located in.' }),
  ),
  capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Capacity of a resource, number of seats in a room.',
    }),
  ),
  etags: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  featureInstances: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Instances of features for the calendar resource.' }),
  ),
  floorName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the floor a resource is located on.' }),
  ),
  floorSection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the section within a floor a resource is located in.',
    }),
  ),
  generatedResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('admin#directory#resources#calendars#CalendarResource'),
    ),
  ).annotate({
    description:
      'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
  }),
  resourceCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
    }),
  ),
  resourceDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the resource, visible only to admins.' }),
  ),
  resourceEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID for the calendar resource.' }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the calendar resource. For example, "Training Room 1A".',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the calendar resource, intended for non-room resources.',
    }),
  ),
  userVisibleDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the resource, visible to users and admins.',
    }),
  ),
}).annotate({ description: 'Public API: Resources.calendars' })

export type CalendarResource = Schema.Schema.Type<typeof CalendarResourceSchema>

export const CalendarResourcesSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(CalendarResourceSchema).annotate({
      description: 'The CalendarResources in this page of results.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('admin#directory#resources#calendars#calendarResourcesList'),
    ),
  ).annotate({
    description:
      'Identifies this as a collection of CalendarResources. This is always `admin#directory#resources#calendars#calendarResourcesList`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'Public API: Resources.calendars' })

export type CalendarResources = Schema.Schema.Type<typeof CalendarResourcesSchema>

export const ChannelSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address where notifications are delivered for this channel.',
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID or similar unique string that identifies this channel.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('api#channel'))).annotate({
    description:
      'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
  }),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value to indicate whether payload is wanted. Optional.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A version-specific identifier for the watched resource.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of delivery mechanism used for this channel.',
    }),
  ),
}).annotate({ description: 'An notification channel used to watch for resource changes.' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const OsUpdateStatusSchema = Schema.Struct({
  rebootTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date and time of the last reboot.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'updateStateUnspecified',
      'updateStateNotStarted',
      'updateStateDownloadInProgress',
      'updateStateNeedReboot',
    ]).annotate({ description: 'The update state of an OS update.' }),
  ),
  targetKioskAppVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'New required platform version from the pending updated kiosk app.',
    }),
  ),
  targetOsVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'New platform version of the OS image being downloaded and applied. It is only set when update status is UPDATE_STATUS_DOWNLOAD_IN_PROGRESS or UPDATE_STATUS_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for UPDATE_STATUS_NEED_REBOOT for some edge cases, e.g. update engine is restarted without a reboot.',
    }),
  ),
  updateCheckTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date and time of the last update check.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date and time of the last successful OS update.' }),
  ),
}).annotate({ description: 'Contains information regarding the current OS update status.' })

export type OsUpdateStatus = Schema.Schema.Type<typeof OsUpdateStatusSchema>

export const ChromeOsDeviceSchema = Schema.Struct({
  activeTimeRanges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        activeTime: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Duration of usage in milliseconds.',
          }),
        ),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'Date of usage' }),
        ),
      }),
    ).annotate({ description: 'A list of active time ranges (Read-only).' }),
  ),
  annotatedAssetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The asset identifier as noted by an administrator or specified during enrollment.',
    }),
  ),
  annotatedLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
    }),
  ),
  annotatedUser: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
    }),
  ),
  autoUpdateExpiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
    }),
  ),
  bootMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
    }),
  ),
  cpuInfo: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        architecture: Schema.optionalKey(
          Schema.String.annotate({ description: 'The CPU architecture.' }),
        ),
        logicalCpus: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              cStates: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the state.' }),
                    ),
                    sessionDuration: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Time spent in the state since the last reboot.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                  }),
                ).annotate({
                  description:
                    'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                }),
              ),
              currentScalingFrequencyKhz: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Current frequency the CPU is running at.',
                }),
              ),
              idleDuration: Schema.optionalKey(
                Schema.String.annotate({ description: 'Idle time since last boot.' }),
              ),
              maxScalingFrequencyKhz: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Maximum frequency the CPU is allowed to run at, by policy.',
                }),
              ),
            }).annotate({ description: 'Status of a single logical CPU.' }),
          ).annotate({ description: 'Information for the Logical CPUs' }),
        ),
        maxClockSpeedKhz: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The max CPU clock speed in kHz.',
          }),
        ),
        model: Schema.optionalKey(Schema.String.annotate({ description: 'The CPU model name.' })),
      }).annotate({ description: 'CPU specs for a CPU.' }),
    ).annotate({ description: 'Information regarding CPU specs in the device.' }),
  ),
  cpuStatusReports: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cpuTemperatureInfo: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              label: Schema.optionalKey(Schema.String.annotate({ description: 'CPU label' })),
              temperature: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Temperature in Celsius degrees.',
                }),
              ),
            }),
          ).annotate({ description: 'A list of CPU temperature samples.' }),
        ),
        cpuUtilizationPercentageInfo: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt32())),
        ),
        reportTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date and time the report was received.' }),
        ),
      }),
    ).annotate({ description: 'Reports of CPU utilization and temperature (Read-only)' }),
  ),
  deprovisionReason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '(Read-only) Deprovision reason.' }),
  ),
  deviceFiles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        createTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date and time the file was created' }),
        ),
        downloadUrl: Schema.optionalKey(
          Schema.String.annotate({ description: 'File download URL' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'File name' })),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'File type' })),
      }),
    ).annotate({ description: 'A list of device files to download (Read-only)' }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the Chrome device.' }),
  ),
  deviceLicenseType: Schema.optionalKey(
    Schema.Literals([
      'deviceLicenseTypeUnspecified',
      'enterprise',
      'enterpriseUpgrade',
      'educationUpgrade',
      'education',
      'kioskUpgrade',
    ]).annotate({ description: 'Output only. Device license type.', readOnly: true }),
  ),
  diskVolumeReports: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        volumeInfo: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              storageFree: Schema.optionalKey(
                Schema.String.annotate({ description: 'Free disk space [in bytes]' }),
              ),
              storageTotal: Schema.optionalKey(
                Schema.String.annotate({ description: 'Total disk space [in bytes]' }),
              ),
              volumeId: Schema.optionalKey(Schema.String.annotate({ description: 'Volume id' })),
            }),
          ).annotate({ description: 'Disk volumes' }),
        ),
      }),
    ).annotate({
      description: 'Reports of disk space and other info about mounted/connected volumes.',
    }),
  ),
  dockMacAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  ethernetMacAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The device's MAC address on the ethernet network interface.",
    }),
  ),
  ethernetMacAddress0: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
    }),
  ),
  firmwareVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "The Chrome device's firmware version." }),
  ),
  firstEnrollmentTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date and time for the first time the device was enrolled.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#chromeosdevice')),
  ).annotate({
    description:
      'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
  }),
  lastDeprovisionTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: '(Read-only) Date and time for the last deprovision of the device.',
    }),
  ),
  lastEnrollmentTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time the device was last enrolled (Read-only)' }),
  ),
  lastKnownNetwork: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ipAddress: Schema.optionalKey(Schema.String.annotate({ description: 'The IP address.' })),
        wanIpAddress: Schema.optionalKey(
          Schema.String.annotate({ description: 'The WAN IP address.' }),
        ),
      }).annotate({ description: 'Information for an ip address.' }),
    ).annotate({ description: 'Contains last known network (Read-only)' }),
  ),
  lastSync: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
    }),
  ),
  macAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
    }),
  ),
  manufactureDate: Schema.optionalKey(
    Schema.String.annotate({
      description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
    }),
  ),
  meid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device's model information. If the device does not have this information, this property is not included in the response.",
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
    }),
  ),
  orderNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device's order number. Only devices directly purchased from Google have an order number.",
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
    }),
  ),
  orgUnitPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
    }),
  ),
  osUpdateStatus: Schema.optionalKey(
    OsUpdateStatusSchema.annotate({ description: 'The status of the OS updates for the device.' }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "The Chrome device's operating system version." }),
  ),
  platformVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "The Chrome device's platform version." }),
  ),
  recentUsers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
          }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the user.' })),
      }).annotate({
        description: 'A list of recent device users, in descending order, by last login time.',
      }),
    ).annotate({
      description: 'A list of recent device users, in descending order, by last login time.',
    }),
  ),
  screenshotFiles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        createTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date and time the file was created' }),
        ),
        downloadUrl: Schema.optionalKey(
          Schema.String.annotate({ description: 'File download URL' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'File name' })),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'File type' })),
      }),
    ).annotate({
      description:
        'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'The status of the device.' })),
  supportEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Final date the device will be supported (Read-only)' }),
  ),
  systemRamFreeReports: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        reportTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date and time the report was received.' }),
        ),
        systemRamFreeInfo: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ).annotate({ description: 'Reports of amounts of available RAM memory (Read-only)' }),
  ),
  systemRamTotal: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total RAM on the device [in bytes] (Read-only)' }),
  ),
  tpmVersionInfo: Schema.optionalKey(
    Schema.Struct({
      family: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
        }),
      ),
      firmwareVersion: Schema.optionalKey(
        Schema.String.annotate({ description: 'TPM firmware version.' }),
      ),
      manufacturer: Schema.optionalKey(
        Schema.String.annotate({ description: 'TPM manufacturer code.' }),
      ),
      specLevel: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
        }),
      ),
      tpmModel: Schema.optionalKey(Schema.String.annotate({ description: 'TPM model number.' })),
      vendorSpecific: Schema.optionalKey(
        Schema.String.annotate({ description: 'Vendor-specific information such as Vendor ID.' }),
      ),
    }).annotate({ description: 'Trusted Platform Module (TPM) (Read-only)' }),
  ),
  willAutoRenew: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
    }),
  ),
}).annotate({
  description:
    "Google Chrome devices run on the [Chrome OS](https://support.google.com/chromeos). For more information about common API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices).",
})

export type ChromeOsDevice = Schema.Schema.Type<typeof ChromeOsDeviceSchema>

export const ChromeOsDeviceActionSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Action to be taken on the Chrome OS device.' }),
  ),
  deprovisionReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
    }),
  ),
}).annotate({ description: 'Data about an update to the status of a Chrome OS device.' })

export type ChromeOsDeviceAction = Schema.Schema.Type<typeof ChromeOsDeviceActionSchema>

export const ChromeOsDevicesSchema = Schema.Struct({
  chromeosdevices: Schema.optionalKey(
    Schema.Array(ChromeOsDeviceSchema).annotate({
      description: 'A list of Chrome OS Device objects.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#chromeosdevices')),
  ).annotate({ description: 'Kind of resource this is.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Token used to access the next page of this result. To access the next page, use this token's value in the `pageToken` query string of this request.",
    }),
  ),
})

export type ChromeOsDevices = Schema.Schema.Type<typeof ChromeOsDevicesSchema>

export const ChromeOsMoveDevicesToOuSchema = Schema.Struct({
  deviceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Chrome OS devices to be moved to OU' }),
  ),
})

export type ChromeOsMoveDevicesToOu = Schema.Schema.Type<typeof ChromeOsMoveDevicesToOuSchema>

export const CustomerPostalAddressSchema = Schema.Struct({
  addressLine1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A customer's physical address. The address can be composed of one to three lines.",
    }),
  ),
  addressLine2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Address line 2 of the address.' }),
  ),
  addressLine3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Address line 3 of the address.' }),
  ),
  contactName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer contact's name." }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is a required property. For `countryCode` information see the [ISO 3166 country code elements](https://www.iso.org/iso/country_codes.htm).',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the locality. An example of a locality value is the city of `San Francisco`.',
    }),
  ),
  organizationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company or company division name.' }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The postal code. A postalCode example is a postal zip code such as `10009`. This is in accordance with - http: //portablecontacts.net/draft-spec.html#address_element.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the region. An example of a region value is `NY` for the state of New York.',
    }),
  ),
})

export type CustomerPostalAddress = Schema.Schema.Type<typeof CustomerPostalAddressSchema>

export const CustomerSchema = Schema.Struct({
  alternateEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
    }),
  ),
  customerCreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The customer's creation time (Readonly)" }),
  ),
  customerDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique ID for the customer's Google Workspace account. (Readonly)",
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#customer')),
  ).annotate({
    description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
  }),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
    }),
  ),
  postalAddress: Schema.optionalKey(
    CustomerPostalAddressSchema.annotate({
      description: "The customer's postal address information.",
    }),
  ),
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const DirectoryChromeosdevicesCommandResultSchema = Schema.Struct({
  commandResultPayload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payload for the command result. The following commands respond with a payload: * `DEVICE_START_CRD_SESSION`: Payload is a stringified JSON object in the form: { "url": url }. The URL provides a link to the Chrome Remote Desktop session.',
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The error message with a short explanation as to why the command failed. Only present if the command failed.',
    }),
  ),
  executeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the command was executed or failed to execute.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Literals(['COMMAND_RESULT_TYPE_UNSPECIFIED', 'IGNORED', 'FAILURE', 'SUCCESS']).annotate({
      description: 'The result of the command.',
    }),
  ),
}).annotate({ description: 'The result of executing a command.' })

export type DirectoryChromeosdevicesCommandResult = Schema.Schema.Type<
  typeof DirectoryChromeosdevicesCommandResultSchema
>

export const DirectoryChromeosdevicesCommandSchema = Schema.Struct({
  commandExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time at which the command will expire. If the device doesn't execute the command within this time the command will become expired.",
    }),
  ),
  commandId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID of a device command.' }),
  ),
  commandResult: Schema.optionalKey(
    DirectoryChromeosdevicesCommandResultSchema.annotate({
      description: 'The result of the command execution.',
    }),
  ),
  issueTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the command was issued by the admin.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.String.annotate({ description: 'The payload that the command specified, if any.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'EXPIRED',
      'CANCELLED',
      'SENT_TO_CLIENT',
      'ACKED_BY_CLIENT',
      'EXECUTED_BY_CLIENT',
    ]).annotate({ description: 'Indicates the command state.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'COMMAND_TYPE_UNSPECIFIED',
      'REBOOT',
      'TAKE_A_SCREENSHOT',
      'SET_VOLUME',
      'WIPE_USERS',
      'REMOTE_POWERWASH',
      'DEVICE_START_CRD_SESSION',
      'CAPTURE_LOGS',
      'FETCH_SUPPORT_PACKET',
    ]).annotate({ description: 'The type of the command.' }),
  ),
}).annotate({ description: 'Information regarding a command that was issued to a device.' })

export type DirectoryChromeosdevicesCommand = Schema.Schema.Type<
  typeof DirectoryChromeosdevicesCommandSchema
>

export const DirectoryChromeosdevicesIssueCommandRequestSchema = Schema.Struct({
  commandType: Schema.optionalKey(
    Schema.Literals([
      'COMMAND_TYPE_UNSPECIFIED',
      'REBOOT',
      'TAKE_A_SCREENSHOT',
      'SET_VOLUME',
      'WIPE_USERS',
      'REMOTE_POWERWASH',
      'DEVICE_START_CRD_SESSION',
      'CAPTURE_LOGS',
      'FETCH_SUPPORT_PACKET',
    ]).annotate({ description: 'The type of command.' }),
  ),
  payload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
    }),
  ),
}).annotate({ description: 'A request for issuing a command.' })

export type DirectoryChromeosdevicesIssueCommandRequest = Schema.Schema.Type<
  typeof DirectoryChromeosdevicesIssueCommandRequestSchema
>

export const DirectoryChromeosdevicesIssueCommandResponseSchema = Schema.Struct({
  commandId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the issued command, used to retrieve the command status.',
    }),
  ),
}).annotate({ description: 'A response for issuing a command.' })

export type DirectoryChromeosdevicesIssueCommandResponse = Schema.Schema.Type<
  typeof DirectoryChromeosdevicesIssueCommandResponseSchema
>

export const DomainAliasSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the domain alias. (Read-only).' }),
  ),
  domainAliasName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The domain alias name.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#domainAlias')),
  ).annotate({ description: 'Kind of resource this is.' }),
  parentDomainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
    }),
  ),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates the verification state of a domain alias. (Read-only)',
    }),
  ),
})

export type DomainAlias = Schema.Schema.Type<typeof DomainAliasSchema>

export const DomainAliasesSchema = Schema.Struct({
  domainAliases: Schema.optionalKey(
    Schema.Array(DomainAliasSchema).annotate({ description: 'A list of domain alias objects.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#domainAliases')),
  ).annotate({ description: 'Kind of resource this is.' }),
})

export type DomainAliases = Schema.Schema.Type<typeof DomainAliasesSchema>

export const DomainsSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
    }),
  ),
  domainAliases: Schema.optionalKey(
    Schema.Array(DomainAliasSchema).annotate({
      description: 'A list of domain alias objects. (Read-only)',
    }),
  ),
  domainName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The domain name of the customer.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  isPrimary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the domain is a primary domain (Read-only).',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#domain')),
  ).annotate({ description: 'Kind of resource this is.' }),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates the verification state of a domain. (Read-only).',
    }),
  ),
})

export type Domains = Schema.Schema.Type<typeof DomainsSchema>

export const Domains2Schema = Schema.Struct({
  domains: Schema.optionalKey(
    Schema.Array(DomainsSchema).annotate({ description: 'A list of domain objects.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#domains')),
  ).annotate({ description: 'Kind of resource this is.' }),
})

export type Domains2 = Schema.Schema.Type<typeof Domains2Schema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FeatureSchema = Schema.Struct({
  etags: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#resources#features#Feature')),
  ).annotate({ description: 'Kind of resource this is.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the feature.' })),
}).annotate({ description: 'JSON template for Feature object in Directory API.' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const FeatureInstanceSchema = Schema.Struct({
  feature: Schema.optionalKey(
    FeatureSchema.annotate({
      description:
        'The feature that this is an instance of. A calendar resource may have multiple instances of a feature.',
    }),
  ),
}).annotate({ description: 'JSON template for a feature instance.' })

export type FeatureInstance = Schema.Schema.Type<typeof FeatureInstanceSchema>

export const FeatureRenameSchema = Schema.Struct({
  newName: Schema.optionalKey(Schema.String.annotate({ description: 'New name of the feature.' })),
})

export type FeatureRename = Schema.Schema.Type<typeof FeatureRenameSchema>

export const FeaturesSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  features: Schema.optionalKey(
    Schema.Array(FeatureSchema).annotate({ description: 'The Features in this page of results.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#resources#features#featuresList')),
  ).annotate({ description: 'Kind of resource this is.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'Public API: Resources.features' })

export type Features = Schema.Schema.Type<typeof FeaturesSchema>

export const GroupSchema = Schema.Struct({
  adminCreated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
    }),
  ),
  aliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
    }),
  ),
  directMembersCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#group')),
  ).annotate({
    description:
      'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The group's display name." })),
  nonEditableAliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
    }),
  ),
}).annotate({
  description:
    "Google Groups provide your users the ability to send messages to groups of people using the group's email address. For more information about common tasks, see the [Developer's Guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-groups). For information about other types of groups, see the [Cloud Identity Groups API documentation](https://cloud.google.com/identity/docs/groups). Note: The user calling the API (or being impersonated by a service account) must have an assigned [role](https://developers.google.com/admin-sdk/directory/v1/guides/manage-roles) that includes Admin API Groups permissions, such as Super Admin or Groups Admin.",
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupAliasSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'The alias email address.' })),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The unique ID of the group.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary email address of the group.' }),
  ),
}).annotate({
  description: 'The Directory API manages aliases, which are alternative email addresses.',
})

export type GroupAlias = Schema.Schema.Type<typeof GroupAliasSchema>

export const GroupsSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  groups: Schema.optionalKey(
    Schema.Array(GroupSchema).annotate({ description: 'A list of group objects.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#groups')),
  ).annotate({ description: 'Kind of resource this is.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token used to access next page of this result.' }),
  ),
})

export type Groups = Schema.Schema.Type<typeof GroupsSchema>

export const ListPrintServersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` in a request to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  printServers: Schema.optionalKey(
    Schema.Array(PrintServerSchema).annotate({ description: 'List of print servers.' }),
  ),
})

export type ListPrintServersResponse = Schema.Schema.Type<typeof ListPrintServersResponseSchema>

export const PrinterModelSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name. eq. "Brother MFC-8840D"' }),
  ),
  makeAndModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Make and model as represented in "make_and_model" field in Printer object. eq. "brother mfc-8840d"',
    }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Manufacturer. eq. "Brother"' }),
  ),
}).annotate({ description: 'Printer manufacturer and model' })

export type PrinterModel = Schema.Schema.Type<typeof PrinterModelSchema>

export const ListPrinterModelsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  printerModels: Schema.optionalKey(
    Schema.Array(PrinterModelSchema).annotate({
      description:
        'Printer models that are currently allowed to be configured for ChromeOs. Some printers may be added or removed over time.',
    }),
  ),
}).annotate({ description: 'Response for listing allowed printer models.' })

export type ListPrinterModelsResponse = Schema.Schema.Type<typeof ListPrinterModelsResponseSchema>

export const ListPrintersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  printers: Schema.optionalKey(
    Schema.Array(PrinterSchema).annotate({
      description:
        'List of printers. If `org_unit_id` was given in the request, then only printers visible for this OU will be returned. If `org_unit_id` was not given in the request, then all printers will be returned.',
    }),
  ),
}).annotate({ description: 'Response for listing printers.' })

export type ListPrintersResponse = Schema.Schema.Type<typeof ListPrintersResponseSchema>

export const MemberSchema = Schema.Struct({
  delivery_settings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#member')),
  ).annotate({
    description:
      'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
  }),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status of member (Immutable)' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of group member.' })),
}).annotate({
  description:
    "A Google Groups member can be a user or another group. This member can be inside or outside of your account's domains. For more information about common group member tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-group-members).",
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MembersSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#members')),
  ).annotate({ description: 'Kind of resource this is.' }),
  members: Schema.optionalKey(
    Schema.Array(MemberSchema).annotate({ description: 'A list of member objects.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token used to access next page of this result.' }),
  ),
})

export type Members = Schema.Schema.Type<typeof MembersSchema>

export const MembersHasMemberSchema = Schema.Struct({
  isMember: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the given user is a member of the group. Membership can be direct or nested.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'JSON template for Has Member response in Directory API.' })

export type MembersHasMember = Schema.Schema.Type<typeof MembersHasMemberSchema>

export const MobileDeviceSchema = Schema.Struct({
  adbStatus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Adb (USB debugging) enabled or disabled on device (Read-only)',
    }),
  ),
  applications: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        displayName: Schema.optionalKey(
          Schema.String.annotate({
            description: "The application's display name. An example is `Browser`.",
          }),
        ),
        packageName: Schema.optionalKey(
          Schema.String.annotate({
            description: "The application's package name. An example is `com.android.browser`.",
          }),
        ),
        permission: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              "The list of permissions of this application. These can be either a standard Android permission or one defined by the application, and are found in an application's [Android manifest](https://developer.android.com/guide/topics/manifest/uses-permission-element.html). Examples of a Calendar application's permissions are `READ_CALENDAR`, or `MANAGE_ACCOUNTS`.",
          }),
        ),
        versionCode: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: "The application's version code. An example is `13`.",
          }),
        ),
        versionName: Schema.optionalKey(
          Schema.String.annotate({
            description: "The application's version name. An example is `3.2-140714`.",
          }),
        ),
      }),
    ).annotate({
      description:
        'The list of applications installed on an Android mobile device. It is not applicable to Google Sync and iOS devices. The list includes any Android applications that access Google Workspace data. When updating an applications list, it is important to note that updates replace the existing list. If the Android device has two existing applications and the API updates the list with five applications, the is now the updated list of five applications.',
    }),
  ),
  basebandVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "The device's baseband version." }),
  ),
  bootloaderVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mobile Device Bootloader version (Read-only)' }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mobile Device Brand (Read-only)' }),
  ),
  buildNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "The device's operating system build number." }),
  ),
  defaultLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default locale used on the device.' }),
  ),
  developerOptionsStatus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Developer options enabled or disabled on device (Read-only)',
    }),
  ),
  deviceCompromisedStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'The compromised device status.' }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The serial number for a Google Sync mobile device. For Android and iOS devices, this is a software generated unique identifier.',
    }),
  ),
  devicePasswordStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'DevicePasswordStatus (Read-only)' }),
  ),
  email: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of the owner's email addresses. If your application needs the current list of user emails, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For additional information, see the [retrieve a user](/admin-sdk/directory/v1/guides/manage-users#get_user) method.",
    }),
  ),
  encryptionStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mobile Device Encryption Status (Read-only)' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  firstSync: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time the device was first synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
    }),
  ),
  hardware: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mobile Device Hardware (Read-only)' }),
  ),
  hardwareId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IMEI/MEID unique identifier for Android hardware. It is not applicable to Google Sync devices. When adding an Android mobile device, this is an optional property. When updating one of these devices, this is a read-only property.',
    }),
  ),
  imei: Schema.optionalKey(Schema.String.annotate({ description: "The device's IMEI number." })),
  kernelVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "The device's kernel version." }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#mobiledevice')),
  ).annotate({
    description:
      'The type of the API resource. For Mobiledevices resources, the value is `admin#directory#mobiledevice`.',
  }),
  lastSync: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
    }),
  ),
  managedAccountIsOnOwnerProfile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean indicating if this account is on owner/primary profile or not.',
    }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mobile Device manufacturer (Read-only)' }),
  ),
  meid: Schema.optionalKey(Schema.String.annotate({ description: "The device's MEID number." })),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The mobile device's model name, for example Nexus S. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile=devices#update_mobile_device).",
    }),
  ),
  name: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of the owner's user names. If your application needs the current list of device owner names, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For more information about retrieving mobile device user information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-users#get_user).",
    }),
  ),
  networkOperator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mobile Device mobile or network operator (if available) (Read-only)',
    }),
  ),
  os: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The mobile device's operating system, for example IOS 4.3 or Android 2.3.5. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
    }),
  ),
  otherAccountsInfo: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of accounts added on device (Read-only)',
    }),
  ),
  privilege: Schema.optionalKey(
    Schema.String.annotate({ description: 'DMAgentPermission (Read-only)' }),
  ),
  releaseVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mobile Device release version version (Read-only)' }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID the API service uses to identify the mobile device.',
    }),
  ),
  securityPatchLevel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mobile Device Security patch level (Read-only)' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "The device's serial number." }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: "The device's status." })),
  supportsWorkProfile: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Work profile supported on device (Read-only)' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of mobile device.' })),
  unknownSourcesStatus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Unknown sources enabled or disabled on device (Read-only)',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Gives information about the device such as `os` version. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
    }),
  ),
  wifiMacAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "The device's MAC address on Wi-Fi networks." }),
  ),
}).annotate({
  description:
    "Google Workspace Mobile Management includes Android, [Google Sync](https://support.google.com/a/answer/135937), and iOS devices. For more information about common group mobile device API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices.html).",
})

export type MobileDevice = Schema.Schema.Type<typeof MobileDeviceSchema>

export const MobileDeviceActionSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'The action to be performed on the device.' }),
  ),
})

export type MobileDeviceAction = Schema.Schema.Type<typeof MobileDeviceActionSchema>

export const MobileDevicesSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#mobiledevices')),
  ).annotate({ description: 'Kind of resource this is.' }),
  mobiledevices: Schema.optionalKey(
    Schema.Array(MobileDeviceSchema).annotate({ description: 'A list of Mobile Device objects.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token used to access next page of this result.' }),
  ),
})

export type MobileDevices = Schema.Schema.Type<typeof MobileDevicesSchema>

export const OrgUnitSchema = Schema.Struct({
  blockInheritance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the organizational unit.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#orgUnit')),
  ).annotate({
    description:
      'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the organizational unit.' }),
  ),
  orgUnitPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
    }),
  ),
  parentOrgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
    }),
  ),
  parentOrgUnitPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
    }),
  ),
}).annotate({
  description:
    "Managing your account's organizational units allows you to configure your users' access to services and custom settings. For more information about common organizational unit tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-org-units.html). The customer's organizational unit hierarchy is limited to 35 levels of depth.",
})

export type OrgUnit = Schema.Schema.Type<typeof OrgUnitSchema>

export const OrgUnitsSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#orgUnits')),
  ).annotate({
    description:
      'The type of the API resource. For Org Unit resources, the type is `admin#directory#orgUnits`.',
  }),
  organizationUnits: Schema.optionalKey(
    Schema.Array(OrgUnitSchema).annotate({ description: 'A list of organizational unit objects.' }),
  ),
})

export type OrgUnits = Schema.Schema.Type<typeof OrgUnitsSchema>

type PrivilegeType = {
  childPrivileges?: readonly PrivilegeType[]
  etag?: string
  isOuScopable?: boolean
  kind?: string
  privilegeName?: string
  serviceId?: string
  serviceName?: string
}

export const PrivilegeSchema: Schema.Codec<PrivilegeType, unknown> = Schema.Struct({
  childPrivileges: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PrivilegeSchema)).annotate({
      description:
        'A list of child privileges. Privileges for a service form a tree. Each privilege can have a list of child privileges; this list is empty for a leaf privilege.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  isOuScopable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the privilege can be restricted to an organization unit.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#privilege')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#privilege`.',
  }),
  privilegeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the privilege.' }),
  ),
  serviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the service this privilege is for.' }),
  ),
})

export type Privilege = Schema.Schema.Type<typeof PrivilegeSchema>

export const PrivilegesSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(PrivilegeSchema).annotate({ description: 'A list of Privilege resources.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#privileges')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#privileges`.',
  }),
})

export type Privileges = Schema.Schema.Type<typeof PrivilegesSchema>

export const RoleSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  isSuperAdminRole: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Returns `true` if the role is a super admin role.' }),
  ),
  isSystemRole: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns `true` if this is a pre-defined system role.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#role')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#role`.',
  }),
  roleDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the role.' }),
  ),
  roleId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the role.' })),
  roleName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
  rolePrivileges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        privilegeName: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the privilege.' }),
        ),
        serviceId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
          }),
        ),
      }),
    ).annotate({ description: 'The set of privileges that are granted to this role.' }),
  ),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RoleAssignmentSchema = Schema.Struct({
  assignedTo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
    }),
  ),
  assigneeType: Schema.optionalKey(
    Schema.Literals(['user', 'group']).annotate({
      description: 'Output only. The type of the assignee (`USER` or `GROUP`).',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#roleAssignment')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#roleAssignment`.',
  }),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
    }),
  ),
  roleAssignmentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of this roleAssignment.' }),
  ),
  roleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the role that is assigned.' }),
  ),
  scopeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The scope in which this role is assigned.' }),
  ),
}).annotate({ description: 'Defines an assignment of a role.' })

export type RoleAssignment = Schema.Schema.Type<typeof RoleAssignmentSchema>

export const RoleAssignmentsSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(RoleAssignmentSchema).annotate({
      description: 'A list of RoleAssignment resources.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#roleAssignments')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#roleAssignments`.',
  }),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type RoleAssignments = Schema.Schema.Type<typeof RoleAssignmentsSchema>

export const RolesSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(RoleSchema).annotate({ description: 'A list of Role resources.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#roles')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#roles`.',
  }),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type Roles = Schema.Schema.Type<typeof RolesSchema>

export const SchemaFieldSpecSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Name of the field.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'The ETag of the field.' })),
  fieldId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the field (Read-only)' }),
  ),
  fieldName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the field.' })),
  fieldType: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the field.' })),
  indexed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Boolean specifying whether the field is indexed or not. Default: `true`.',
  }),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#schema#fieldspec')),
  ).annotate({
    description:
      'The kind of resource this is. For schema fields this is always `admin#directory#schema#fieldspec`.',
  }),
  multiValued: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean specifying whether this is a multi-valued field or not. Default: `false`.',
    }),
  ),
  numericIndexingSpec: Schema.optionalKey(
    Schema.Struct({
      maxValue: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Maximum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
        }),
      ),
      minValue: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Minimum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
        }),
      ),
    }).annotate({
      description:
        'Indexing spec for a numeric field. By default, only exact match queries will be supported for numeric fields. Setting the `numericIndexingSpec` allows range queries to be supported.',
    }),
  ),
  readAccessType: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('ALL_DOMAIN_USERS')),
  ).annotate({
    description:
      'Specifies who can view values of this field. See [Retrieve users as a non-administrator](/admin-sdk/directory/v1/guides/manage-users#retrieve_users_non_admin) for more information. Note: It may take up to 24 hours for changes to this field to be reflected.',
  }),
}).annotate({
  description:
    'You can use schemas to add custom fields to user profiles. You can use these fields to store information such as the projects your users work on, their physical locations, their hire dates, or whatever else fits your business needs. For more information, see [Custom User Fields](/admin-sdk/directory/v1/guides/manage-schemas).',
})

export type SchemaFieldSpec = Schema.Schema.Type<typeof SchemaFieldSpecSchema>

export const SchemaSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name for the schema.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'The ETag of the resource.' })),
  fields: Schema.optionalKey(
    Schema.Array(SchemaFieldSpecSchema).annotate({
      description: 'A list of fields in the schema.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#schema')),
  ).annotate({ description: 'Kind of resource this is.' }),
  schemaId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the schema (Read-only)' }),
  ),
  schemaName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
    }),
  ),
}).annotate({
  description:
    'The type of API resource. For Schema resources, this is always `admin#directory#schema`.',
})

export type SchemaType = Schema.Schema.Type<typeof SchemaSchema>

export const SchemasSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#schemas')),
  ).annotate({ description: 'Kind of resource this is.' }),
  schemas: Schema.optionalKey(
    Schema.Array(SchemaSchema).annotate({ description: 'A list of UserSchema objects.' }),
  ),
}).annotate({ description: 'JSON response template for List Schema operation in Directory API.' })

export type Schemas = Schema.Schema.Type<typeof SchemasSchema>

export const TokenSchema = Schema.Struct({
  anonymous: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the application is registered with Google. The value is `true` if the application has an anonymous Client ID.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Client ID of the application the token is issued to.',
    }),
  ),
  displayText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The displayable name of the application the token is issued to.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#token')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#token`.',
  }),
  nativeApp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the token is issued to an installed application. The value is `true` if the application is installed to a desktop or mobile device.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of authorization scopes the application is granted.',
    }),
  ),
  userKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the user that issued the token.' }),
  ),
}).annotate({ description: 'JSON template for token resource in Directory API.' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const TokensSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(TokenSchema).annotate({ description: 'A list of Token resources.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#tokenList')),
  ).annotate({
    description: 'The type of the API resource. This is always `admin#directory#tokenList`.',
  }),
}).annotate({ description: 'JSON response template for List tokens operation in Directory API.' })

export type Tokens = Schema.Schema.Type<typeof TokensSchema>

export const UserCustomPropertiesSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  description:
    'JSON template for a set of custom properties (i.e. all fields in a particular schema)',
})

export type UserCustomProperties = Schema.Schema.Type<typeof UserCustomPropertiesSchema>

export const UserNameSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's display name. Limit: 256 characters." }),
  ),
  familyName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's last name. Required when creating a user account.",
    }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's full name formed by concatenating the first and last name values.",
    }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's first name. Required when creating a user account.",
    }),
  ),
})

export type UserName = Schema.Schema.Type<typeof UserNameSchema>

export const UserSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
    }),
  ),
  agreedToTerms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
      readOnly: true,
    }),
  ),
  aliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Output only. The list of the user's alias email addresses.",
      readOnly: true,
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if user is archived.' }),
  ),
  changePasswordAtNextLogin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's G Suite account creation time. (Read-only)",
      readOnly: true,
    }),
  ),
  customSchemas: Schema.optionalKey(
    Schema.Record(Schema.String, UserCustomPropertiesSchema).annotate({
      description:
        "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
      readOnly: true,
    }),
  ),
  deletionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  emails: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. ETag of the resource.', readOnly: true }),
  ),
  externalIds: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
    }),
  ),
  gender: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: "The user's gender. The maximum allowed data size for this field is 1KB.",
    }),
  ),
  hashFunction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
    }),
  ),
  ims: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
    }),
  ),
  includeInGlobalAddressList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
    }),
  ),
  ipWhitelisted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
    }),
  ),
  isAdmin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
      readOnly: true,
    }),
  ),
  isDelegatedAdmin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
      readOnly: true,
    }),
  ),
  isEnforcedIn2Sv: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Is 2-step verification enforced (Read-only)',
      readOnly: true,
    }),
  ),
  isEnrolledIn2Sv: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Is enrolled in 2-step verification (Read-only)',
      readOnly: true,
    }),
  ),
  isMailboxSetup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
      readOnly: true,
    }),
  ),
  keywords: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#user')),
  ).annotate({
    description:
      'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
    readOnly: true,
  }),
  languages: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: "The user's languages. The maximum allowed data size for this field is 1KB.",
    }),
  ),
  lastLoginTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "User's last login time. (Read-only)", readOnly: true }),
  ),
  locations: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: "The user's locations. The maximum allowed data size for this field is 10KB.",
    }),
  ),
  name: Schema.optionalKey(
    UserNameSchema.annotate({
      description:
        'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
    }),
  ),
  nonEditableAliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
      readOnly: true,
    }),
  ),
  notes: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Notes for the user.' })),
  orgUnitPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
    }),
  ),
  organizations: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
    }),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ description: "User's password" })),
  phones: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
    }),
  ),
  posixAccounts: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
    }),
  ),
  recoveryEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Recovery email of the user.' }),
  ),
  recoveryPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
    }),
  ),
  sshPublicKeys: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'A list of SSH public keys.' }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if user is suspended.' }),
  ),
  suspensionReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
      readOnly: true,
    }),
  ),
  thumbnailPhotoEtag: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. ETag of the user's photo (Read-only)",
      readOnly: true,
    }),
  ),
  thumbnailPhotoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
      readOnly: true,
    }),
  ),
  websites: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: "The user's websites. The maximum allowed data size for this field is 2KB.",
    }),
  ),
}).annotate({
  description:
    "The Directory API allows you to create and manage your account's users, user aliases, and user Google profile photos. For more information about common tasks, see the [User Accounts Developer's Guide](/admin-sdk/directory/v1/guides/manage-users.html) and the [User Aliases Developer's Guide](/admin-sdk/directory/v1/guides/manage-user-aliases.html).",
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserAboutSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'About entry can have a type which indicates the content type. It can either be plain or html. By default, notes contents are assumed to contain plain text.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Actual value of notes.' })),
}).annotate({ description: 'JSON template for About (notes) of a user in Directory API.' })

export type UserAbout = Schema.Schema.Type<typeof UserAboutSchema>

export const UserAddressSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String.annotate({ description: 'Country.' })),
  countryCode: Schema.optionalKey(Schema.String.annotate({ description: 'Country code.' })),
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom type.' })),
  extendedAddress: Schema.optionalKey(Schema.String.annotate({ description: 'Extended Address.' })),
  formatted: Schema.optionalKey(Schema.String.annotate({ description: 'Formatted address.' })),
  locality: Schema.optionalKey(Schema.String.annotate({ description: 'Locality.' })),
  poBox: Schema.optionalKey(Schema.String.annotate({ description: 'Other parts of address.' })),
  postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'Postal code.' })),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If this is user's primary address. Only one entry could be marked as primary.",
    }),
  ),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'Region.' })),
  sourceIsStructured: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'User supplied address was structured. Structured addresses are NOT supported at this time. You might be able to write structured addresses but any values will eventually be clobbered.',
    }),
  ),
  streetAddress: Schema.optionalKey(Schema.String.annotate({ description: 'Street.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each entry can have a type which indicates standard values of that entry. For example address could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such type should have the CUSTOM value as type and also have a customType value.',
    }),
  ),
}).annotate({ description: 'JSON template for address.' })

export type UserAddress = Schema.Schema.Type<typeof UserAddressSchema>

export const UserAliasSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'The alias email address.' })),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The unique ID for the user.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's primary email address." }),
  ),
}).annotate({
  description: 'The Directory API manages aliases, which are alternative email addresses.',
})

export type UserAlias = Schema.Schema.Type<typeof UserAliasSchema>

export const UserEmailSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'Email id of the user.' })),
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom Type.' })),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If this is user's primary email. Only one entry could be marked as primary.",
    }),
  ),
  public_key_encryption_certificates: Schema.optionalKey(
    Schema.Struct({
      certificate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'X.509 encryption certificate in `PEM` format. Must only be an end-entity (leaf) certificate.',
        }),
      ),
      is_default: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether this is the default certificate for the given email address.',
        }),
      ),
      state: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Denotes the certificate's state in its lifecycle. Possible values are `not_yet_validated`, `valid`, `invalid`, `expired`, and `revoked`.",
        }),
      ),
    }).annotate({
      description:
        'Public Key Encryption Certificates. Current limit: 1 per email address, and 5 per user.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each entry can have a type which indicates standard types of that entry. For example email could be of home, work etc. In addition to the standard type, an entry can have a custom type and can take any value Such types should have the CUSTOM value as type and also have a customType value.',
    }),
  ),
}).annotate({ description: 'JSON template for an email.' })

export type UserEmail = Schema.Schema.Type<typeof UserEmailSchema>

export const UserExternalIdSchema = Schema.Struct({
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom type.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the Id.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the id.' })),
}).annotate({ description: 'JSON template for an externalId entry.' })

export type UserExternalId = Schema.Schema.Type<typeof UserExternalIdSchema>

export const UserGenderSchema = Schema.Struct({
  addressMeAs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AddressMeAs. A human-readable string containing the proper way to refer to the profile owner by humans for example he/him/his or they/them/their.',
    }),
  ),
  customGender: Schema.optionalKey(Schema.String.annotate({ description: 'Custom gender.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Gender.' })),
})

export type UserGender = Schema.Schema.Type<typeof UserGenderSchema>

export const UserImSchema = Schema.Struct({
  customProtocol: Schema.optionalKey(Schema.String.annotate({ description: 'Custom protocol.' })),
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom type.' })),
  im: Schema.optionalKey(Schema.String.annotate({ description: 'Instant messenger id.' })),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If this is user's primary im. Only one entry could be marked as primary.",
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Protocol used in the instant messenger. It should be one of the values from ImProtocolTypes map. Similar to type it can take a CUSTOM value and specify the custom name in customProtocol field.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each entry can have a type which indicates standard types of that entry. For example instant messengers could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such types should have the CUSTOM value as type and also have a customType value.',
    }),
  ),
}).annotate({ description: 'JSON template for instant messenger of an user.' })

export type UserIm = Schema.Schema.Type<typeof UserImSchema>

export const UserKeywordSchema = Schema.Struct({
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom Type.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each entry can have a type which indicates standard type of that entry. For example keyword could be of type occupation or outlook. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Keyword.' })),
}).annotate({ description: 'JSON template for a keyword entry.' })

export type UserKeyword = Schema.Schema.Type<typeof UserKeywordSchema>

export const UserLanguageSchema = Schema.Struct({
  customLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Other language. User can provide their own language name if there is no corresponding ISO 639 language code. If this is set, `languageCode` can't be set.",
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ISO 639 string representation of a language. See [Language Codes](/admin-sdk/directory/v1/languages) for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. Illegal values cause `SchemaException`. If this is set, `customLanguage` can't be set.",
    }),
  ),
  preference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. If present, controls whether the specified `languageCode` is the user's preferred language. If `customLanguage` is set, this can't be set. Allowed values are `preferred` and `not_preferred`.",
    }),
  ),
}).annotate({ description: 'JSON template for a language entry.' })

export type UserLanguage = Schema.Schema.Type<typeof UserLanguageSchema>

export const UserLocationSchema = Schema.Struct({
  area: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Textual location. This is most useful for display purposes to concisely describe the location. For example 'Mountain View, CA', 'Near Seattle', 'US-NYC-9TH 9A209A.''",
    }),
  ),
  buildingId: Schema.optionalKey(Schema.String.annotate({ description: 'Building Identifier.' })),
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom Type.' })),
  deskCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Most specific textual code of individual desk location.',
    }),
  ),
  floorName: Schema.optionalKey(Schema.String.annotate({ description: 'Floor name/number.' })),
  floorSection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Floor section. More specific location within the floor. For example if a floor is divided into sections 'A', 'B' and 'C' this field would identify one of those values.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Each entry can have a type which indicates standard types of that entry. For example location could be of types default and desk. In addition to standard type an entry can have a custom type and can give it any name. Such types should have 'custom' as type and also have a customType value.",
    }),
  ),
}).annotate({ description: 'JSON template for a location entry.' })

export type UserLocation = Schema.Schema.Type<typeof UserLocationSchema>

export const UserMakeAdminSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates the administrator status of the user.' }),
  ),
})

export type UserMakeAdmin = Schema.Schema.Type<typeof UserMakeAdminSchema>

export const UserOrganizationSchema = Schema.Struct({
  costCenter: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cost center of the users department.' }),
  ),
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom type.' })),
  department: Schema.optionalKey(
    Schema.String.annotate({ description: 'Department within the organization.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the organization.' }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The domain to which the organization belongs to.' }),
  ),
  fullTimeEquivalent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The full-time equivalent millipercent within the organization (100000 = 100%).',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Location of the organization. This need not be fully qualified address.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the organization' })),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "If it user's primary organization." }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the organization.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title (designation) of the user in the organization.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each entry can have a type which indicates standard types of that entry. For example organization could be of school work etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a CustomType value.',
    }),
  ),
}).annotate({ description: 'JSON template for an organization entry.' })

export type UserOrganization = Schema.Schema.Type<typeof UserOrganizationSchema>

export const UserPhoneSchema = Schema.Struct({
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom Type.' })),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "If this is user's primary phone or not." }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each entry can have a type which indicates standard types of that entry. For example phone could be of home_fax work mobile etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number.' })),
}).annotate({ description: 'JSON template for a phone entry.' })

export type UserPhone = Schema.Schema.Type<typeof UserPhoneSchema>

export const UserPhotoSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the photo in pixels.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID the API uses to uniquely identify the user.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#user#photo')),
  ).annotate({
    description:
      'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
  }),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
    }),
  ),
  photoData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's primary email address." }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the photo in pixels.',
    }),
  ),
})

export type UserPhoto = Schema.Schema.Type<typeof UserPhotoSchema>

export const UserPosixAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A POSIX account field identifier.' }),
  ),
  gecos: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GECOS (user information) for this account.' }),
  ),
  gid: Schema.optionalKey(Schema.String.annotate({ description: 'The default group ID.' })),
  homeDirectory: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the home directory for this account.' }),
  ),
  operatingSystemType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The operating system type for this account.' }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If this is user's primary account within the SystemId.",
    }),
  ),
  shell: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the login shell for this account.' }),
  ),
  systemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System identifier for which account Username or Uid apply to.',
    }),
  ),
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'The POSIX compliant user ID.' })),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username of the account.' }),
  ),
}).annotate({ description: 'JSON template for a POSIX account entry.' })

export type UserPosixAccount = Schema.Schema.Type<typeof UserPosixAccountSchema>

export const UserRelationSchema = Schema.Struct({
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom Type.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relation of the user. Some of the possible values are mother father sister brother manager assistant partner.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the relation.' })),
}).annotate({ description: 'JSON template for a relation entry.' })

export type UserRelation = Schema.Schema.Type<typeof UserRelationSchema>

export const UserSshPublicKeySchema = Schema.Struct({
  expirationTimeUsec: Schema.optionalKey(
    Schema.String.annotate({ description: 'An expiration time in microseconds since epoch.' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A SHA-256 fingerprint of the SSH public key. (Read-only)',
      readOnly: true,
    }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'An SSH public key.' })),
}).annotate({ description: 'JSON template for a POSIX account entry.' })

export type UserSshPublicKey = Schema.Schema.Type<typeof UserSshPublicKeySchema>

export const UserUndeleteSchema = Schema.Struct({
  orgUnitPath: Schema.optionalKey(Schema.String.annotate({ description: 'OrgUnit of User' })),
})

export type UserUndelete = Schema.Schema.Type<typeof UserUndeleteSchema>

export const UserWebsiteSchema = Schema.Struct({
  customType: Schema.optionalKey(Schema.String.annotate({ description: 'Custom Type.' })),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "If this is user's primary website or not." }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each entry can have a type which indicates standard types of that entry. For example website could be of home work blog etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Website.' })),
}).annotate({ description: 'JSON template for a website entry.' })

export type UserWebsite = Schema.Schema.Type<typeof UserWebsiteSchema>

export const UsersSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#users')),
  ).annotate({ description: 'Kind of resource this is.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token used to access next page of this result.' }),
  ),
  trigger_event: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Event that triggered this response (only used in case of Push Response)',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'A list of user objects.' }),
  ),
})

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const VerificationCodeSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#verificationCode')),
  ).annotate({
    description: 'The type of the resource. This is always `admin#directory#verificationCode`.',
  }),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The obfuscated unique ID of the user.' }),
  ),
  verificationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A current verification code for the user. Invalidated or used verification codes are not returned as part of the result.',
    }),
  ),
}).annotate({
  description:
    'The Directory API allows you to view, generate, and invalidate backup verification codes for a user.',
})

export type VerificationCode = Schema.Schema.Type<typeof VerificationCodeSchema>

export const VerificationCodesSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(VerificationCodeSchema).annotate({
      description: 'A list of verification code resources.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('admin#directory#verificationCodesList')),
  ).annotate({
    description:
      'The type of the resource. This is always `admin#directory#verificationCodesList`.',
  }),
}).annotate({
  description: 'JSON response template for list verification codes operation in Directory API.',
})

export type VerificationCodes = Schema.Schema.Type<typeof VerificationCodesSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
      includeChildOrgunits: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      orderBy: Schema.optionalKey(
        Schema.Literals([
          'annotatedLocation',
          'annotatedUser',
          'lastSync',
          'notes',
          'serialNumber',
          'status',
        ]),
      ),
      orgUnitPath: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
      query: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChromeOsDevicesSchema),
})

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
        orgUnitPath: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ChromeOsMoveDevicesToOuSchema),
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, deviceId: Schema.String }),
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
      projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChromeOsDeviceSchema),
})

export const putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, deviceId: Schema.String }),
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
      projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChromeOsDeviceSchema),
  response: Schema.toStandardSchemaV1(ChromeOsDeviceSchema),
})

export const patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, deviceId: Schema.String }),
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
      projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChromeOsDeviceSchema),
  response: Schema.toStandardSchemaV1(ChromeOsDeviceSchema),
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerId: Schema.String,
        deviceId: Schema.String,
        commandId: Schema.String,
      }),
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
    response: Schema.toStandardSchemaV1(DirectoryChromeosdevicesCommandSchema),
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommandHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, deviceId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(DirectoryChromeosdevicesIssueCommandRequestSchema),
    response: Schema.toStandardSchemaV1(DirectoryChromeosdevicesIssueCommandResponseSchema),
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, resourceId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ChromeOsDeviceActionSchema),
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(BatchChangeChromeOsDeviceStatusRequestSchema),
    response: Schema.toStandardSchemaV1(BatchChangeChromeOsDeviceStatusResponseSchema),
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      orderBy: Schema.optionalKey(
        Schema.Literals(['deviceId', 'email', 'lastSync', 'model', 'name', 'os', 'status', 'type']),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
      query: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(MobileDevicesSchema),
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, resourceId: Schema.String }),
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
      projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(MobileDeviceSchema),
})

export const deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, resourceId: Schema.String }),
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
  },
)

export const postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, resourceId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(MobileDeviceActionSchema),
  })

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
      orgUnitPath: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['all', 'children', 'allIncludingParent'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrgUnitsSchema),
})

export const postAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(OrgUnitSchema),
  response: Schema.toStandardSchemaV1(OrgUnitSchema),
})

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, orgUnitPath: Schema.String }),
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
  response: Schema.toStandardSchemaV1(OrgUnitSchema),
})

export const putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, orgUnitPath: Schema.String }),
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
  json: Schema.toStandardSchemaV1(OrgUnitSchema),
  response: Schema.toStandardSchemaV1(OrgUnitSchema),
})

export const deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, orgUnitPath: Schema.String }),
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
})

export const patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, orgUnitPath: Schema.String }),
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
  json: Schema.toStandardSchemaV1(OrgUnitSchema),
  response: Schema.toStandardSchemaV1(OrgUnitSchema),
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(SchemasSchema),
})

export const postAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(SchemaSchema),
  response: Schema.toStandardSchemaV1(SchemaSchema),
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, schemaKey: Schema.String }),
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
  response: Schema.toStandardSchemaV1(SchemaSchema),
})

export const putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, schemaKey: Schema.String }),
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
  json: Schema.toStandardSchemaV1(SchemaSchema),
  response: Schema.toStandardSchemaV1(SchemaSchema),
})

export const deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, schemaKey: Schema.String }),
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
})

export const patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, schemaKey: Schema.String }),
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
  json: Schema.toStandardSchemaV1(SchemaSchema),
  response: Schema.toStandardSchemaV1(SchemaSchema),
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
      parentDomainName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DomainAliasesSchema),
})

export const postAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(DomainAliasSchema),
  response: Schema.toStandardSchemaV1(DomainAliasSchema),
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, domainAliasName: Schema.String }),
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
    response: Schema.toStandardSchemaV1(DomainAliasSchema),
  },
)

export const deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, domainAliasName: Schema.String }),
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
  })

export const getAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  response: Schema.toStandardSchemaV1(Domains2Schema),
})

export const postAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(DomainsSchema),
  response: Schema.toStandardSchemaV1(DomainsSchema),
})

export const getAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, domainName: Schema.String }),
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
  response: Schema.toStandardSchemaV1(DomainsSchema),
})

export const deleteAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, domainName: Schema.String }),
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
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildingsSchema),
})

export const postAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
      coordinatesSource: Schema.optionalKey(
        Schema.Literals(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BuildingSchema),
  response: Schema.toStandardSchemaV1(BuildingSchema),
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, buildingId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(BuildingSchema),
  },
)

export const putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, buildingId: Schema.String }),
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
        coordinatesSource: Schema.optionalKey(
          Schema.Literals(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(BuildingSchema),
    response: Schema.toStandardSchemaV1(BuildingSchema),
  },
)

export const deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, buildingId: Schema.String }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, buildingId: Schema.String }),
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
        coordinatesSource: Schema.optionalKey(
          Schema.Literals(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(BuildingSchema),
    response: Schema.toStandardSchemaV1(BuildingSchema),
  })

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CalendarResourcesSchema),
})

export const postAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CalendarResourceSchema),
  response: Schema.toStandardSchemaV1(CalendarResourceSchema),
})

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, calendarResourceId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(CalendarResourceSchema),
  })

export const putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, calendarResourceId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(CalendarResourceSchema),
    response: Schema.toStandardSchemaV1(CalendarResourceSchema),
  })

export const deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, calendarResourceId: Schema.String }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, calendarResourceId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(CalendarResourceSchema),
    response: Schema.toStandardSchemaV1(CalendarResourceSchema),
  })

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeaturesSchema),
})

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(FeatureSchema),
  response: Schema.toStandardSchemaV1(FeatureSchema),
})

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, featureKey: Schema.String }),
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
  response: Schema.toStandardSchemaV1(FeatureSchema),
})

export const putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, featureKey: Schema.String }),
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
  json: Schema.toStandardSchemaV1(FeatureSchema),
  response: Schema.toStandardSchemaV1(FeatureSchema),
})

export const deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, featureKey: Schema.String }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, featureKey: Schema.String }),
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
    json: Schema.toStandardSchemaV1(FeatureSchema),
    response: Schema.toStandardSchemaV1(FeatureSchema),
  })

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, oldName: Schema.String }),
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
    json: Schema.toStandardSchemaV1(FeatureRenameSchema),
  })

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
      includeIndirectRoleAssignments: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      roleId: Schema.optionalKey(Schema.String),
      userKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleAssignmentsSchema),
})

export const postAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RoleAssignmentSchema),
  response: Schema.toStandardSchemaV1(RoleAssignmentSchema),
})

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, roleAssignmentId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(RoleAssignmentSchema),
  })

export const deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customer: Schema.String, roleAssignmentId: Schema.String }),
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
  })

export const getAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RolesSchema),
})

export const postAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  response: Schema.toStandardSchemaV1(PrivilegesSchema),
})

export const getAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, roleId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const putAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, roleId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const deleteAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, roleId: Schema.String }),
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
})

export const patchAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer: Schema.String, roleId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerKey: Schema.String })),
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
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const putAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const patchAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const getAdminDirectoryV1GroupsHandler = defineHandler({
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
      customer: Schema.optionalKey(Schema.String),
      domain: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      orderBy: Schema.optionalKey(Schema.Literal('email')),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      userKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupsSchema),
})

export const postAdminDirectoryV1GroupsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const putAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
})

export const patchAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
  response: Schema.toStandardSchemaV1(AliasesSchema),
})

export const postAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AliasSchema),
  response: Schema.toStandardSchemaV1(AliasSchema),
})

export const deleteAdminDirectoryV1GroupsGroupKeyAliasesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupKey: Schema.String, alias: Schema.String }),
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
})

export const getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupKey: Schema.String, memberKey: Schema.String }),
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
  response: Schema.toStandardSchemaV1(MembersHasMemberSchema),
})

export const getAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
      includeDerivedMembership: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      roles: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembersSchema),
})

export const postAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(MemberSchema),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupKey: Schema.String, memberKey: Schema.String }),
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
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const putAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupKey: Schema.String, memberKey: Schema.String }),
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
  json: Schema.toStandardSchemaV1(MemberSchema),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupKey: Schema.String, memberKey: Schema.String }),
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
})

export const patchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupKey: Schema.String, memberKey: Schema.String }),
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
  json: Schema.toStandardSchemaV1(MemberSchema),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getAdminDirectoryV1UsersHandler = defineHandler({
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
      customFieldMask: Schema.optionalKey(Schema.String),
      customer: Schema.optionalKey(Schema.String),
      domain: Schema.optionalKey(Schema.String),
      event: Schema.optionalKey(
        Schema.Literals(['add', 'delete', 'makeAdmin', 'undelete', 'update']),
      ),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['email', 'familyName', 'givenName'])),
      pageToken: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['basic', 'custom', 'full'])),
      query: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      viewType: Schema.optionalKey(Schema.Literals(['admin_view', 'domain_public'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersSchema),
})

export const postAdminDirectoryV1UsersHandler = defineHandler({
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
      resolveConflictAccount: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postAdminDirectoryV1UsersWatchHandler = defineHandler({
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
      customFieldMask: Schema.optionalKey(Schema.String),
      customer: Schema.optionalKey(Schema.String),
      domain: Schema.optionalKey(Schema.String),
      event: Schema.optionalKey(
        Schema.Literals(['add', 'delete', 'makeAdmin', 'undelete', 'update']),
      ),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['email', 'familyName', 'givenName'])),
      pageToken: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['basic', 'custom', 'full'])),
      query: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      viewType: Schema.optionalKey(Schema.Literals(['admin_view', 'domain_public'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
      customFieldMask: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['basic', 'custom', 'full'])),
      viewType: Schema.optionalKey(Schema.Literals(['admin_view', 'domain_public'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
})

export const patchAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
      event: Schema.optionalKey(Schema.Literals(['add', 'delete'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(AliasesSchema),
})

export const postAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AliasSchema),
  response: Schema.toStandardSchemaV1(AliasSchema),
})

export const postAdminDirectoryV1UsersUserKeyAliasesWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
      event: Schema.optionalKey(Schema.Literals(['add', 'delete'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const deleteAdminDirectoryV1UsersUserKeyAliasesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String, alias: Schema.String })),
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
})

export const getAdminDirectoryV1UsersUserKeyAspsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  response: Schema.toStandardSchemaV1(AspsSchema),
})

export const getAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userKey: Schema.String,
      codeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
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
  response: Schema.toStandardSchemaV1(AspSchema),
})

export const deleteAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userKey: Schema.String,
      codeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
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
})

export const postAdminDirectoryV1UsersUserKeyMakeAdminHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UserMakeAdminSchema),
})

export const getAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  response: Schema.toStandardSchemaV1(UserPhotoSchema),
})

export const putAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UserPhotoSchema),
  response: Schema.toStandardSchemaV1(UserPhotoSchema),
})

export const deleteAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
})

export const patchAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UserPhotoSchema),
  response: Schema.toStandardSchemaV1(UserPhotoSchema),
})

export const postAdminDirectoryV1UsersUserKeySignOutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
})

export const getAdminDirectoryV1UsersUserKeyTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  response: Schema.toStandardSchemaV1(TokensSchema),
})

export const getAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userKey: Schema.String, clientId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const deleteAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userKey: Schema.String, clientId: Schema.String }),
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
})

export const postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
})

export const postAdminDirectoryV1UsersUserKeyUndeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UserUndeleteSchema),
})

export const getAdminDirectoryV1UsersUserKeyVerificationCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
  response: Schema.toStandardSchemaV1(VerificationCodesSchema),
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userKey: Schema.String })),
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
})

export const getAdminDirectoryV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(PrintServerSchema),
})

export const deleteAdminDirectoryV1NameHandler = defineHandler({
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

export const patchAdminDirectoryV1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(PrintServerSchema),
  response: Schema.toStandardSchemaV1(PrintServerSchema),
})

export const getAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListPrintServersResponseSchema),
})

export const postAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(PrintServerSchema),
  response: Schema.toStandardSchemaV1(PrintServerSchema),
})

export const postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersHandler =
  defineHandler({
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
    json: Schema.toStandardSchemaV1(BatchCreatePrintServersRequestSchema),
    response: Schema.toStandardSchemaV1(BatchCreatePrintServersResponseSchema),
  })

export const postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersHandler =
  defineHandler({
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
    json: Schema.toStandardSchemaV1(BatchDeletePrintServersRequestSchema),
    response: Schema.toStandardSchemaV1(BatchDeletePrintServersResponseSchema),
  })

export const getAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListPrintersResponseSchema),
})

export const postAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(PrinterSchema),
  response: Schema.toStandardSchemaV1(PrinterSchema),
})

export const postAdminDirectoryV1ParentChromePrintersBatchCreatePrintersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BatchCreatePrintersRequestSchema),
  response: Schema.toStandardSchemaV1(BatchCreatePrintersResponseSchema),
})

export const postAdminDirectoryV1ParentChromePrintersBatchDeletePrintersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BatchDeletePrintersRequestSchema),
  response: Schema.toStandardSchemaV1(BatchDeletePrintersResponseSchema),
})

export const getAdminDirectoryV1ParentChromePrintersListPrinterModelsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListPrinterModelsResponseSchema),
})

export const postAdminDirectoryV1ChannelsStopHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ChannelSchema),
})
