import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AliasSchema = v.pipe(
  v.object({
    alias: v.optional(v.string()),
    etag: v.optional(v.string()),
    id: v.optional(v.string()),
    kind: v.optional(v.string(), 'admin#directory#alias'),
    primaryEmail: v.optional(v.string()),
  }),
  v.description('JSON template for Alias object in Directory API.'),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const AliasesSchema = v.pipe(
  v.object({
    aliases: v.optional(v.array(v.any())),
    etag: v.optional(v.string()),
    kind: v.optional(v.string(), 'admin#directory#aliases'),
  }),
  v.description('JSON response template to list aliases in Directory API.'),
)

export type Aliases = v.InferOutput<typeof AliasesSchema>

export const AspSchema = v.pipe(
  v.object({
    codeId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unique ID of the ASP.'),
      ),
    ),
    creationTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time when the ASP was created. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the ASP.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#asp'),
      v.description('The type of the API resource. This is always `admin#directory#asp`.'),
    ),
    lastTimeUsed: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time when the ASP was last used. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the application that the user, represented by their `userId`, entered when the ASP was created.',
        ),
      ),
    ),
    userKey: v.optional(
      v.pipe(v.string(), v.description('The unique ID of the user who issued the ASP.')),
    ),
  }),
  v.description(
    'An application-specific password (ASP) is used with applications that do not accept a verification code when logging into the application on certain devices. The ASP access code is used instead of the login and password you commonly use when accessing an application through a browser. For more information about ASPs and how to create one, see the [help center](https://support.google.com/a/answer/2537800#asp).',
  ),
)

export type Asp = v.InferOutput<typeof AspSchema>

export const AspsSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  items: v.optional(v.pipe(v.array(AspSchema), v.description('A list of ASP resources.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#aspList'),
    v.description('The type of the API resource. This is always `admin#directory#aspList`.'),
  ),
})

export type Asps = v.InferOutput<typeof AspsSchema>

export const AuxiliaryMessageSchema = v.pipe(
  v.partial(
    v.object({
      auxiliaryMessage: v.pipe(
        v.string(),
        v.description(
          'Human readable message in English. Example: "Given printer is invalid or no longer supported."',
        ),
      ),
      fieldMask: v.pipe(v.string(), v.description('Field that this message concerns.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'SEVERITY_INFO', 'SEVERITY_WARNING', 'SEVERITY_ERROR']),
        v.description('Message severity'),
      ),
    }),
  ),
  v.description(
    'Auxiliary message about issues with printers or settings. Example: {message_type:AUXILIARY_MESSAGE_WARNING, field_mask:make_and_model, message:"Given printer is invalid or no longer supported."}',
  ),
)

export type AuxiliaryMessage = v.InferOutput<typeof AuxiliaryMessageSchema>

export const BatchChangeChromeOsDeviceStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      changeChromeOsDeviceStatusAction: v.pipe(
        v.picklist([
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED',
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION',
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE',
          'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE',
        ]),
        v.description(
          'Required. The action to take on the ChromeOS device in order to change its status.',
        ),
      ),
      deprovisionReason: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
        ),
      ),
      deviceIds: v.pipe(
        v.array(v.string()),
        v.description('Required. List of the IDs of the ChromeOS devices to change. Maximum 50.'),
      ),
    }),
  ),
  v.description('A request for changing the status of a batch of ChromeOS devices.'),
)

export type BatchChangeChromeOsDeviceStatusRequest = v.InferOutput<
  typeof BatchChangeChromeOsDeviceStatusRequestSchema
>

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

export const ChangeChromeOsDeviceStatusSucceededSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for a successful ChromeOS device status change.'),
)

export type ChangeChromeOsDeviceStatusSucceeded = v.InferOutput<
  typeof ChangeChromeOsDeviceStatusSucceededSchema
>

export const ChangeChromeOsDeviceStatusResultSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(v.string(), v.description('The unique ID of the ChromeOS device.')),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure.'),
      ),
      response: v.pipe(
        ChangeChromeOsDeviceStatusSucceededSchema,
        v.description('The device could change its status successfully.'),
      ),
    }),
  ),
  v.description('The result of a single ChromeOS device for a Change state operation.'),
)

export type ChangeChromeOsDeviceStatusResult = v.InferOutput<
  typeof ChangeChromeOsDeviceStatusResultSchema
>

export const BatchChangeChromeOsDeviceStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      changeChromeOsDeviceStatusResults: v.pipe(
        v.array(ChangeChromeOsDeviceStatusResultSchema),
        v.description('The results for each of the ChromeOS devices provided in the request.'),
      ),
    }),
  ),
  v.description('The response of changing the status of a batch of ChromeOS devices.'),
)

export type BatchChangeChromeOsDeviceStatusResponse = v.InferOutput<
  typeof BatchChangeChromeOsDeviceStatusResponseSchema
>

export const PrintServerSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the print server was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Editable. Description of the print server (as shown in the Admin console).'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Editable. Display name of the print server (as shown in the Admin console).',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Immutable. ID of the print server. Leave empty when creating.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
        ),
      ),
      orgUnitId: v.pipe(
        v.string(),
        v.description(
          "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
        ),
      ),
      uri: v.pipe(v.string(), v.description('Editable. Print server URI.')),
    }),
  ),
  v.description('Configuration for a print server.'),
)

export type PrintServer = v.InferOutput<typeof PrintServerSchema>

export const CreatePrintServerRequestSchema = v.pipe(
  v.partial(
    v.object({
      parent: v.pipe(
        v.string(),
        v.description(
          "Required. The [unique ID](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers) of the customer's Google Workspace account. Format: `customers/{id}`",
        ),
      ),
      printServer: v.pipe(
        PrintServerSchema,
        v.description(
          'Required. A print server to create. If you want to place the print server under a specific organizational unit (OU), then populate the `org_unit_id`. Otherwise the print server is created under the root OU. The `org_unit_id` can be retrieved using the [Directory API](https://developers.google.com/admin-sdk/directory/v1/guides/manage-org-units).',
        ),
      ),
    }),
  ),
  v.description('Request for adding a new print server.'),
)

export type CreatePrintServerRequest = v.InferOutput<typeof CreatePrintServerRequestSchema>

export const BatchCreatePrintServersRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(CreatePrintServerRequestSchema),
        v.description(
          'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
        ),
      ),
    }),
  ),
  v.description('Request to add multiple new print servers in a batch.'),
)

export type BatchCreatePrintServersRequest = v.InferOutput<
  typeof BatchCreatePrintServersRequestSchema
>

export const PrintServerFailureInfoSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.pipe(
        v.picklist([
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
        ]),
        v.description('Canonical code for why the update failed to apply.'),
      ),
      errorMessage: v.pipe(v.string(), v.description('Failure reason message.')),
      printServer: v.pipe(PrintServerSchema, v.description('Failed print server.')),
      printServerId: v.pipe(v.string(), v.description('ID of a failed print server.')),
    }),
  ),
  v.description('Info about failures'),
)

export type PrintServerFailureInfo = v.InferOutput<typeof PrintServerFailureInfoSchema>

export const BatchCreatePrintServersResponseSchema = v.partial(
  v.object({
    failures: v.pipe(
      v.array(PrintServerFailureInfoSchema),
      v.description(
        'A list of create failures. `PrintServer` IDs are not populated, as print servers were not created.',
      ),
    ),
    printServers: v.pipe(
      v.array(PrintServerSchema),
      v.description('A list of successfully created print servers with their IDs populated.'),
    ),
  }),
)

export type BatchCreatePrintServersResponse = v.InferOutput<
  typeof BatchCreatePrintServersResponseSchema
>

export const PrinterSchema = v.pipe(
  v.partial(
    v.object({
      auxiliaryMessages: v.pipe(
        v.array(AuxiliaryMessageSchema),
        v.description(
          'Output only. Auxiliary messages about issues with the printer configuration if any.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when printer was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Editable. Description of printer.')),
      displayName: v.pipe(v.string(), v.description('Editable. Name of printer.')),
      id: v.pipe(
        v.string(),
        v.description('Id of the printer. (During printer creation leave empty)'),
      ),
      makeAndModel: v.pipe(
        v.string(),
        v.description(
          'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
        ),
      ),
      orgUnitId: v.pipe(
        v.string(),
        v.description(
          'Organization Unit that owns this printer (Only can be set during Printer creation)',
        ),
      ),
      uri: v.pipe(v.string(), v.description('Editable. Printer URI.')),
      useDriverlessConfig: v.pipe(
        v.boolean(),
        v.description(
          "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
        ),
      ),
    }),
  ),
  v.description('Printer configuration.'),
)

export type Printer = v.InferOutput<typeof PrinterSchema>

export const CreatePrinterRequestSchema = v.pipe(
  v.partial(
    v.object({
      parent: v.pipe(
        v.string(),
        v.description('Required. The name of the customer. Format: customers/{customer_id}'),
      ),
      printer: v.pipe(
        PrinterSchema,
        v.description(
          'Required. A printer to create. If you want to place the printer under particular OU then populate printer.org_unit_id filed. Otherwise the printer will be placed under root OU.',
        ),
      ),
    }),
  ),
  v.description('Request for adding a new printer.'),
)

export type CreatePrinterRequest = v.InferOutput<typeof CreatePrinterRequestSchema>

export const BatchCreatePrintersRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(CreatePrinterRequestSchema),
        v.description('A list of Printers to be created. Max 50 at a time.'),
      ),
    }),
  ),
  v.description('Request for adding new printers in batch.'),
)

export type BatchCreatePrintersRequest = v.InferOutput<typeof BatchCreatePrintersRequestSchema>

export const FailureInfoSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.pipe(
        v.picklist([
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
        ]),
        v.description('Canonical code for why the update failed to apply.'),
      ),
      errorMessage: v.pipe(v.string(), v.description('Failure reason message.')),
      printer: v.pipe(PrinterSchema, v.description('Failed printer.')),
      printerId: v.pipe(v.string(), v.description('Id of a failed printer.')),
    }),
  ),
  v.description('Info about failures'),
)

export type FailureInfo = v.InferOutput<typeof FailureInfoSchema>

export const BatchCreatePrintersResponseSchema = v.pipe(
  v.partial(
    v.object({
      failures: v.pipe(
        v.array(FailureInfoSchema),
        v.description(
          'A list of create failures. Printer IDs are not populated, as printer were not created.',
        ),
      ),
      printers: v.pipe(
        v.array(PrinterSchema),
        v.description('A list of successfully created printers with their IDs populated.'),
      ),
    }),
  ),
  v.description('Response for adding new printers in batch.'),
)

export type BatchCreatePrintersResponse = v.InferOutput<typeof BatchCreatePrintersResponseSchema>

export const BatchDeletePrintServersRequestSchema = v.pipe(
  v.partial(
    v.object({
      printServerIds: v.pipe(
        v.array(v.string()),
        v.description('A list of print server IDs that should be deleted (max `100` per batch).'),
      ),
    }),
  ),
  v.description('Request to delete multiple existing print servers in a batch.'),
)

export type BatchDeletePrintServersRequest = v.InferOutput<
  typeof BatchDeletePrintServersRequestSchema
>

export const BatchDeletePrintServersResponseSchema = v.partial(
  v.object({
    failedPrintServers: v.pipe(
      v.array(PrintServerFailureInfoSchema),
      v.description('A list of update failures.'),
    ),
    printServerIds: v.pipe(
      v.array(v.string()),
      v.description('A list of print server IDs that were successfully deleted.'),
    ),
  }),
)

export type BatchDeletePrintServersResponse = v.InferOutput<
  typeof BatchDeletePrintServersResponseSchema
>

export const BatchDeletePrintersRequestSchema = v.pipe(
  v.partial(
    v.object({
      printerIds: v.pipe(
        v.array(v.string()),
        v.description('A list of Printer.id that should be deleted. Max 100 at a time.'),
      ),
    }),
  ),
  v.description('Request for deleting existing printers in batch.'),
)

export type BatchDeletePrintersRequest = v.InferOutput<typeof BatchDeletePrintersRequestSchema>

export const BatchDeletePrintersResponseSchema = v.pipe(
  v.partial(
    v.object({
      failedPrinters: v.pipe(
        v.array(FailureInfoSchema),
        v.description('A list of update failures.'),
      ),
      printerIds: v.pipe(
        v.array(v.string()),
        v.description('A list of Printer.id that were successfully deleted.'),
      ),
    }),
  ),
  v.description('Response for deleting existing printers in batch.'),
)

export type BatchDeletePrintersResponse = v.InferOutput<typeof BatchDeletePrintersResponseSchema>

export const BuildingAddressSchema = v.pipe(
  v.partial(
    v.object({
      addressLines: v.pipe(
        v.array(v.string()),
        v.description('Unstructured address lines describing the lower levels of an address.'),
      ),
      administrativeArea: v.pipe(
        v.string(),
        v.description(
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description('Optional. BCP-47 language code of the contents of this address (if known).'),
      ),
      locality: v.pipe(
        v.string(),
        v.description(
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use addressLines.',
        ),
      ),
      postalCode: v.pipe(v.string(), v.description('Optional. Postal code of the address.')),
      regionCode: v.pipe(
        v.string(),
        v.description('Required. CLDR region code of the country/region of the address.'),
      ),
      sublocality: v.pipe(v.string(), v.description('Optional. Sublocality of the address.')),
    }),
  ),
  v.description('Public API: Resources.buildings'),
)

export type BuildingAddress = v.InferOutput<typeof BuildingAddressSchema>

export const BuildingCoordinatesSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(v.number(), v.description('Latitude in decimal degrees.')),
      longitude: v.pipe(v.number(), v.description('Longitude in decimal degrees.')),
    }),
  ),
  v.description('Public API: Resources.buildings'),
)

export type BuildingCoordinates = v.InferOutput<typeof BuildingCoordinatesSchema>

export const BuildingSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        BuildingAddressSchema,
        v.description(
          'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
        ),
      ),
    ),
    buildingId: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the building. The maximum length is 100 characters.'),
      ),
    ),
    buildingName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
        ),
      ),
    ),
    coordinates: v.optional(
      v.pipe(
        BuildingCoordinatesSchema,
        v.description(
          'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A brief description of the building. For example, "Chelsea Market".'),
      ),
    ),
    etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    floorNames: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#resources#buildings#Building'),
      v.description('Kind of resource this is.'),
    ),
  }),
  v.description('Public API: Resources.buildings'),
)

export type Building = v.InferOutput<typeof BuildingSchema>

export const BuildingsSchema = v.pipe(
  v.object({
    buildings: v.optional(
      v.pipe(v.array(BuildingSchema), v.description('The Buildings in this page of results.')),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#resources#buildings#buildingsList'),
      v.description('Kind of resource this is.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('Public API: Resources.buildings'),
)

export type Buildings = v.InferOutput<typeof BuildingsSchema>

export const CalendarResourceSchema = v.pipe(
  v.object({
    buildingId: v.optional(
      v.pipe(v.string(), v.description('Unique ID for the building a resource is located in.')),
    ),
    capacity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Capacity of a resource, number of seats in a room.'),
      ),
    ),
    etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    featureInstances: v.optional(
      v.pipe(v.any(), v.description('Instances of features for the calendar resource.')),
    ),
    floorName: v.optional(
      v.pipe(v.string(), v.description('Name of the floor a resource is located on.')),
    ),
    floorSection: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the section within a floor a resource is located in.'),
      ),
    ),
    generatedResourceName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#resources#calendars#CalendarResource'),
      v.description(
        'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
      ),
    ),
    resourceCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
        ),
      ),
    ),
    resourceDescription: v.optional(
      v.pipe(v.string(), v.description('Description of the resource, visible only to admins.')),
    ),
    resourceEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
        ),
      ),
    ),
    resourceId: v.optional(
      v.pipe(v.string(), v.description('The unique ID for the calendar resource.')),
    ),
    resourceName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the calendar resource. For example, "Training Room 1A".'),
      ),
    ),
    resourceType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the calendar resource, intended for non-room resources.'),
      ),
    ),
    userVisibleDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the resource, visible to users and admins.'),
      ),
    ),
  }),
  v.description('Public API: Resources.calendars'),
)

export type CalendarResource = v.InferOutput<typeof CalendarResourceSchema>

export const CalendarResourcesSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    items: v.optional(
      v.pipe(
        v.array(CalendarResourceSchema),
        v.description('The CalendarResources in this page of results.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#resources#calendars#calendarResourcesList'),
      v.description(
        'Identifies this as a collection of CalendarResources. This is always `admin#directory#resources#calendars#calendarResourcesList`.',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('Public API: Resources.calendars'),
)

export type CalendarResources = v.InferOutput<typeof CalendarResourcesSchema>

export const ChannelSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('The address where notifications are delivered for this channel.'),
      ),
    ),
    expiration: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A UUID or similar unique string that identifies this channel.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'api#channel'),
      v.description(
        'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
      ),
    ),
    params: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
        ),
      ),
    ),
    payload: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
      ),
    ),
    resourceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        ),
      ),
    ),
    resourceUri: v.optional(
      v.pipe(v.string(), v.description('A version-specific identifier for the watched resource.')),
    ),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(v.string(), v.description('The type of delivery mechanism used for this channel.')),
    ),
  }),
  v.description('An notification channel used to watch for resource changes.'),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const OsUpdateStatusSchema = v.pipe(
  v.partial(
    v.object({
      rebootTime: v.pipe(v.string(), v.description('Date and time of the last reboot.')),
      state: v.pipe(
        v.picklist([
          'updateStateUnspecified',
          'updateStateNotStarted',
          'updateStateDownloadInProgress',
          'updateStateNeedReboot',
        ]),
        v.description('The update state of an OS update.'),
      ),
      targetKioskAppVersion: v.pipe(
        v.string(),
        v.description('New required platform version from the pending updated kiosk app.'),
      ),
      targetOsVersion: v.pipe(
        v.string(),
        v.description(
          'New platform version of the OS image being downloaded and applied. It is only set when update status is UPDATE_STATUS_DOWNLOAD_IN_PROGRESS or UPDATE_STATUS_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for UPDATE_STATUS_NEED_REBOOT for some edge cases, e.g. update engine is restarted without a reboot.',
        ),
      ),
      updateCheckTime: v.pipe(v.string(), v.description('Date and time of the last update check.')),
      updateTime: v.pipe(
        v.string(),
        v.description('Date and time of the last successful OS update.'),
      ),
    }),
  ),
  v.description('Contains information regarding the current OS update status.'),
)

export type OsUpdateStatus = v.InferOutput<typeof OsUpdateStatusSchema>

export const ChromeOsDeviceSchema = v.pipe(
  v.object({
    activeTimeRanges: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              activeTime: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Duration of usage in milliseconds.'),
              ),
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date of usage'),
              ),
            }),
          ),
        ),
        v.description('A list of active time ranges (Read-only).'),
      ),
    ),
    annotatedAssetId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The asset identifier as noted by an administrator or specified during enrollment.',
        ),
      ),
    ),
    annotatedLocation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
        ),
      ),
    ),
    annotatedUser: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
        ),
      ),
    ),
    autoUpdateExpiration: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
        ),
      ),
    ),
    bootMode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
        ),
      ),
    ),
    cpuInfo: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                architecture: v.pipe(v.string(), v.description('The CPU architecture.')),
                logicalCpus: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          cStates: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    displayName: v.pipe(
                                      v.string(),
                                      v.description('Name of the state.'),
                                    ),
                                    sessionDuration: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Time spent in the state since the last reboot.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                                ),
                              ),
                            ),
                            v.description(
                              'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                            ),
                          ),
                          currentScalingFrequencyKhz: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description('Current frequency the CPU is running at.'),
                          ),
                          idleDuration: v.pipe(
                            v.string(),
                            v.description('Idle time since last boot.'),
                          ),
                          maxScalingFrequencyKhz: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'Maximum frequency the CPU is allowed to run at, by policy.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Status of a single logical CPU.'),
                    ),
                  ),
                  v.description('Information for the Logical CPUs'),
                ),
                maxClockSpeedKhz: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The max CPU clock speed in kHz.'),
                ),
                model: v.pipe(v.string(), v.description('The CPU model name.')),
              }),
            ),
            v.description('CPU specs for a CPU.'),
          ),
        ),
        v.description('Information regarding CPU specs in the device.'),
      ),
    ),
    cpuStatusReports: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              cpuTemperatureInfo: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      label: v.pipe(v.string(), v.description('CPU label')),
                      temperature: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('Temperature in Celsius degrees.'),
                      ),
                    }),
                  ),
                ),
                v.description('A list of CPU temperature samples.'),
              ),
              cpuUtilizationPercentageInfo: v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              reportTime: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date and time the report was received.'),
              ),
            }),
          ),
        ),
        v.description('Reports of CPU utilization and temperature (Read-only)'),
      ),
    ),
    deprovisionReason: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('(Read-only) Deprovision reason.'),
      ),
    ),
    deviceFiles: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              createTime: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date and time the file was created'),
              ),
              downloadUrl: v.pipe(v.string(), v.description('File download URL')),
              name: v.pipe(v.string(), v.description('File name')),
              type: v.pipe(v.string(), v.description('File type')),
            }),
          ),
        ),
        v.description('A list of device files to download (Read-only)'),
      ),
    ),
    deviceId: v.optional(v.pipe(v.string(), v.description('The unique ID of the Chrome device.'))),
    deviceLicenseType: v.optional(
      v.pipe(
        v.picklist([
          'deviceLicenseTypeUnspecified',
          'enterprise',
          'enterpriseUpgrade',
          'educationUpgrade',
          'education',
          'kioskUpgrade',
        ]),
        v.description('Output only. Device license type.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    diskVolumeReports: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              volumeInfo: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      storageFree: v.pipe(v.string(), v.description('Free disk space [in bytes]')),
                      storageTotal: v.pipe(
                        v.string(),
                        v.description('Total disk space [in bytes]'),
                      ),
                      volumeId: v.pipe(v.string(), v.description('Volume id')),
                    }),
                  ),
                ),
                v.description('Disk volumes'),
              ),
            }),
          ),
        ),
        v.description('Reports of disk space and other info about mounted/connected volumes.'),
      ),
    ),
    dockMacAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    ethernetMacAddress: v.optional(
      v.pipe(
        v.string(),
        v.description("The device's MAC address on the ethernet network interface."),
      ),
    ),
    ethernetMacAddress0: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
        ),
      ),
    ),
    firmwareVersion: v.optional(
      v.pipe(v.string(), v.description("The Chrome device's firmware version.")),
    ),
    firstEnrollmentTime: v.optional(
      v.pipe(
        v.string(),
        v.description('Date and time for the first time the device was enrolled.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#chromeosdevice'),
      v.description(
        'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
      ),
    ),
    lastDeprovisionTimestamp: v.optional(
      v.pipe(
        v.string(),
        v.description('(Read-only) Date and time for the last deprovision of the device.'),
      ),
    ),
    lastEnrollmentTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time the device was last enrolled (Read-only)'),
      ),
    ),
    lastKnownNetwork: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ipAddress: v.pipe(v.string(), v.description('The IP address.')),
                wanIpAddress: v.pipe(v.string(), v.description('The WAN IP address.')),
              }),
            ),
            v.description('Information for an ip address.'),
          ),
        ),
        v.description('Contains last known network (Read-only)'),
      ),
    ),
    lastSync: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
        ),
      ),
    ),
    macAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
        ),
      ),
    ),
    manufactureDate: v.optional(
      v.pipe(
        v.string(),
        v.description('(Read-only) The date the device was manufactured in yyyy-mm-dd format.'),
      ),
    ),
    meid: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
        ),
      ),
    ),
    model: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The device's model information. If the device does not have this information, this property is not included in the response.",
        ),
      ),
    ),
    notes: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
        ),
      ),
    ),
    orderNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The device's order number. Only devices directly purchased from Google have an order number.",
        ),
      ),
    ),
    orgUnitId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
        ),
      ),
    ),
    orgUnitPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
        ),
      ),
    ),
    osUpdateStatus: v.optional(
      v.pipe(OsUpdateStatusSchema, v.description('The status of the OS updates for the device.')),
    ),
    osVersion: v.optional(
      v.pipe(v.string(), v.description("The Chrome device's operating system version.")),
    ),
    platformVersion: v.optional(
      v.pipe(v.string(), v.description("The Chrome device's platform version.")),
    ),
    recentUsers: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description(
                    "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
                  ),
                ),
                type: v.pipe(v.string(), v.description('The type of the user.')),
              }),
            ),
            v.description(
              'A list of recent device users, in descending order, by last login time.',
            ),
          ),
        ),
        v.description('A list of recent device users, in descending order, by last login time.'),
      ),
    ),
    screenshotFiles: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              createTime: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date and time the file was created'),
              ),
              downloadUrl: v.pipe(v.string(), v.description('File download URL')),
              name: v.pipe(v.string(), v.description('File name')),
              type: v.pipe(v.string(), v.description('File type')),
            }),
          ),
        ),
        v.description(
          'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
        ),
      ),
    ),
    serialNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
        ),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('The status of the device.'))),
    supportEndDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Final date the device will be supported (Read-only)'),
      ),
    ),
    systemRamFreeReports: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              reportTime: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date and time the report was received.'),
              ),
              systemRamFreeInfo: v.array(v.string()),
            }),
          ),
        ),
        v.description('Reports of amounts of available RAM memory (Read-only)'),
      ),
    ),
    systemRamTotal: v.optional(
      v.pipe(v.string(), v.description('Total RAM on the device [in bytes] (Read-only)')),
    ),
    tpmVersionInfo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            family: v.pipe(
              v.string(),
              v.description(
                'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
              ),
            ),
            firmwareVersion: v.pipe(v.string(), v.description('TPM firmware version.')),
            manufacturer: v.pipe(v.string(), v.description('TPM manufacturer code.')),
            specLevel: v.pipe(
              v.string(),
              v.description(
                'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
              ),
            ),
            tpmModel: v.pipe(v.string(), v.description('TPM model number.')),
            vendorSpecific: v.pipe(
              v.string(),
              v.description('Vendor-specific information such as Vendor ID.'),
            ),
          }),
        ),
        v.description('Trusted Platform Module (TPM) (Read-only)'),
      ),
    ),
    willAutoRenew: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
        ),
      ),
    ),
  }),
  v.description(
    "Google Chrome devices run on the [Chrome OS](https://support.google.com/chromeos). For more information about common API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices).",
  ),
)

export type ChromeOsDevice = v.InferOutput<typeof ChromeOsDeviceSchema>

export const ChromeOsDeviceActionSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(v.string(), v.description('Action to be taken on the Chrome OS device.')),
      deprovisionReason: v.pipe(
        v.string(),
        v.description(
          'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
        ),
      ),
    }),
  ),
  v.description('Data about an update to the status of a Chrome OS device.'),
)

export type ChromeOsDeviceAction = v.InferOutput<typeof ChromeOsDeviceActionSchema>

export const ChromeOsDevicesSchema = v.object({
  chromeosdevices: v.optional(
    v.pipe(v.array(ChromeOsDeviceSchema), v.description('A list of Chrome OS Device objects.')),
  ),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#chromeosdevices'),
    v.description('Kind of resource this is.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Token used to access the next page of this result. To access the next page, use this token's value in the `pageToken` query string of this request.",
      ),
    ),
  ),
})

export type ChromeOsDevices = v.InferOutput<typeof ChromeOsDevicesSchema>

export const ChromeOsMoveDevicesToOuSchema = v.partial(
  v.object({
    deviceIds: v.pipe(v.array(v.string()), v.description('Chrome OS devices to be moved to OU')),
  }),
)

export type ChromeOsMoveDevicesToOu = v.InferOutput<typeof ChromeOsMoveDevicesToOuSchema>

export const CustomerPostalAddressSchema = v.partial(
  v.object({
    addressLine1: v.pipe(
      v.string(),
      v.description(
        "A customer's physical address. The address can be composed of one to three lines.",
      ),
    ),
    addressLine2: v.pipe(v.string(), v.description('Address line 2 of the address.')),
    addressLine3: v.pipe(v.string(), v.description('Address line 3 of the address.')),
    contactName: v.pipe(v.string(), v.description("The customer contact's name.")),
    countryCode: v.pipe(
      v.string(),
      v.description(
        'This is a required property. For `countryCode` information see the [ISO 3166 country code elements](https://www.iso.org/iso/country_codes.htm).',
      ),
    ),
    locality: v.pipe(
      v.string(),
      v.description(
        'Name of the locality. An example of a locality value is the city of `San Francisco`.',
      ),
    ),
    organizationName: v.pipe(v.string(), v.description('The company or company division name.')),
    postalCode: v.pipe(
      v.string(),
      v.description(
        'The postal code. A postalCode example is a postal zip code such as `10009`. This is in accordance with - http: //portablecontacts.net/draft-spec.html#address_element.',
      ),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        'Name of the region. An example of a region value is `NY` for the state of New York.',
      ),
    ),
  }),
)

export type CustomerPostalAddress = v.InferOutput<typeof CustomerPostalAddressSchema>

export const CustomerSchema = v.object({
  alternateEmail: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
      ),
    ),
  ),
  customerCreationTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The customer's creation time (Readonly)"),
    ),
  ),
  customerDomain: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
      ),
    ),
  ),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description("The unique ID for the customer's Google Workspace account. (Readonly)"),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#customer'),
    v.description('Identifies the resource as a customer. Value: `admin#directory#customer`'),
  ),
  language: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
      ),
    ),
  ),
  phoneNumber: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      ),
    ),
  ),
  postalAddress: v.optional(
    v.pipe(
      CustomerPostalAddressSchema,
      v.description("The customer's postal address information."),
    ),
  ),
})

export type Customer = v.InferOutput<typeof CustomerSchema>

export const DirectoryChromeosdevicesCommandResultSchema = v.pipe(
  v.partial(
    v.object({
      commandResultPayload: v.pipe(
        v.string(),
        v.description(
          'The payload for the command result. The following commands respond with a payload: * `DEVICE_START_CRD_SESSION`: Payload is a stringified JSON object in the form: { "url": url }. The URL provides a link to the Chrome Remote Desktop session.',
        ),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'The error message with a short explanation as to why the command failed. Only present if the command failed.',
        ),
      ),
      executeTime: v.pipe(
        v.string(),
        v.description('The time at which the command was executed or failed to execute.'),
      ),
      result: v.pipe(
        v.picklist(['COMMAND_RESULT_TYPE_UNSPECIFIED', 'IGNORED', 'FAILURE', 'SUCCESS']),
        v.description('The result of the command.'),
      ),
    }),
  ),
  v.description('The result of executing a command.'),
)

export type DirectoryChromeosdevicesCommandResult = v.InferOutput<
  typeof DirectoryChromeosdevicesCommandResultSchema
>

export const DirectoryChromeosdevicesCommandSchema = v.pipe(
  v.partial(
    v.object({
      commandExpireTime: v.pipe(
        v.string(),
        v.description(
          "The time at which the command will expire. If the device doesn't execute the command within this time the command will become expired.",
        ),
      ),
      commandId: v.pipe(v.string(), v.description('Unique ID of a device command.')),
      commandResult: v.pipe(
        DirectoryChromeosdevicesCommandResultSchema,
        v.description('The result of the command execution.'),
      ),
      issueTime: v.pipe(
        v.string(),
        v.description('The timestamp when the command was issued by the admin.'),
      ),
      payload: v.pipe(v.string(), v.description('The payload that the command specified, if any.')),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'EXPIRED',
          'CANCELLED',
          'SENT_TO_CLIENT',
          'ACKED_BY_CLIENT',
          'EXECUTED_BY_CLIENT',
        ]),
        v.description('Indicates the command state.'),
      ),
      type: v.pipe(
        v.picklist([
          'COMMAND_TYPE_UNSPECIFIED',
          'REBOOT',
          'TAKE_A_SCREENSHOT',
          'SET_VOLUME',
          'WIPE_USERS',
          'REMOTE_POWERWASH',
          'DEVICE_START_CRD_SESSION',
          'CAPTURE_LOGS',
          'FETCH_SUPPORT_PACKET',
        ]),
        v.description('The type of the command.'),
      ),
    }),
  ),
  v.description('Information regarding a command that was issued to a device.'),
)

export type DirectoryChromeosdevicesCommand = v.InferOutput<
  typeof DirectoryChromeosdevicesCommandSchema
>

export const DirectoryChromeosdevicesIssueCommandRequestSchema = v.pipe(
  v.partial(
    v.object({
      commandType: v.pipe(
        v.picklist([
          'COMMAND_TYPE_UNSPECIFIED',
          'REBOOT',
          'TAKE_A_SCREENSHOT',
          'SET_VOLUME',
          'WIPE_USERS',
          'REMOTE_POWERWASH',
          'DEVICE_START_CRD_SESSION',
          'CAPTURE_LOGS',
          'FETCH_SUPPORT_PACKET',
        ]),
        v.description('The type of command.'),
      ),
      payload: v.pipe(
        v.string(),
        v.description(
          'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
        ),
      ),
    }),
  ),
  v.description('A request for issuing a command.'),
)

export type DirectoryChromeosdevicesIssueCommandRequest = v.InferOutput<
  typeof DirectoryChromeosdevicesIssueCommandRequestSchema
>

export const DirectoryChromeosdevicesIssueCommandResponseSchema = v.pipe(
  v.partial(
    v.object({
      commandId: v.pipe(
        v.string(),
        v.description('The unique ID of the issued command, used to retrieve the command status.'),
      ),
    }),
  ),
  v.description('A response for issuing a command.'),
)

export type DirectoryChromeosdevicesIssueCommandResponse = v.InferOutput<
  typeof DirectoryChromeosdevicesIssueCommandResponseSchema
>

export const DomainAliasSchema = v.object({
  creationTime: v.optional(
    v.pipe(v.string(), v.description('The creation time of the domain alias. (Read-only).')),
  ),
  domainAliasName: v.optional(v.pipe(v.string(), v.description('The domain alias name.'))),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#domainAlias'),
    v.description('Kind of resource this is.'),
  ),
  parentDomainName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
      ),
    ),
  ),
  verified: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates the verification state of a domain alias. (Read-only)'),
    ),
  ),
})

export type DomainAlias = v.InferOutput<typeof DomainAliasSchema>

export const DomainAliasesSchema = v.object({
  domainAliases: v.optional(
    v.pipe(v.array(DomainAliasSchema), v.description('A list of domain alias objects.')),
  ),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#domainAliases'),
    v.description('Kind of resource this is.'),
  ),
})

export type DomainAliases = v.InferOutput<typeof DomainAliasesSchema>

export const DomainsSchema = v.object({
  creationTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
      ),
    ),
  ),
  domainAliases: v.optional(
    v.pipe(
      v.array(DomainAliasSchema),
      v.description('A list of domain alias objects. (Read-only)'),
    ),
  ),
  domainName: v.optional(v.pipe(v.string(), v.description('The domain name of the customer.'))),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  isPrimary: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if the domain is a primary domain (Read-only).')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#domain'),
    v.description('Kind of resource this is.'),
  ),
  verified: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates the verification state of a domain. (Read-only).'),
    ),
  ),
})

export type Domains = v.InferOutput<typeof DomainsSchema>

export const Domains2Schema = v.object({
  domains: v.optional(v.pipe(v.array(DomainsSchema), v.description('A list of domain objects.'))),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#domains'),
    v.description('Kind of resource this is.'),
  ),
})

export type Domains2 = v.InferOutput<typeof Domains2Schema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FeatureSchema = v.pipe(
  v.object({
    etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#resources#features#Feature'),
      v.description('Kind of resource this is.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of the feature.'))),
  }),
  v.description('JSON template for Feature object in Directory API.'),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const FeatureInstanceSchema = v.pipe(
  v.partial(
    v.object({
      feature: v.pipe(
        FeatureSchema,
        v.description(
          'The feature that this is an instance of. A calendar resource may have multiple instances of a feature.',
        ),
      ),
    }),
  ),
  v.description('JSON template for a feature instance.'),
)

export type FeatureInstance = v.InferOutput<typeof FeatureInstanceSchema>

export const FeatureRenameSchema = v.partial(
  v.object({ newName: v.pipe(v.string(), v.description('New name of the feature.')) }),
)

export type FeatureRename = v.InferOutput<typeof FeatureRenameSchema>

export const FeaturesSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    features: v.optional(
      v.pipe(v.array(FeatureSchema), v.description('The Features in this page of results.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#resources#features#featuresList'),
      v.description('Kind of resource this is.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('Public API: Resources.features'),
)

export type Features = v.InferOutput<typeof FeaturesSchema>

export const GroupSchema = v.pipe(
  v.object({
    adminCreated: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
        ),
      ),
    ),
    aliases: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
        ),
      ),
    ),
    directMembersCount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#group'),
      v.description(
        'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description("The group's display name."))),
    nonEditableAliases: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
      ),
    ),
  }),
  v.description(
    "Google Groups provide your users the ability to send messages to groups of people using the group's email address. For more information about common tasks, see the [Developer's Guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-groups). For information about other types of groups, see the [Cloud Identity Groups API documentation](https://cloud.google.com/identity/docs/groups). Note: The user calling the API (or being impersonated by a service account) must have an assigned [role](https://developers.google.com/admin-sdk/directory/v1/guides/manage-roles) that includes Admin API Groups permissions, such as Super Admin or Groups Admin.",
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupAliasSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(v.string(), v.description('The alias email address.')),
      etag: v.pipe(v.string(), v.description('ETag of the resource.')),
      id: v.pipe(v.string(), v.description('The unique ID of the group.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
        ),
      ),
      primaryEmail: v.pipe(v.string(), v.description('The primary email address of the group.')),
    }),
  ),
  v.description('The Directory API manages aliases, which are alternative email addresses.'),
)

export type GroupAlias = v.InferOutput<typeof GroupAliasSchema>

export const GroupsSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  groups: v.optional(v.pipe(v.array(GroupSchema), v.description('A list of group objects.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#groups'),
    v.description('Kind of resource this is.'),
  ),
  nextPageToken: v.optional(
    v.pipe(v.string(), v.description('Token used to access next page of this result.')),
  ),
})

export type Groups = v.InferOutput<typeof GroupsSchema>

export const ListPrintServersResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token that can be sent as `page_token` in a request to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      ),
    ),
    printServers: v.pipe(v.array(PrintServerSchema), v.description('List of print servers.')),
  }),
)

export type ListPrintServersResponse = v.InferOutput<typeof ListPrintServersResponseSchema>

export const PrinterModelSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('Display name. eq. "Brother MFC-8840D"')),
      makeAndModel: v.pipe(
        v.string(),
        v.description(
          'Make and model as represented in "make_and_model" field in Printer object. eq. "brother mfc-8840d"',
        ),
      ),
      manufacturer: v.pipe(v.string(), v.description('Manufacturer. eq. "Brother"')),
    }),
  ),
  v.description('Printer manufacturer and model'),
)

export type PrinterModel = v.InferOutput<typeof PrinterModelSchema>

export const ListPrinterModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      printerModels: v.pipe(
        v.array(PrinterModelSchema),
        v.description(
          'Printer models that are currently allowed to be configured for ChromeOs. Some printers may be added or removed over time.',
        ),
      ),
    }),
  ),
  v.description('Response for listing allowed printer models.'),
)

export type ListPrinterModelsResponse = v.InferOutput<typeof ListPrinterModelsResponseSchema>

export const ListPrintersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      printers: v.pipe(
        v.array(PrinterSchema),
        v.description(
          'List of printers. If `org_unit_id` was given in the request, then only printers visible for this OU will be returned. If `org_unit_id` was not given in the request, then all printers will be returned.',
        ),
      ),
    }),
  ),
  v.description('Response for listing printers.'),
)

export type ListPrintersResponse = v.InferOutput<typeof ListPrintersResponseSchema>

export const MemberSchema = v.pipe(
  v.object({
    delivery_settings: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#member'),
      v.description(
        'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
      ),
    ),
    role: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
        ),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('Status of member (Immutable)'))),
    type: v.optional(v.pipe(v.string(), v.description('The type of group member.'))),
  }),
  v.description(
    "A Google Groups member can be a user or another group. This member can be inside or outside of your account's domains. For more information about common group member tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-group-members).",
  ),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MembersSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#members'),
    v.description('Kind of resource this is.'),
  ),
  members: v.optional(v.pipe(v.array(MemberSchema), v.description('A list of member objects.'))),
  nextPageToken: v.optional(
    v.pipe(v.string(), v.description('Token used to access next page of this result.')),
  ),
})

export type Members = v.InferOutput<typeof MembersSchema>

export const MembersHasMemberSchema = v.pipe(
  v.partial(
    v.object({
      isMember: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the given user is a member of the group. Membership can be direct or nested.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('JSON template for Has Member response in Directory API.'),
)

export type MembersHasMember = v.InferOutput<typeof MembersHasMemberSchema>

export const MobileDeviceSchema = v.pipe(
  v.object({
    adbStatus: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Adb (USB debugging) enabled or disabled on device (Read-only)'),
      ),
    ),
    applications: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              displayName: v.pipe(
                v.string(),
                v.description("The application's display name. An example is `Browser`."),
              ),
              packageName: v.pipe(
                v.string(),
                v.description(
                  "The application's package name. An example is `com.android.browser`.",
                ),
              ),
              permission: v.pipe(
                v.array(v.string()),
                v.description(
                  "The list of permissions of this application. These can be either a standard Android permission or one defined by the application, and are found in an application's [Android manifest](https://developer.android.com/guide/topics/manifest/uses-permission-element.html). Examples of a Calendar application's permissions are `READ_CALENDAR`, or `MANAGE_ACCOUNTS`.",
                ),
              ),
              versionCode: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The application's version code. An example is `13`."),
              ),
              versionName: v.pipe(
                v.string(),
                v.description("The application's version name. An example is `3.2-140714`."),
              ),
            }),
          ),
        ),
        v.description(
          'The list of applications installed on an Android mobile device. It is not applicable to Google Sync and iOS devices. The list includes any Android applications that access Google Workspace data. When updating an applications list, it is important to note that updates replace the existing list. If the Android device has two existing applications and the API updates the list with five applications, the is now the updated list of five applications.',
        ),
      ),
    ),
    basebandVersion: v.optional(
      v.pipe(v.string(), v.description("The device's baseband version.")),
    ),
    bootloaderVersion: v.optional(
      v.pipe(v.string(), v.description('Mobile Device Bootloader version (Read-only)')),
    ),
    brand: v.optional(v.pipe(v.string(), v.description('Mobile Device Brand (Read-only)'))),
    buildNumber: v.optional(
      v.pipe(v.string(), v.description("The device's operating system build number.")),
    ),
    defaultLanguage: v.optional(
      v.pipe(v.string(), v.description('The default locale used on the device.')),
    ),
    developerOptionsStatus: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Developer options enabled or disabled on device (Read-only)'),
      ),
    ),
    deviceCompromisedStatus: v.optional(
      v.pipe(v.string(), v.description('The compromised device status.')),
    ),
    deviceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The serial number for a Google Sync mobile device. For Android and iOS devices, this is a software generated unique identifier.',
        ),
      ),
    ),
    devicePasswordStatus: v.optional(
      v.pipe(v.string(), v.description('DevicePasswordStatus (Read-only)')),
    ),
    email: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "The list of the owner's email addresses. If your application needs the current list of user emails, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For additional information, see the [retrieve a user](/admin-sdk/directory/v1/guides/manage-users#get_user) method.",
        ),
      ),
    ),
    encryptionStatus: v.optional(
      v.pipe(v.string(), v.description('Mobile Device Encryption Status (Read-only)')),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    firstSync: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time the device was first synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
        ),
      ),
    ),
    hardware: v.optional(v.pipe(v.string(), v.description('Mobile Device Hardware (Read-only)'))),
    hardwareId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The IMEI/MEID unique identifier for Android hardware. It is not applicable to Google Sync devices. When adding an Android mobile device, this is an optional property. When updating one of these devices, this is a read-only property.',
        ),
      ),
    ),
    imei: v.optional(v.pipe(v.string(), v.description("The device's IMEI number."))),
    kernelVersion: v.optional(v.pipe(v.string(), v.description("The device's kernel version."))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#mobiledevice'),
      v.description(
        'The type of the API resource. For Mobiledevices resources, the value is `admin#directory#mobiledevice`.',
      ),
    ),
    lastSync: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
        ),
      ),
    ),
    managedAccountIsOnOwnerProfile: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Boolean indicating if this account is on owner/primary profile or not.'),
      ),
    ),
    manufacturer: v.optional(
      v.pipe(v.string(), v.description('Mobile Device manufacturer (Read-only)')),
    ),
    meid: v.optional(v.pipe(v.string(), v.description("The device's MEID number."))),
    model: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The mobile device's model name, for example Nexus S. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile=devices#update_mobile_device).",
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "The list of the owner's user names. If your application needs the current list of device owner names, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For more information about retrieving mobile device user information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-users#get_user).",
        ),
      ),
    ),
    networkOperator: v.optional(
      v.pipe(
        v.string(),
        v.description('Mobile Device mobile or network operator (if available) (Read-only)'),
      ),
    ),
    os: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The mobile device's operating system, for example IOS 4.3 or Android 2.3.5. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
        ),
      ),
    ),
    otherAccountsInfo: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The list of accounts added on device (Read-only)'),
      ),
    ),
    privilege: v.optional(v.pipe(v.string(), v.description('DMAgentPermission (Read-only)'))),
    releaseVersion: v.optional(
      v.pipe(v.string(), v.description('Mobile Device release version version (Read-only)')),
    ),
    resourceId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique ID the API service uses to identify the mobile device.'),
      ),
    ),
    securityPatchLevel: v.optional(
      v.pipe(v.string(), v.description('Mobile Device Security patch level (Read-only)')),
    ),
    serialNumber: v.optional(v.pipe(v.string(), v.description("The device's serial number."))),
    status: v.optional(v.pipe(v.string(), v.description("The device's status."))),
    supportsWorkProfile: v.optional(
      v.pipe(v.boolean(), v.description('Work profile supported on device (Read-only)')),
    ),
    type: v.optional(v.pipe(v.string(), v.description('The type of mobile device.'))),
    unknownSourcesStatus: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Unknown sources enabled or disabled on device (Read-only)'),
      ),
    ),
    userAgent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Gives information about the device such as `os` version. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
        ),
      ),
    ),
    wifiMacAddress: v.optional(
      v.pipe(v.string(), v.description("The device's MAC address on Wi-Fi networks.")),
    ),
  }),
  v.description(
    "Google Workspace Mobile Management includes Android, [Google Sync](https://support.google.com/a/answer/135937), and iOS devices. For more information about common group mobile device API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices.html).",
  ),
)

export type MobileDevice = v.InferOutput<typeof MobileDeviceSchema>

export const MobileDeviceActionSchema = v.partial(
  v.object({
    action: v.pipe(v.string(), v.description('The action to be performed on the device.')),
  }),
)

export type MobileDeviceAction = v.InferOutput<typeof MobileDeviceActionSchema>

export const MobileDevicesSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#mobiledevices'),
    v.description('Kind of resource this is.'),
  ),
  mobiledevices: v.optional(
    v.pipe(v.array(MobileDeviceSchema), v.description('A list of Mobile Device objects.')),
  ),
  nextPageToken: v.optional(
    v.pipe(v.string(), v.description('Token used to access next page of this result.')),
  ),
})

export type MobileDevices = v.InferOutput<typeof MobileDevicesSchema>

export const OrgUnitSchema = v.pipe(
  v.object({
    blockInheritance: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the organizational unit.')),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#orgUnit'),
      v.description(
        'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
        ),
      ),
    ),
    orgUnitId: v.optional(
      v.pipe(v.string(), v.description('The unique ID of the organizational unit.')),
    ),
    orgUnitPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
        ),
      ),
    ),
    parentOrgUnitId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
        ),
      ),
    ),
    parentOrgUnitPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
        ),
      ),
    ),
  }),
  v.description(
    "Managing your account's organizational units allows you to configure your users' access to services and custom settings. For more information about common organizational unit tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-org-units.html). The customer's organizational unit hierarchy is limited to 35 levels of depth.",
  ),
)

export type OrgUnit = v.InferOutput<typeof OrgUnitSchema>

export const OrgUnitsSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#orgUnits'),
    v.description(
      'The type of the API resource. For Org Unit resources, the type is `admin#directory#orgUnits`.',
    ),
  ),
  organizationUnits: v.optional(
    v.pipe(v.array(OrgUnitSchema), v.description('A list of organizational unit objects.')),
  ),
})

export type OrgUnits = v.InferOutput<typeof OrgUnitsSchema>

type PrivilegeType = {
  childPrivileges?: PrivilegeType[] | undefined
  etag?: string | undefined
  isOuScopable?: boolean | undefined
  kind?: string | undefined
  privilegeName?: string | undefined
  serviceId?: string | undefined
  serviceName?: string | undefined
}

export const PrivilegeSchema: v.GenericSchema<PrivilegeType> = v.object({
  childPrivileges: v.optional(
    v.pipe(
      v.array(v.lazy(() => PrivilegeSchema)),
      v.description(
        'A list of child privileges. Privileges for a service form a tree. Each privilege can have a list of child privileges; this list is empty for a leaf privilege.',
      ),
    ),
  ),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  isOuScopable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If the privilege can be restricted to an organization unit.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#privilege'),
    v.description('The type of the API resource. This is always `admin#directory#privilege`.'),
  ),
  privilegeName: v.optional(v.pipe(v.string(), v.description('The name of the privilege.'))),
  serviceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
      ),
    ),
  ),
  serviceName: v.optional(
    v.pipe(v.string(), v.description('The name of the service this privilege is for.')),
  ),
})

export type Privilege = v.InferOutput<typeof PrivilegeSchema>

export const PrivilegesSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  items: v.optional(
    v.pipe(v.array(PrivilegeSchema), v.description('A list of Privilege resources.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#privileges'),
    v.description('The type of the API resource. This is always `admin#directory#privileges`.'),
  ),
})

export type Privileges = v.InferOutput<typeof PrivilegesSchema>

export const RoleSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  isSuperAdminRole: v.optional(
    v.pipe(v.boolean(), v.description('Returns `true` if the role is a super admin role.')),
  ),
  isSystemRole: v.optional(
    v.pipe(v.boolean(), v.description('Returns `true` if this is a pre-defined system role.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#role'),
    v.description('The type of the API resource. This is always `admin#directory#role`.'),
  ),
  roleDescription: v.optional(
    v.pipe(v.string(), v.description('A short description of the role.')),
  ),
  roleId: v.optional(v.pipe(v.string(), v.description('ID of the role.'))),
  roleName: v.optional(v.pipe(v.string(), v.description('Name of the role.'))),
  rolePrivileges: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            privilegeName: v.pipe(v.string(), v.description('The name of the privilege.')),
            serviceId: v.pipe(
              v.string(),
              v.description(
                'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
              ),
            ),
          }),
        ),
      ),
      v.description('The set of privileges that are granted to this role.'),
    ),
  ),
})

export type Role = v.InferOutput<typeof RoleSchema>

export const RoleAssignmentSchema = v.pipe(
  v.object({
    assignedTo: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
        ),
      ),
    ),
    assigneeType: v.optional(
      v.pipe(
        v.picklist(['user', 'group']),
        v.description('Output only. The type of the assignee (`USER` or `GROUP`).'),
        v.metadata({ readOnly: true }),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#roleAssignment'),
      v.description(
        'The type of the API resource. This is always `admin#directory#roleAssignment`.',
      ),
    ),
    orgUnitId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
        ),
      ),
    ),
    roleAssignmentId: v.optional(v.pipe(v.string(), v.description('ID of this roleAssignment.'))),
    roleId: v.optional(v.pipe(v.string(), v.description('The ID of the role that is assigned.'))),
    scopeType: v.optional(
      v.pipe(v.string(), v.description('The scope in which this role is assigned.')),
    ),
  }),
  v.description('Defines an assignment of a role.'),
)

export type RoleAssignment = v.InferOutput<typeof RoleAssignmentSchema>

export const RoleAssignmentsSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  items: v.optional(
    v.pipe(v.array(RoleAssignmentSchema), v.description('A list of RoleAssignment resources.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#roleAssignments'),
    v.description(
      'The type of the API resource. This is always `admin#directory#roleAssignments`.',
    ),
  ),
  nextPageToken: v.optional(v.string()),
})

export type RoleAssignments = v.InferOutput<typeof RoleAssignmentsSchema>

export const RolesSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  items: v.optional(v.pipe(v.array(RoleSchema), v.description('A list of Role resources.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#roles'),
    v.description('The type of the API resource. This is always `admin#directory#roles`.'),
  ),
  nextPageToken: v.optional(v.string()),
})

export type Roles = v.InferOutput<typeof RolesSchema>

export const SchemaFieldSpecSchema = v.pipe(
  v.object({
    displayName: v.optional(v.pipe(v.string(), v.description('Display Name of the field.'))),
    etag: v.optional(v.pipe(v.string(), v.description('The ETag of the field.'))),
    fieldId: v.optional(
      v.pipe(v.string(), v.description('The unique identifier of the field (Read-only)')),
    ),
    fieldName: v.optional(v.pipe(v.string(), v.description('The name of the field.'))),
    fieldType: v.optional(v.pipe(v.string(), v.description('The type of the field.'))),
    indexed: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Boolean specifying whether the field is indexed or not. Default: `true`.'),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#schema#fieldspec'),
      v.description(
        'The kind of resource this is. For schema fields this is always `admin#directory#schema#fieldspec`.',
      ),
    ),
    multiValued: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A boolean specifying whether this is a multi-valued field or not. Default: `false`.',
        ),
      ),
    ),
    numericIndexingSpec: v.optional(
      v.pipe(
        v.partial(
          v.object({
            maxValue: v.pipe(
              v.number(),
              v.description(
                'Maximum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
              ),
            ),
            minValue: v.pipe(
              v.number(),
              v.description(
                'Minimum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
              ),
            ),
          }),
        ),
        v.description(
          'Indexing spec for a numeric field. By default, only exact match queries will be supported for numeric fields. Setting the `numericIndexingSpec` allows range queries to be supported.',
        ),
      ),
    ),
    readAccessType: v.pipe(
      v.optional(v.string(), 'ALL_DOMAIN_USERS'),
      v.description(
        'Specifies who can view values of this field. See [Retrieve users as a non-administrator](/admin-sdk/directory/v1/guides/manage-users#retrieve_users_non_admin) for more information. Note: It may take up to 24 hours for changes to this field to be reflected.',
      ),
    ),
  }),
  v.description(
    'You can use schemas to add custom fields to user profiles. You can use these fields to store information such as the projects your users work on, their physical locations, their hire dates, or whatever else fits your business needs. For more information, see [Custom User Fields](/admin-sdk/directory/v1/guides/manage-schemas).',
  ),
)

export type SchemaFieldSpec = v.InferOutput<typeof SchemaFieldSpecSchema>

export const SchemaSchema = v.pipe(
  v.object({
    displayName: v.optional(v.pipe(v.string(), v.description('Display name for the schema.'))),
    etag: v.optional(v.pipe(v.string(), v.description('The ETag of the resource.'))),
    fields: v.optional(
      v.pipe(v.array(SchemaFieldSpecSchema), v.description('A list of fields in the schema.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#schema'),
      v.description('Kind of resource this is.'),
    ),
    schemaId: v.optional(
      v.pipe(v.string(), v.description('The unique identifier of the schema (Read-only)')),
    ),
    schemaName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
        ),
      ),
    ),
  }),
  v.description(
    'The type of API resource. For Schema resources, this is always `admin#directory#schema`.',
  ),
)

export type Schema = v.InferOutput<typeof SchemaSchema>

export const SchemasSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#schemas'),
      v.description('Kind of resource this is.'),
    ),
    schemas: v.optional(
      v.pipe(v.array(SchemaSchema), v.description('A list of UserSchema objects.')),
    ),
  }),
  v.description('JSON response template for List Schema operation in Directory API.'),
)

export type Schemas = v.InferOutput<typeof SchemasSchema>

export const TokenSchema = v.pipe(
  v.object({
    anonymous: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the application is registered with Google. The value is `true` if the application has an anonymous Client ID.',
        ),
      ),
    ),
    clientId: v.optional(
      v.pipe(v.string(), v.description('The Client ID of the application the token is issued to.')),
    ),
    displayText: v.optional(
      v.pipe(
        v.string(),
        v.description('The displayable name of the application the token is issued to.'),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#token'),
      v.description('The type of the API resource. This is always `admin#directory#token`.'),
    ),
    nativeApp: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the token is issued to an installed application. The value is `true` if the application is installed to a desktop or mobile device.',
        ),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of authorization scopes the application is granted.'),
      ),
    ),
    userKey: v.optional(
      v.pipe(v.string(), v.description('The unique ID of the user that issued the token.')),
    ),
  }),
  v.description('JSON template for token resource in Directory API.'),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const TokensSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    items: v.optional(v.pipe(v.array(TokenSchema), v.description('A list of Token resources.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#tokenList'),
      v.description('The type of the API resource. This is always `admin#directory#tokenList`.'),
    ),
  }),
  v.description('JSON response template for List tokens operation in Directory API.'),
)

export type Tokens = v.InferOutput<typeof TokensSchema>

export const UserCustomPropertiesSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.description(
    'JSON template for a set of custom properties (i.e. all fields in a particular schema)',
  ),
)

export type UserCustomProperties = v.InferOutput<typeof UserCustomPropertiesSchema>

export const UserNameSchema = v.partial(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description("The user's display name. Limit: 256 characters."),
    ),
    familyName: v.pipe(
      v.string(),
      v.description("The user's last name. Required when creating a user account."),
    ),
    fullName: v.pipe(
      v.string(),
      v.description("The user's full name formed by concatenating the first and last name values."),
    ),
    givenName: v.pipe(
      v.string(),
      v.description("The user's first name. Required when creating a user account."),
    ),
  }),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const UserSchema = v.pipe(
  v.object({
    addresses: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
        ),
      ),
    ),
    agreedToTerms: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    aliases: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Output only. The list of the user's alias email addresses."),
        v.metadata({ readOnly: true }),
      ),
    ),
    archived: v.optional(v.pipe(v.boolean(), v.description('Indicates if user is archived.'))),
    changePasswordAtNextLogin: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
        ),
      ),
    ),
    creationTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's G Suite account creation time. (Read-only)"),
        v.metadata({ readOnly: true }),
      ),
    ),
    customSchemas: v.optional(
      v.pipe(
        v.record(v.string(), UserCustomPropertiesSchema),
        v.description(
          "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
        ),
      ),
    ),
    customerId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    deletionTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    emails: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
        ),
      ),
    ),
    etag: v.optional(
      v.pipe(
        v.string(),
        v.description('Output only. ETag of the resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    externalIds: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
        ),
      ),
    ),
    gender: v.optional(
      v.pipe(
        v.any(),
        v.description("The user's gender. The maximum allowed data size for this field is 1KB."),
      ),
    ),
    hashFunction: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
        ),
      ),
    ),
    ims: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
        ),
      ),
    ),
    includeInGlobalAddressList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
        ),
      ),
    ),
    ipWhitelisted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
        ),
      ),
    ),
    isAdmin: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    isDelegatedAdmin: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    isEnforcedIn2Sv: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Output only. Is 2-step verification enforced (Read-only)'),
        v.metadata({ readOnly: true }),
      ),
    ),
    isEnrolledIn2Sv: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Output only. Is enrolled in 2-step verification (Read-only)'),
        v.metadata({ readOnly: true }),
      ),
    ),
    isMailboxSetup: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    keywords: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#user'),
      v.description(
        'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    languages: v.optional(
      v.pipe(
        v.any(),
        v.description("The user's languages. The maximum allowed data size for this field is 1KB."),
      ),
    ),
    lastLoginTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's last login time. (Read-only)"),
        v.metadata({ readOnly: true }),
      ),
    ),
    locations: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "The user's locations. The maximum allowed data size for this field is 10KB.",
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        UserNameSchema,
        v.description(
          'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
        ),
      ),
    ),
    nonEditableAliases: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    notes: v.optional(v.pipe(v.any(), v.description('Notes for the user.'))),
    orgUnitPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
        ),
      ),
    ),
    organizations: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
        ),
      ),
    ),
    password: v.optional(v.pipe(v.string(), v.description("User's password"))),
    phones: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
        ),
      ),
    ),
    posixAccounts: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
        ),
      ),
    ),
    primaryEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
        ),
      ),
    ),
    recoveryEmail: v.optional(v.pipe(v.string(), v.description('Recovery email of the user.'))),
    recoveryPhone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
        ),
      ),
    ),
    relations: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
        ),
      ),
    ),
    sshPublicKeys: v.optional(v.pipe(v.any(), v.description('A list of SSH public keys.'))),
    suspended: v.optional(v.pipe(v.boolean(), v.description('Indicates if user is suspended.'))),
    suspensionReason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    thumbnailPhotoEtag: v.optional(
      v.pipe(
        v.string(),
        v.description("Output only. ETag of the user's photo (Read-only)"),
        v.metadata({ readOnly: true }),
      ),
    ),
    thumbnailPhotoUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    websites: v.optional(
      v.pipe(
        v.any(),
        v.description("The user's websites. The maximum allowed data size for this field is 2KB."),
      ),
    ),
  }),
  v.description(
    "The Directory API allows you to create and manage your account's users, user aliases, and user Google profile photos. For more information about common tasks, see the [User Accounts Developer's Guide](/admin-sdk/directory/v1/guides/manage-users.html) and the [User Aliases Developer's Guide](/admin-sdk/directory/v1/guides/manage-user-aliases.html).",
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserAboutSchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(
        v.string(),
        v.description(
          'About entry can have a type which indicates the content type. It can either be plain or html. By default, notes contents are assumed to contain plain text.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Actual value of notes.')),
    }),
  ),
  v.description('JSON template for About (notes) of a user in Directory API.'),
)

export type UserAbout = v.InferOutput<typeof UserAboutSchema>

export const UserAddressSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(v.string(), v.description('Country.')),
      countryCode: v.pipe(v.string(), v.description('Country code.')),
      customType: v.pipe(v.string(), v.description('Custom type.')),
      extendedAddress: v.pipe(v.string(), v.description('Extended Address.')),
      formatted: v.pipe(v.string(), v.description('Formatted address.')),
      locality: v.pipe(v.string(), v.description('Locality.')),
      poBox: v.pipe(v.string(), v.description('Other parts of address.')),
      postalCode: v.pipe(v.string(), v.description('Postal code.')),
      primary: v.pipe(
        v.boolean(),
        v.description(
          "If this is user's primary address. Only one entry could be marked as primary.",
        ),
      ),
      region: v.pipe(v.string(), v.description('Region.')),
      sourceIsStructured: v.pipe(
        v.boolean(),
        v.description(
          'User supplied address was structured. Structured addresses are NOT supported at this time. You might be able to write structured addresses but any values will eventually be clobbered.',
        ),
      ),
      streetAddress: v.pipe(v.string(), v.description('Street.')),
      type: v.pipe(
        v.string(),
        v.description(
          'Each entry can have a type which indicates standard values of that entry. For example address could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such type should have the CUSTOM value as type and also have a customType value.',
        ),
      ),
    }),
  ),
  v.description('JSON template for address.'),
)

export type UserAddress = v.InferOutput<typeof UserAddressSchema>

export const UserAliasSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(v.string(), v.description('The alias email address.')),
      etag: v.pipe(v.string(), v.description('ETag of the resource.')),
      id: v.pipe(v.string(), v.description('The unique ID for the user.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
        ),
      ),
      primaryEmail: v.pipe(v.string(), v.description("The user's primary email address.")),
    }),
  ),
  v.description('The Directory API manages aliases, which are alternative email addresses.'),
)

export type UserAlias = v.InferOutput<typeof UserAliasSchema>

export const UserEmailSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('Email id of the user.')),
      customType: v.pipe(v.string(), v.description('Custom Type.')),
      primary: v.pipe(
        v.boolean(),
        v.description(
          "If this is user's primary email. Only one entry could be marked as primary.",
        ),
      ),
      public_key_encryption_certificates: v.pipe(
        v.partial(
          v.object({
            certificate: v.pipe(
              v.string(),
              v.description(
                'X.509 encryption certificate in `PEM` format. Must only be an end-entity (leaf) certificate.',
              ),
            ),
            is_default: v.pipe(
              v.boolean(),
              v.description('Whether this is the default certificate for the given email address.'),
            ),
            state: v.pipe(
              v.string(),
              v.description(
                "Denotes the certificate's state in its lifecycle. Possible values are `not_yet_validated`, `valid`, `invalid`, `expired`, and `revoked`.",
              ),
            ),
          }),
        ),
        v.description(
          'Public Key Encryption Certificates. Current limit: 1 per email address, and 5 per user.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Each entry can have a type which indicates standard types of that entry. For example email could be of home, work etc. In addition to the standard type, an entry can have a custom type and can take any value Such types should have the CUSTOM value as type and also have a customType value.',
        ),
      ),
    }),
  ),
  v.description('JSON template for an email.'),
)

export type UserEmail = v.InferOutput<typeof UserEmailSchema>

export const UserExternalIdSchema = v.pipe(
  v.partial(
    v.object({
      customType: v.pipe(v.string(), v.description('Custom type.')),
      type: v.pipe(v.string(), v.description('The type of the Id.')),
      value: v.pipe(v.string(), v.description('The value of the id.')),
    }),
  ),
  v.description('JSON template for an externalId entry.'),
)

export type UserExternalId = v.InferOutput<typeof UserExternalIdSchema>

export const UserGenderSchema = v.partial(
  v.object({
    addressMeAs: v.pipe(
      v.string(),
      v.description(
        'AddressMeAs. A human-readable string containing the proper way to refer to the profile owner by humans for example he/him/his or they/them/their.',
      ),
    ),
    customGender: v.pipe(v.string(), v.description('Custom gender.')),
    type: v.pipe(v.string(), v.description('Gender.')),
  }),
)

export type UserGender = v.InferOutput<typeof UserGenderSchema>

export const UserImSchema = v.pipe(
  v.partial(
    v.object({
      customProtocol: v.pipe(v.string(), v.description('Custom protocol.')),
      customType: v.pipe(v.string(), v.description('Custom type.')),
      im: v.pipe(v.string(), v.description('Instant messenger id.')),
      primary: v.pipe(
        v.boolean(),
        v.description("If this is user's primary im. Only one entry could be marked as primary."),
      ),
      protocol: v.pipe(
        v.string(),
        v.description(
          'Protocol used in the instant messenger. It should be one of the values from ImProtocolTypes map. Similar to type it can take a CUSTOM value and specify the custom name in customProtocol field.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Each entry can have a type which indicates standard types of that entry. For example instant messengers could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such types should have the CUSTOM value as type and also have a customType value.',
        ),
      ),
    }),
  ),
  v.description('JSON template for instant messenger of an user.'),
)

export type UserIm = v.InferOutput<typeof UserImSchema>

export const UserKeywordSchema = v.pipe(
  v.partial(
    v.object({
      customType: v.pipe(v.string(), v.description('Custom Type.')),
      type: v.pipe(
        v.string(),
        v.description(
          'Each entry can have a type which indicates standard type of that entry. For example keyword could be of type occupation or outlook. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Keyword.')),
    }),
  ),
  v.description('JSON template for a keyword entry.'),
)

export type UserKeyword = v.InferOutput<typeof UserKeywordSchema>

export const UserLanguageSchema = v.pipe(
  v.partial(
    v.object({
      customLanguage: v.pipe(
        v.string(),
        v.description(
          "Other language. User can provide their own language name if there is no corresponding ISO 639 language code. If this is set, `languageCode` can't be set.",
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          "ISO 639 string representation of a language. See [Language Codes](/admin-sdk/directory/v1/languages) for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. Illegal values cause `SchemaException`. If this is set, `customLanguage` can't be set.",
        ),
      ),
      preference: v.pipe(
        v.string(),
        v.description(
          "Optional. If present, controls whether the specified `languageCode` is the user's preferred language. If `customLanguage` is set, this can't be set. Allowed values are `preferred` and `not_preferred`.",
        ),
      ),
    }),
  ),
  v.description('JSON template for a language entry.'),
)

export type UserLanguage = v.InferOutput<typeof UserLanguageSchema>

export const UserLocationSchema = v.pipe(
  v.partial(
    v.object({
      area: v.pipe(
        v.string(),
        v.description(
          "Textual location. This is most useful for display purposes to concisely describe the location. For example 'Mountain View, CA', 'Near Seattle', 'US-NYC-9TH 9A209A.''",
        ),
      ),
      buildingId: v.pipe(v.string(), v.description('Building Identifier.')),
      customType: v.pipe(v.string(), v.description('Custom Type.')),
      deskCode: v.pipe(
        v.string(),
        v.description('Most specific textual code of individual desk location.'),
      ),
      floorName: v.pipe(v.string(), v.description('Floor name/number.')),
      floorSection: v.pipe(
        v.string(),
        v.description(
          "Floor section. More specific location within the floor. For example if a floor is divided into sections 'A', 'B' and 'C' this field would identify one of those values.",
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          "Each entry can have a type which indicates standard types of that entry. For example location could be of types default and desk. In addition to standard type an entry can have a custom type and can give it any name. Such types should have 'custom' as type and also have a customType value.",
        ),
      ),
    }),
  ),
  v.description('JSON template for a location entry.'),
)

export type UserLocation = v.InferOutput<typeof UserLocationSchema>

export const UserMakeAdminSchema = v.partial(
  v.object({
    status: v.pipe(v.boolean(), v.description('Indicates the administrator status of the user.')),
  }),
)

export type UserMakeAdmin = v.InferOutput<typeof UserMakeAdminSchema>

export const UserOrganizationSchema = v.pipe(
  v.partial(
    v.object({
      costCenter: v.pipe(v.string(), v.description('The cost center of the users department.')),
      customType: v.pipe(v.string(), v.description('Custom type.')),
      department: v.pipe(v.string(), v.description('Department within the organization.')),
      description: v.pipe(v.string(), v.description('Description of the organization.')),
      domain: v.pipe(v.string(), v.description('The domain to which the organization belongs to.')),
      fullTimeEquivalent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The full-time equivalent millipercent within the organization (100000 = 100%).',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description('Location of the organization. This need not be fully qualified address.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the organization')),
      primary: v.pipe(v.boolean(), v.description("If it user's primary organization.")),
      symbol: v.pipe(v.string(), v.description('Symbol of the organization.')),
      title: v.pipe(
        v.string(),
        v.description('Title (designation) of the user in the organization.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Each entry can have a type which indicates standard types of that entry. For example organization could be of school work etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a CustomType value.',
        ),
      ),
    }),
  ),
  v.description('JSON template for an organization entry.'),
)

export type UserOrganization = v.InferOutput<typeof UserOrganizationSchema>

export const UserPhoneSchema = v.pipe(
  v.partial(
    v.object({
      customType: v.pipe(v.string(), v.description('Custom Type.')),
      primary: v.pipe(v.boolean(), v.description("If this is user's primary phone or not.")),
      type: v.pipe(
        v.string(),
        v.description(
          'Each entry can have a type which indicates standard types of that entry. For example phone could be of home_fax work mobile etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Phone number.')),
    }),
  ),
  v.description('JSON template for a phone entry.'),
)

export type UserPhone = v.InferOutput<typeof UserPhoneSchema>

export const UserPhotoSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Height of the photo in pixels.'),
    ),
  ),
  id: v.optional(
    v.pipe(v.string(), v.description('The ID the API uses to uniquely identify the user.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#user#photo'),
    v.description(
      'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
    ),
  ),
  mimeType: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
      ),
    ),
  ),
  photoData: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
      ),
    ),
  ),
  primaryEmail: v.optional(v.pipe(v.string(), v.description("The user's primary email address."))),
  width: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Width of the photo in pixels.'),
    ),
  ),
})

export type UserPhoto = v.InferOutput<typeof UserPhotoSchema>

export const UserPosixAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('A POSIX account field identifier.')),
      gecos: v.pipe(v.string(), v.description('The GECOS (user information) for this account.')),
      gid: v.pipe(v.string(), v.description('The default group ID.')),
      homeDirectory: v.pipe(
        v.string(),
        v.description('The path to the home directory for this account.'),
      ),
      operatingSystemType: v.pipe(
        v.string(),
        v.description('The operating system type for this account.'),
      ),
      primary: v.pipe(
        v.boolean(),
        v.description("If this is user's primary account within the SystemId."),
      ),
      shell: v.pipe(v.string(), v.description('The path to the login shell for this account.')),
      systemId: v.pipe(
        v.string(),
        v.description('System identifier for which account Username or Uid apply to.'),
      ),
      uid: v.pipe(v.string(), v.description('The POSIX compliant user ID.')),
      username: v.pipe(v.string(), v.description('The username of the account.')),
    }),
  ),
  v.description('JSON template for a POSIX account entry.'),
)

export type UserPosixAccount = v.InferOutput<typeof UserPosixAccountSchema>

export const UserRelationSchema = v.pipe(
  v.partial(
    v.object({
      customType: v.pipe(v.string(), v.description('Custom Type.')),
      type: v.pipe(
        v.string(),
        v.description(
          'The relation of the user. Some of the possible values are mother father sister brother manager assistant partner.',
        ),
      ),
      value: v.pipe(v.string(), v.description('The name of the relation.')),
    }),
  ),
  v.description('JSON template for a relation entry.'),
)

export type UserRelation = v.InferOutput<typeof UserRelationSchema>

export const UserSshPublicKeySchema = v.pipe(
  v.partial(
    v.object({
      expirationTimeUsec: v.pipe(
        v.string(),
        v.description('An expiration time in microseconds since epoch.'),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description('A SHA-256 fingerprint of the SSH public key. (Read-only)'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(v.string(), v.description('An SSH public key.')),
    }),
  ),
  v.description('JSON template for a POSIX account entry.'),
)

export type UserSshPublicKey = v.InferOutput<typeof UserSshPublicKeySchema>

export const UserUndeleteSchema = v.partial(
  v.object({ orgUnitPath: v.pipe(v.string(), v.description('OrgUnit of User')) }),
)

export type UserUndelete = v.InferOutput<typeof UserUndeleteSchema>

export const UserWebsiteSchema = v.pipe(
  v.partial(
    v.object({
      customType: v.pipe(v.string(), v.description('Custom Type.')),
      primary: v.pipe(v.boolean(), v.description("If this is user's primary website or not.")),
      type: v.pipe(
        v.string(),
        v.description(
          'Each entry can have a type which indicates standard types of that entry. For example website could be of home work blog etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Website.')),
    }),
  ),
  v.description('JSON template for a website entry.'),
)

export type UserWebsite = v.InferOutput<typeof UserWebsiteSchema>

export const UsersSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  kind: v.pipe(
    v.optional(v.string(), 'admin#directory#users'),
    v.description('Kind of resource this is.'),
  ),
  nextPageToken: v.optional(
    v.pipe(v.string(), v.description('Token used to access next page of this result.')),
  ),
  trigger_event: v.optional(
    v.pipe(
      v.string(),
      v.description('Event that triggered this response (only used in case of Push Response)'),
    ),
  ),
  users: v.optional(v.pipe(v.array(UserSchema), v.description('A list of user objects.'))),
})

export type Users = v.InferOutput<typeof UsersSchema>

export const VerificationCodeSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#verificationCode'),
      v.description('The type of the resource. This is always `admin#directory#verificationCode`.'),
    ),
    userId: v.optional(v.pipe(v.string(), v.description('The obfuscated unique ID of the user.'))),
    verificationCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A current verification code for the user. Invalidated or used verification codes are not returned as part of the result.',
        ),
      ),
    ),
  }),
  v.description(
    'The Directory API allows you to view, generate, and invalidate backup verification codes for a user.',
  ),
)

export type VerificationCode = v.InferOutput<typeof VerificationCodeSchema>

export const VerificationCodesSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    items: v.optional(
      v.pipe(
        v.array(VerificationCodeSchema),
        v.description('A list of verification code resources.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'admin#directory#verificationCodesList'),
      v.description(
        'The type of the resource. This is always `admin#directory#verificationCodesList`.',
      ),
    ),
  }),
  v.description('JSON response template for list verification codes operation in Directory API.'),
)

export type VerificationCodes = v.InferOutput<typeof VerificationCodesSchema>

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
  param: v.object({ customerId: v.string() }),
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
      includeChildOrgunits: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      orderBy: v.picklist([
        'annotatedLocation',
        'annotatedUser',
        'lastSync',
        'notes',
        'serialNumber',
        'status',
      ]),
      orgUnitPath: v.string(),
      pageToken: v.string(),
      projection: v.picklist(['BASIC', 'FULL']),
      query: v.string(),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: ChromeOsDevicesSchema,
})

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuHandler =
  defineHandler({
    param: v.object({ customerId: v.string() }),
    query: v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      orgUnitPath: v.string(),
    }),
    json: ChromeOsMoveDevicesToOuSchema,
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: v.object({ customerId: v.string(), deviceId: v.string() }),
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
      projection: v.picklist(['BASIC', 'FULL']),
    }),
  ),
  response: ChromeOsDeviceSchema,
})

export const putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: v.object({ customerId: v.string(), deviceId: v.string() }),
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
      projection: v.picklist(['BASIC', 'FULL']),
    }),
  ),
  json: ChromeOsDeviceSchema,
  response: ChromeOsDeviceSchema,
})

export const patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: v.object({ customerId: v.string(), deviceId: v.string() }),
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
      projection: v.picklist(['BASIC', 'FULL']),
    }),
  ),
  json: ChromeOsDeviceSchema,
  response: ChromeOsDeviceSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), deviceId: v.string(), commandId: v.string() }),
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
    response: DirectoryChromeosdevicesCommandSchema,
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommandHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), deviceId: v.string() }),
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
    json: DirectoryChromeosdevicesIssueCommandRequestSchema,
    response: DirectoryChromeosdevicesIssueCommandResponseSchema,
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), resourceId: v.string() }),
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
    json: ChromeOsDeviceActionSchema,
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusHandler =
  defineHandler({
    param: v.object({ customerId: v.string() }),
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
    json: BatchChangeChromeOsDeviceStatusRequestSchema,
    response: BatchChangeChromeOsDeviceStatusResponseSchema,
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      orderBy: v.picklist([
        'deviceId',
        'email',
        'lastSync',
        'model',
        'name',
        'os',
        'status',
        'type',
      ]),
      pageToken: v.string(),
      projection: v.picklist(['BASIC', 'FULL']),
      query: v.string(),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: MobileDevicesSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler({
  param: v.object({ customerId: v.string(), resourceId: v.string() }),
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
      projection: v.picklist(['BASIC', 'FULL']),
    }),
  ),
  response: MobileDeviceSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler(
  {
    param: v.object({ customerId: v.string(), resourceId: v.string() }),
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
  },
)

export const postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), resourceId: v.string() }),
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
    json: MobileDeviceActionSchema,
  })

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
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
      orgUnitPath: v.string(),
      type: v.picklist(['all', 'children', 'allIncludingParent']),
    }),
  ),
  response: OrgUnitsSchema,
})

export const postAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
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
  json: OrgUnitSchema,
  response: OrgUnitSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: v.object({ customerId: v.string(), orgUnitPath: v.string() }),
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
  response: OrgUnitSchema,
})

export const putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: v.object({ customerId: v.string(), orgUnitPath: v.string() }),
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
  json: OrgUnitSchema,
  response: OrgUnitSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: v.object({ customerId: v.string(), orgUnitPath: v.string() }),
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
})

export const patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: v.object({ customerId: v.string(), orgUnitPath: v.string() }),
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
  json: OrgUnitSchema,
  response: OrgUnitSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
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
  response: SchemasSchema,
})

export const postAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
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
  json: SchemaSchema,
  response: SchemaSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: v.object({ customerId: v.string(), schemaKey: v.string() }),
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
  response: SchemaSchema,
})

export const putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: v.object({ customerId: v.string(), schemaKey: v.string() }),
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
  json: SchemaSchema,
  response: SchemaSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: v.object({ customerId: v.string(), schemaKey: v.string() }),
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
})

export const patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: v.object({ customerId: v.string(), schemaKey: v.string() }),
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
  json: SchemaSchema,
  response: SchemaSchema,
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
      parentDomainName: v.string(),
    }),
  ),
  response: DomainAliasesSchema,
})

export const postAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: DomainAliasSchema,
  response: DomainAliasSchema,
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler = defineHandler(
  {
    param: v.object({ customer: v.string(), domainAliasName: v.string() }),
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
    response: DomainAliasSchema,
  },
)

export const deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler =
  defineHandler({
    param: v.object({ customer: v.string(), domainAliasName: v.string() }),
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
  })

export const getAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  response: Domains2Schema,
})

export const postAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: DomainsSchema,
  response: DomainsSchema,
})

export const getAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: v.object({ customer: v.string(), domainName: v.string() }),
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
  response: DomainsSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: v.object({ customer: v.string(), domainName: v.string() }),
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
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
      pageToken: v.string(),
    }),
  ),
  response: BuildingsSchema,
})

export const postAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
      coordinatesSource: v.picklist([
        'CLIENT_SPECIFIED',
        'RESOLVED_FROM_ADDRESS',
        'SOURCE_UNSPECIFIED',
      ]),
    }),
  ),
  json: BuildingSchema,
  response: BuildingSchema,
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: v.object({ customer: v.string(), buildingId: v.string() }),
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
    response: BuildingSchema,
  },
)

export const putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: v.object({ customer: v.string(), buildingId: v.string() }),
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
        coordinatesSource: v.picklist([
          'CLIENT_SPECIFIED',
          'RESOLVED_FROM_ADDRESS',
          'SOURCE_UNSPECIFIED',
        ]),
      }),
    ),
    json: BuildingSchema,
    response: BuildingSchema,
  },
)

export const deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), buildingId: v.string() }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), buildingId: v.string() }),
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
        coordinatesSource: v.picklist([
          'CLIENT_SPECIFIED',
          'RESOLVED_FROM_ADDRESS',
          'SOURCE_UNSPECIFIED',
        ]),
      }),
    ),
    json: BuildingSchema,
    response: BuildingSchema,
  })

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
      orderBy: v.string(),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: CalendarResourcesSchema,
})

export const postAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: CalendarResourceSchema,
  response: CalendarResourceSchema,
})

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), calendarResourceId: v.string() }),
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
    response: CalendarResourceSchema,
  })

export const putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), calendarResourceId: v.string() }),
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
    json: CalendarResourceSchema,
    response: CalendarResourceSchema,
  })

export const deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), calendarResourceId: v.string() }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), calendarResourceId: v.string() }),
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
    json: CalendarResourceSchema,
    response: CalendarResourceSchema,
  })

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
      pageToken: v.string(),
    }),
  ),
  response: FeaturesSchema,
})

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: FeatureSchema,
  response: FeatureSchema,
})

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: v.object({ customer: v.string(), featureKey: v.string() }),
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
  response: FeatureSchema,
})

export const putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: v.object({ customer: v.string(), featureKey: v.string() }),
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
  json: FeatureSchema,
  response: FeatureSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: v.object({ customer: v.string(), featureKey: v.string() }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: v.object({ customer: v.string(), featureKey: v.string() }),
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
    json: FeatureSchema,
    response: FeatureSchema,
  })

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameHandler =
  defineHandler({
    param: v.object({ customer: v.string(), oldName: v.string() }),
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
    json: FeatureRenameSchema,
  })

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
      includeIndirectRoleAssignments: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      pageToken: v.string(),
      roleId: v.string(),
      userKey: v.string(),
    }),
  ),
  response: RoleAssignmentsSchema,
})

export const postAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: RoleAssignmentSchema,
  response: RoleAssignmentSchema,
})

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), roleAssignmentId: v.string() }),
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
    response: RoleAssignmentSchema,
  })

export const deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: v.object({ customer: v.string(), roleAssignmentId: v.string() }),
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
  })

export const getAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      pageToken: v.string(),
    }),
  ),
  response: RolesSchema,
})

export const postAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: RoleSchema,
  response: RoleSchema,
})

export const getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  response: PrivilegesSchema,
})

export const getAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: v.object({ customer: v.string(), roleId: v.string() }),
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
  response: RoleSchema,
})

export const putAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: v.object({ customer: v.string(), roleId: v.string() }),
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
  json: RoleSchema,
  response: RoleSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: v.object({ customer: v.string(), roleId: v.string() }),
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
})

export const patchAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: v.object({ customer: v.string(), roleId: v.string() }),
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
  json: RoleSchema,
  response: RoleSchema,
})

export const getAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: v.object({ customerKey: v.string() }),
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
  response: CustomerSchema,
})

export const putAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: v.object({ customerKey: v.string() }),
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
  json: CustomerSchema,
  response: CustomerSchema,
})

export const patchAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: v.object({ customerKey: v.string() }),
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
  json: CustomerSchema,
  response: CustomerSchema,
})

export const getAdminDirectoryV1GroupsHandler = defineHandler({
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
      customer: v.string(),
      domain: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      orderBy: v.literal('email'),
      pageToken: v.string(),
      query: v.string(),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      userKey: v.string(),
    }),
  ),
  response: GroupsSchema,
})

export const postAdminDirectoryV1GroupsHandler = defineHandler({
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
  json: GroupSchema,
  response: GroupSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
  response: GroupSchema,
})

export const putAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
})

export const patchAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
  json: GroupSchema,
  response: GroupSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
  response: AliasesSchema,
})

export const postAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
  json: AliasSchema,
  response: AliasSchema,
})

export const deleteAdminDirectoryV1GroupsGroupKeyAliasesAliasHandler = defineHandler({
  param: v.object({ groupKey: v.string(), alias: v.string() }),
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
})

export const getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string(), memberKey: v.string() }),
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
  response: MembersHasMemberSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
      includeDerivedMembership: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      pageToken: v.string(),
      roles: v.string(),
    }),
  ),
  response: MembersSchema,
})

export const postAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: v.object({ groupKey: v.string() }),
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
  json: MemberSchema,
  response: MemberSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string(), memberKey: v.string() }),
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
  response: MemberSchema,
})

export const putAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string(), memberKey: v.string() }),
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
  json: MemberSchema,
  response: MemberSchema,
})

export const deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string(), memberKey: v.string() }),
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
})

export const patchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: v.object({ groupKey: v.string(), memberKey: v.string() }),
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
  json: MemberSchema,
  response: MemberSchema,
})

export const getAdminDirectoryV1UsersHandler = defineHandler({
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
      customFieldMask: v.string(),
      customer: v.string(),
      domain: v.string(),
      event: v.picklist(['add', 'delete', 'makeAdmin', 'undelete', 'update']),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
      orderBy: v.picklist(['email', 'familyName', 'givenName']),
      pageToken: v.string(),
      projection: v.picklist(['basic', 'custom', 'full']),
      query: v.string(),
      showDeleted: v.string(),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      viewType: v.picklist(['admin_view', 'domain_public']),
    }),
  ),
  response: UsersSchema,
})

export const postAdminDirectoryV1UsersHandler = defineHandler({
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
      resolveConflictAccount: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: UserSchema,
  response: UserSchema,
})

export const postAdminDirectoryV1UsersWatchHandler = defineHandler({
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
      customFieldMask: v.string(),
      customer: v.string(),
      domain: v.string(),
      event: v.picklist(['add', 'delete', 'makeAdmin', 'undelete', 'update']),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
      orderBy: v.picklist(['email', 'familyName', 'givenName']),
      pageToken: v.string(),
      projection: v.picklist(['basic', 'custom', 'full']),
      query: v.string(),
      showDeleted: v.string(),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      viewType: v.picklist(['admin_view', 'domain_public']),
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
      customFieldMask: v.string(),
      projection: v.picklist(['basic', 'custom', 'full']),
      viewType: v.picklist(['admin_view', 'domain_public']),
    }),
  ),
  response: UserSchema,
})

export const putAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
})

export const patchAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const getAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
      event: v.picklist(['add', 'delete']),
    }),
  ),
  response: AliasesSchema,
})

export const postAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  json: AliasSchema,
  response: AliasSchema,
})

export const postAdminDirectoryV1UsersUserKeyAliasesWatchHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
      event: v.picklist(['add', 'delete']),
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyAliasesAliasHandler = defineHandler({
  param: v.object({ userKey: v.string(), alias: v.string() }),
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
})

export const getAdminDirectoryV1UsersUserKeyAspsHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  response: AspsSchema,
})

export const getAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: v.object({
    userKey: v.string(),
    codeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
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
  response: AspSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: v.object({
    userKey: v.string(),
    codeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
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
})

export const postAdminDirectoryV1UsersUserKeyMakeAdminHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  json: UserMakeAdminSchema,
})

export const getAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  response: UserPhotoSchema,
})

export const putAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  json: UserPhotoSchema,
  response: UserPhotoSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
})

export const patchAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  json: UserPhotoSchema,
  response: UserPhotoSchema,
})

export const postAdminDirectoryV1UsersUserKeySignOutHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
})

export const getAdminDirectoryV1UsersUserKeyTokensHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  response: TokensSchema,
})

export const getAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: v.object({ userKey: v.string(), clientId: v.string() }),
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
  response: TokenSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: v.object({ userKey: v.string(), clientId: v.string() }),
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
})

export const postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
})

export const postAdminDirectoryV1UsersUserKeyUndeleteHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  json: UserUndeleteSchema,
})

export const getAdminDirectoryV1UsersUserKeyVerificationCodesHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
  response: VerificationCodesSchema,
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesGenerateHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateHandler = defineHandler({
  param: v.object({ userKey: v.string() }),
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
})

export const getAdminDirectoryV1NameHandler = defineHandler({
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
  response: PrintServerSchema,
})

export const deleteAdminDirectoryV1NameHandler = defineHandler({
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

export const patchAdminDirectoryV1NameHandler = defineHandler({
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
  json: PrintServerSchema,
  response: PrintServerSchema,
})

export const getAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      orgUnitId: v.string(),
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
  response: ListPrintServersResponseSchema,
})

export const postAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
  json: PrintServerSchema,
  response: PrintServerSchema,
})

export const postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersHandler =
  defineHandler({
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
    json: BatchCreatePrintServersRequestSchema,
    response: BatchCreatePrintServersResponseSchema,
  })

export const postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersHandler =
  defineHandler({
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
    json: BatchDeletePrintServersRequestSchema,
    response: BatchDeletePrintServersResponseSchema,
  })

export const getAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      orgUnitId: v.string(),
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
  response: ListPrintersResponseSchema,
})

export const postAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
  json: PrinterSchema,
  response: PrinterSchema,
})

export const postAdminDirectoryV1ParentChromePrintersBatchCreatePrintersHandler = defineHandler({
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
  json: BatchCreatePrintersRequestSchema,
  response: BatchCreatePrintersResponseSchema,
})

export const postAdminDirectoryV1ParentChromePrintersBatchDeletePrintersHandler = defineHandler({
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
  json: BatchDeletePrintersRequestSchema,
  response: BatchDeletePrintersResponseSchema,
})

export const getAdminDirectoryV1ParentChromePrintersListPrinterModelsHandler = defineHandler({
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
      filter: v.string(),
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
  response: ListPrinterModelsResponseSchema,
})

export const postAdminDirectoryV1ChannelsStopHandler = defineHandler({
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
  json: ChannelSchema,
})
