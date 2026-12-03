import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AliasSchema = z
  .object({
    alias: z.string().exactOptional(),
    etag: z.string().exactOptional(),
    id: z.string().exactOptional(),
    kind: z.string().default('admin#directory#alias').exactOptional(),
    primaryEmail: z.string().exactOptional(),
  })
  .meta({ description: 'JSON template for Alias object in Directory API.' })

export type Alias = z.infer<typeof AliasSchema>

export const AliasesSchema = z
  .object({
    aliases: z.array(z.any()).exactOptional(),
    etag: z.string().exactOptional(),
    kind: z.string().default('admin#directory#aliases').exactOptional(),
  })
  .meta({ description: 'JSON response template to list aliases in Directory API.' })

export type Aliases = z.infer<typeof AliasesSchema>

export const AspSchema = z
  .object({
    codeId: z.int32().meta({ description: 'The unique ID of the ASP.' }).exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'The time when the ASP was created. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
      })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the ASP.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#asp')
      .meta({ description: 'The type of the API resource. This is always `admin#directory#asp`.' })
      .exactOptional(),
    lastTimeUsed: z
      .string()
      .meta({
        description:
          'The time when the ASP was last used. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the application that the user, represented by their `userId`, entered when the ASP was created.',
      })
      .exactOptional(),
    userKey: z
      .string()
      .meta({ description: 'The unique ID of the user who issued the ASP.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An application-specific password (ASP) is used with applications that do not accept a verification code when logging into the application on certain devices. The ASP access code is used instead of the login and password you commonly use when accessing an application through a browser. For more information about ASPs and how to create one, see the [help center](https://support.google.com/a/answer/2537800#asp).',
  })

export type Asp = z.infer<typeof AspSchema>

export const AspsSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  items: z.array(AspSchema).meta({ description: 'A list of ASP resources.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#aspList')
    .meta({
      description: 'The type of the API resource. This is always `admin#directory#aspList`.',
    })
    .exactOptional(),
})

export type Asps = z.infer<typeof AspsSchema>

export const AuxiliaryMessageSchema = z
  .object({
    auxiliaryMessage: z
      .string()
      .meta({
        description:
          'Human readable message in English. Example: "Given printer is invalid or no longer supported."',
      })
      .exactOptional(),
    fieldMask: z
      .string()
      .meta({ description: 'Field that this message concerns.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'SEVERITY_INFO', 'SEVERITY_WARNING', 'SEVERITY_ERROR'])
      .meta({ description: 'Message severity' })
      .exactOptional(),
  })
  .meta({
    description:
      'Auxiliary message about issues with printers or settings. Example: {message_type:AUXILIARY_MESSAGE_WARNING, field_mask:make_and_model, message:"Given printer is invalid or no longer supported."}',
  })

export type AuxiliaryMessage = z.infer<typeof AuxiliaryMessageSchema>

export const BatchChangeChromeOsDeviceStatusRequestSchema = z
  .object({
    changeChromeOsDeviceStatusAction: z
      .enum([
        'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED',
        'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION',
        'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE',
        'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE',
      ])
      .meta({
        description:
          'Required. The action to take on the ChromeOS device in order to change its status.',
      })
      .exactOptional(),
    deprovisionReason: z
      .enum([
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
      ])
      .meta({
        description:
          "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
      })
      .exactOptional(),
    deviceIds: z
      .array(z.string())
      .meta({
        description: 'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request for changing the status of a batch of ChromeOS devices.' })

export type BatchChangeChromeOsDeviceStatusRequest = z.infer<
  typeof BatchChangeChromeOsDeviceStatusRequestSchema
>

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

export const ChangeChromeOsDeviceStatusSucceededSchema = z
  .object({})
  .meta({ description: 'Response for a successful ChromeOS device status change.' })

export type ChangeChromeOsDeviceStatusSucceeded = z.infer<
  typeof ChangeChromeOsDeviceStatusSucceededSchema
>

export const ChangeChromeOsDeviceStatusResultSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'The unique ID of the ChromeOS device.' })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure.',
    }).exactOptional(),
    response: ChangeChromeOsDeviceStatusSucceededSchema.meta({
      description: 'The device could change its status successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of a single ChromeOS device for a Change state operation.' })

export type ChangeChromeOsDeviceStatusResult = z.infer<
  typeof ChangeChromeOsDeviceStatusResultSchema
>

export const BatchChangeChromeOsDeviceStatusResponseSchema = z
  .object({
    changeChromeOsDeviceStatusResults: z
      .array(ChangeChromeOsDeviceStatusResultSchema)
      .meta({
        description: 'The results for each of the ChromeOS devices provided in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response of changing the status of a batch of ChromeOS devices.' })

export type BatchChangeChromeOsDeviceStatusResponse = z.infer<
  typeof BatchChangeChromeOsDeviceStatusResponseSchema
>

export const PrintServerSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the print server was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Editable. Description of the print server (as shown in the Admin console).',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Editable. Display name of the print server (as shown in the Admin console).',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Immutable. ID of the print server. Leave empty when creating.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
      })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({
        description:
          "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
      })
      .exactOptional(),
    uri: z.string().meta({ description: 'Editable. Print server URI.' }).exactOptional(),
  })
  .meta({ description: 'Configuration for a print server.' })

export type PrintServer = z.infer<typeof PrintServerSchema>

export const CreatePrintServerRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description:
          "Required. The [unique ID](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers) of the customer's Google Workspace account. Format: `customers/{id}`",
      })
      .exactOptional(),
    printServer: PrintServerSchema.meta({
      description:
        'Required. A print server to create. If you want to place the print server under a specific organizational unit (OU), then populate the `org_unit_id`. Otherwise the print server is created under the root OU. The `org_unit_id` can be retrieved using the [Directory API](https://developers.google.com/admin-sdk/directory/v1/guides/manage-org-units).',
    }).exactOptional(),
  })
  .meta({ description: 'Request for adding a new print server.' })

export type CreatePrintServerRequest = z.infer<typeof CreatePrintServerRequestSchema>

export const BatchCreatePrintServersRequestSchema = z
  .object({
    requests: z
      .array(CreatePrintServerRequestSchema)
      .meta({
        description:
          'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to add multiple new print servers in a batch.' })

export type BatchCreatePrintServersRequest = z.infer<typeof BatchCreatePrintServersRequestSchema>

export const PrintServerFailureInfoSchema = z
  .object({
    errorCode: z
      .enum([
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
      ])
      .meta({ description: 'Canonical code for why the update failed to apply.' })
      .exactOptional(),
    errorMessage: z.string().meta({ description: 'Failure reason message.' }).exactOptional(),
    printServer: PrintServerSchema.meta({ description: 'Failed print server.' }).exactOptional(),
    printServerId: z.string().meta({ description: 'ID of a failed print server.' }).exactOptional(),
  })
  .meta({ description: 'Info about failures' })

export type PrintServerFailureInfo = z.infer<typeof PrintServerFailureInfoSchema>

export const BatchCreatePrintServersResponseSchema = z.object({
  failures: z
    .array(PrintServerFailureInfoSchema)
    .meta({
      description:
        'A list of create failures. `PrintServer` IDs are not populated, as print servers were not created.',
    })
    .exactOptional(),
  printServers: z
    .array(PrintServerSchema)
    .meta({ description: 'A list of successfully created print servers with their IDs populated.' })
    .exactOptional(),
})

export type BatchCreatePrintServersResponse = z.infer<typeof BatchCreatePrintServersResponseSchema>

export const PrinterSchema = z
  .object({
    auxiliaryMessages: z
      .array(AuxiliaryMessageSchema)
      .meta({
        description:
          'Output only. Auxiliary messages about issues with the printer configuration if any.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when printer was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Editable. Description of printer.' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Editable. Name of printer.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Id of the printer. (During printer creation leave empty)' })
      .exactOptional(),
    makeAndModel: z
      .string()
      .meta({
        description:
          'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
      })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({
        description:
          'Organization Unit that owns this printer (Only can be set during Printer creation)',
      })
      .exactOptional(),
    uri: z.string().meta({ description: 'Editable. Printer URI.' }).exactOptional(),
    useDriverlessConfig: z
      .boolean()
      .meta({
        description:
          "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
      })
      .exactOptional(),
  })
  .meta({ description: 'Printer configuration.' })

export type Printer = z.infer<typeof PrinterSchema>

export const CreatePrinterRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({ description: 'Required. The name of the customer. Format: customers/{customer_id}' })
      .exactOptional(),
    printer: PrinterSchema.meta({
      description:
        'Required. A printer to create. If you want to place the printer under particular OU then populate printer.org_unit_id filed. Otherwise the printer will be placed under root OU.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for adding a new printer.' })

export type CreatePrinterRequest = z.infer<typeof CreatePrinterRequestSchema>

export const BatchCreatePrintersRequestSchema = z
  .object({
    requests: z
      .array(CreatePrinterRequestSchema)
      .meta({ description: 'A list of Printers to be created. Max 50 at a time.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for adding new printers in batch.' })

export type BatchCreatePrintersRequest = z.infer<typeof BatchCreatePrintersRequestSchema>

export const FailureInfoSchema = z
  .object({
    errorCode: z
      .enum([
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
      ])
      .meta({ description: 'Canonical code for why the update failed to apply.' })
      .exactOptional(),
    errorMessage: z.string().meta({ description: 'Failure reason message.' }).exactOptional(),
    printer: PrinterSchema.meta({ description: 'Failed printer.' }).exactOptional(),
    printerId: z.string().meta({ description: 'Id of a failed printer.' }).exactOptional(),
  })
  .meta({ description: 'Info about failures' })

export type FailureInfo = z.infer<typeof FailureInfoSchema>

export const BatchCreatePrintersResponseSchema = z
  .object({
    failures: z
      .array(FailureInfoSchema)
      .meta({
        description:
          'A list of create failures. Printer IDs are not populated, as printer were not created.',
      })
      .exactOptional(),
    printers: z
      .array(PrinterSchema)
      .meta({ description: 'A list of successfully created printers with their IDs populated.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for adding new printers in batch.' })

export type BatchCreatePrintersResponse = z.infer<typeof BatchCreatePrintersResponseSchema>

export const BatchDeletePrintServersRequestSchema = z
  .object({
    printServerIds: z
      .array(z.string())
      .meta({
        description: 'A list of print server IDs that should be deleted (max `100` per batch).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to delete multiple existing print servers in a batch.' })

export type BatchDeletePrintServersRequest = z.infer<typeof BatchDeletePrintServersRequestSchema>

export const BatchDeletePrintServersResponseSchema = z.object({
  failedPrintServers: z
    .array(PrintServerFailureInfoSchema)
    .meta({ description: 'A list of update failures.' })
    .exactOptional(),
  printServerIds: z
    .array(z.string())
    .meta({ description: 'A list of print server IDs that were successfully deleted.' })
    .exactOptional(),
})

export type BatchDeletePrintServersResponse = z.infer<typeof BatchDeletePrintServersResponseSchema>

export const BatchDeletePrintersRequestSchema = z
  .object({
    printerIds: z
      .array(z.string())
      .meta({ description: 'A list of Printer.id that should be deleted. Max 100 at a time.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for deleting existing printers in batch.' })

export type BatchDeletePrintersRequest = z.infer<typeof BatchDeletePrintersRequestSchema>

export const BatchDeletePrintersResponseSchema = z
  .object({
    failedPrinters: z
      .array(FailureInfoSchema)
      .meta({ description: 'A list of update failures.' })
      .exactOptional(),
    printerIds: z
      .array(z.string())
      .meta({ description: 'A list of Printer.id that were successfully deleted.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for deleting existing printers in batch.' })

export type BatchDeletePrintersResponse = z.infer<typeof BatchDeletePrintersResponseSchema>

export const BuildingAddressSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .meta({
        description: 'Unstructured address lines describing the lower levels of an address.',
      })
      .exactOptional(),
    administrativeArea: z
      .string()
      .meta({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description: 'Optional. BCP-47 language code of the contents of this address (if known).',
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use addressLines.',
      })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Optional. Postal code of the address.' })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({ description: 'Required. CLDR region code of the country/region of the address.' })
      .exactOptional(),
    sublocality: z
      .string()
      .meta({ description: 'Optional. Sublocality of the address.' })
      .exactOptional(),
  })
  .meta({ description: 'Public API: Resources.buildings' })

export type BuildingAddress = z.infer<typeof BuildingAddressSchema>

export const BuildingCoordinatesSchema = z
  .object({
    latitude: z.number().meta({ description: 'Latitude in decimal degrees.' }).exactOptional(),
    longitude: z.number().meta({ description: 'Longitude in decimal degrees.' }).exactOptional(),
  })
  .meta({ description: 'Public API: Resources.buildings' })

export type BuildingCoordinates = z.infer<typeof BuildingCoordinatesSchema>

export const BuildingSchema = z
  .object({
    address: BuildingAddressSchema.meta({
      description:
        'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
    }).exactOptional(),
    buildingId: z
      .string()
      .meta({
        description: 'Unique identifier for the building. The maximum length is 100 characters.',
      })
      .exactOptional(),
    buildingName: z
      .string()
      .meta({
        description:
          'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
      })
      .exactOptional(),
    coordinates: BuildingCoordinatesSchema.meta({
      description:
        'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A brief description of the building. For example, "Chelsea Market".' })
      .exactOptional(),
    etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    floorNames: z
      .array(z.string())
      .meta({
        description:
          'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#resources#buildings#Building')
      .meta({ description: 'Kind of resource this is.' })
      .exactOptional(),
  })
  .meta({ description: 'Public API: Resources.buildings' })

export type Building = z.infer<typeof BuildingSchema>

export const BuildingsSchema = z
  .object({
    buildings: z
      .array(BuildingSchema)
      .meta({ description: 'The Buildings in this page of results.' })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#resources#buildings#buildingsList')
      .meta({ description: 'Kind of resource this is.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Public API: Resources.buildings' })

export type Buildings = z.infer<typeof BuildingsSchema>

export const CalendarResourceSchema = z
  .object({
    buildingId: z
      .string()
      .meta({ description: 'Unique ID for the building a resource is located in.' })
      .exactOptional(),
    capacity: z
      .int32()
      .meta({ description: 'Capacity of a resource, number of seats in a room.' })
      .exactOptional(),
    etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    featureInstances: z
      .any()
      .meta({ description: 'Instances of features for the calendar resource.' })
      .exactOptional(),
    floorName: z
      .string()
      .meta({ description: 'Name of the floor a resource is located on.' })
      .exactOptional(),
    floorSection: z
      .string()
      .meta({ description: 'Name of the section within a floor a resource is located in.' })
      .exactOptional(),
    generatedResourceName: z
      .string()
      .meta({
        description:
          'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#resources#calendars#CalendarResource')
      .meta({
        description:
          'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
      })
      .exactOptional(),
    resourceCategory: z
      .string()
      .meta({
        description:
          'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
      })
      .exactOptional(),
    resourceDescription: z
      .string()
      .meta({ description: 'Description of the resource, visible only to admins.' })
      .exactOptional(),
    resourceEmail: z
      .string()
      .meta({
        description:
          'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
      })
      .exactOptional(),
    resourceId: z
      .string()
      .meta({ description: 'The unique ID for the calendar resource.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({ description: 'The name of the calendar resource. For example, "Training Room 1A".' })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({ description: 'The type of the calendar resource, intended for non-room resources.' })
      .exactOptional(),
    userVisibleDescription: z
      .string()
      .meta({ description: 'Description of the resource, visible to users and admins.' })
      .exactOptional(),
  })
  .meta({ description: 'Public API: Resources.calendars' })

export type CalendarResource = z.infer<typeof CalendarResourceSchema>

export const CalendarResourcesSchema = z
  .object({
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    items: z
      .array(CalendarResourceSchema)
      .meta({ description: 'The CalendarResources in this page of results.' })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#resources#calendars#calendarResourcesList')
      .meta({
        description:
          'Identifies this as a collection of CalendarResources. This is always `admin#directory#resources#calendars#calendarResourcesList`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Public API: Resources.calendars' })

export type CalendarResources = z.infer<typeof CalendarResourcesSchema>

export const ChannelSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'The address where notifications are delivered for this channel.' })
      .exactOptional(),
    expiration: z
      .string()
      .meta({
        description:
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
      .exactOptional(),
    kind: z
      .string()
      .default('api#channel')
      .meta({
        description:
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
      })
      .exactOptional(),
    params: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
      })
      .exactOptional(),
    payload: z
      .boolean()
      .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
      .exactOptional(),
    resourceId: z
      .string()
      .meta({
        description:
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      })
      .exactOptional(),
    resourceUri: z
      .string()
      .meta({ description: 'A version-specific identifier for the watched resource.' })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of delivery mechanism used for this channel.' })
      .exactOptional(),
  })
  .meta({ description: 'An notification channel used to watch for resource changes.' })

export type Channel = z.infer<typeof ChannelSchema>

export const OsUpdateStatusSchema = z
  .object({
    rebootTime: z
      .string()
      .meta({ description: 'Date and time of the last reboot.' })
      .exactOptional(),
    state: z
      .enum([
        'updateStateUnspecified',
        'updateStateNotStarted',
        'updateStateDownloadInProgress',
        'updateStateNeedReboot',
      ])
      .meta({ description: 'The update state of an OS update.' })
      .exactOptional(),
    targetKioskAppVersion: z
      .string()
      .meta({ description: 'New required platform version from the pending updated kiosk app.' })
      .exactOptional(),
    targetOsVersion: z
      .string()
      .meta({
        description:
          'New platform version of the OS image being downloaded and applied. It is only set when update status is UPDATE_STATUS_DOWNLOAD_IN_PROGRESS or UPDATE_STATUS_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for UPDATE_STATUS_NEED_REBOOT for some edge cases, e.g. update engine is restarted without a reboot.',
      })
      .exactOptional(),
    updateCheckTime: z
      .string()
      .meta({ description: 'Date and time of the last update check.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Date and time of the last successful OS update.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information regarding the current OS update status.' })

export type OsUpdateStatus = z.infer<typeof OsUpdateStatusSchema>

export const ChromeOsDeviceSchema = z
  .object({
    activeTimeRanges: z
      .array(
        z.object({
          activeTime: z
            .int32()
            .meta({ description: 'Duration of usage in milliseconds.' })
            .exactOptional(),
          date: z.iso.date().meta({ description: 'Date of usage' }).exactOptional(),
        }),
      )
      .meta({ description: 'A list of active time ranges (Read-only).' })
      .exactOptional(),
    annotatedAssetId: z
      .string()
      .meta({
        description:
          'The asset identifier as noted by an administrator or specified during enrollment.',
      })
      .exactOptional(),
    annotatedLocation: z
      .string()
      .meta({
        description:
          'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
      })
      .exactOptional(),
    annotatedUser: z
      .string()
      .meta({
        description:
          'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
      })
      .exactOptional(),
    autoUpdateExpiration: z
      .string()
      .meta({
        description:
          '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
      })
      .exactOptional(),
    bootMode: z
      .string()
      .meta({
        description:
          "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
      })
      .exactOptional(),
    cpuInfo: z
      .array(
        z
          .object({
            architecture: z.string().meta({ description: 'The CPU architecture.' }).exactOptional(),
            logicalCpus: z
              .array(
                z
                  .object({
                    cStates: z
                      .array(
                        z
                          .object({
                            displayName: z
                              .string()
                              .meta({ description: 'Name of the state.' })
                              .exactOptional(),
                            sessionDuration: z
                              .string()
                              .meta({
                                description: 'Time spent in the state since the last reboot.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                          }),
                      )
                      .meta({
                        description:
                          'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                      })
                      .exactOptional(),
                    currentScalingFrequencyKhz: z
                      .int32()
                      .meta({ description: 'Current frequency the CPU is running at.' })
                      .exactOptional(),
                    idleDuration: z
                      .string()
                      .meta({ description: 'Idle time since last boot.' })
                      .exactOptional(),
                    maxScalingFrequencyKhz: z
                      .int32()
                      .meta({
                        description: 'Maximum frequency the CPU is allowed to run at, by policy.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Status of a single logical CPU.' }),
              )
              .meta({ description: 'Information for the Logical CPUs' })
              .exactOptional(),
            maxClockSpeedKhz: z
              .int32()
              .meta({ description: 'The max CPU clock speed in kHz.' })
              .exactOptional(),
            model: z.string().meta({ description: 'The CPU model name.' }).exactOptional(),
          })
          .meta({ description: 'CPU specs for a CPU.' }),
      )
      .meta({ description: 'Information regarding CPU specs in the device.' })
      .exactOptional(),
    cpuStatusReports: z
      .array(
        z.object({
          cpuTemperatureInfo: z
            .array(
              z.object({
                label: z.string().meta({ description: 'CPU label' }).exactOptional(),
                temperature: z
                  .int32()
                  .meta({ description: 'Temperature in Celsius degrees.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'A list of CPU temperature samples.' })
            .exactOptional(),
          cpuUtilizationPercentageInfo: z.array(z.int32()).exactOptional(),
          reportTime: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date and time the report was received.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Reports of CPU utilization and temperature (Read-only)' })
      .exactOptional(),
    deprovisionReason: z
      .enum([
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
      ])
      .meta({ description: '(Read-only) Deprovision reason.' })
      .exactOptional(),
    deviceFiles: z
      .array(
        z.object({
          createTime: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date and time the file was created' })
            .exactOptional(),
          downloadUrl: z.string().meta({ description: 'File download URL' }).exactOptional(),
          name: z.string().meta({ description: 'File name' }).exactOptional(),
          type: z.string().meta({ description: 'File type' }).exactOptional(),
        }),
      )
      .meta({ description: 'A list of device files to download (Read-only)' })
      .exactOptional(),
    deviceId: z
      .string()
      .meta({ description: 'The unique ID of the Chrome device.' })
      .exactOptional(),
    deviceLicenseType: z
      .enum([
        'deviceLicenseTypeUnspecified',
        'enterprise',
        'enterpriseUpgrade',
        'educationUpgrade',
        'education',
        'kioskUpgrade',
      ])
      .meta({ description: 'Output only. Device license type.', readOnly: true })
      .exactOptional(),
    diskVolumeReports: z
      .array(
        z.object({
          volumeInfo: z
            .array(
              z.object({
                storageFree: z
                  .string()
                  .meta({ description: 'Free disk space [in bytes]' })
                  .exactOptional(),
                storageTotal: z
                  .string()
                  .meta({ description: 'Total disk space [in bytes]' })
                  .exactOptional(),
                volumeId: z.string().meta({ description: 'Volume id' }).exactOptional(),
              }),
            )
            .meta({ description: 'Disk volumes' })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Reports of disk space and other info about mounted/connected volumes.',
      })
      .exactOptional(),
    dockMacAddress: z
      .string()
      .meta({
        description:
          '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    ethernetMacAddress: z
      .string()
      .meta({ description: "The device's MAC address on the ethernet network interface." })
      .exactOptional(),
    ethernetMacAddress0: z
      .string()
      .meta({
        description:
          '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      })
      .exactOptional(),
    firmwareVersion: z
      .string()
      .meta({ description: "The Chrome device's firmware version." })
      .exactOptional(),
    firstEnrollmentTime: z
      .string()
      .meta({ description: 'Date and time for the first time the device was enrolled.' })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#chromeosdevice')
      .meta({
        description:
          'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
      })
      .exactOptional(),
    lastDeprovisionTimestamp: z
      .string()
      .meta({ description: '(Read-only) Date and time for the last deprovision of the device.' })
      .exactOptional(),
    lastEnrollmentTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time the device was last enrolled (Read-only)' })
      .exactOptional(),
    lastKnownNetwork: z
      .array(
        z
          .object({
            ipAddress: z.string().meta({ description: 'The IP address.' }).exactOptional(),
            wanIpAddress: z.string().meta({ description: 'The WAN IP address.' }).exactOptional(),
          })
          .meta({ description: 'Information for an ip address.' }),
      )
      .meta({ description: 'Contains last known network (Read-only)' })
      .exactOptional(),
    lastSync: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      })
      .exactOptional(),
    macAddress: z
      .string()
      .meta({
        description:
          "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
      })
      .exactOptional(),
    manufactureDate: z
      .string()
      .meta({
        description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
      })
      .exactOptional(),
    meid: z
      .string()
      .meta({
        description:
          "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          "The device's model information. If the device does not have this information, this property is not included in the response.",
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
      })
      .exactOptional(),
    orderNumber: z
      .string()
      .meta({
        description:
          "The device's order number. Only devices directly purchased from Google have an order number.",
      })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({
        description:
          'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
      })
      .exactOptional(),
    orgUnitPath: z
      .string()
      .meta({
        description:
          "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
      })
      .exactOptional(),
    osUpdateStatus: OsUpdateStatusSchema.meta({
      description: 'The status of the OS updates for the device.',
    }).exactOptional(),
    osVersion: z
      .string()
      .meta({ description: "The Chrome device's operating system version." })
      .exactOptional(),
    platformVersion: z
      .string()
      .meta({ description: "The Chrome device's platform version." })
      .exactOptional(),
    recentUsers: z
      .array(
        z
          .object({
            email: z
              .string()
              .meta({
                description:
                  "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
              })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of the user.' }).exactOptional(),
          })
          .meta({
            description: 'A list of recent device users, in descending order, by last login time.',
          }),
      )
      .meta({
        description: 'A list of recent device users, in descending order, by last login time.',
      })
      .exactOptional(),
    screenshotFiles: z
      .array(
        z.object({
          createTime: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date and time the file was created' })
            .exactOptional(),
          downloadUrl: z.string().meta({ description: 'File download URL' }).exactOptional(),
          name: z.string().meta({ description: 'File name' }).exactOptional(),
          type: z.string().meta({ description: 'File type' }).exactOptional(),
        }),
      )
      .meta({
        description:
          'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({
        description:
          "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
      })
      .exactOptional(),
    status: z.string().meta({ description: 'The status of the device.' }).exactOptional(),
    supportEndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Final date the device will be supported (Read-only)' })
      .exactOptional(),
    systemRamFreeReports: z
      .array(
        z.object({
          reportTime: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date and time the report was received.' })
            .exactOptional(),
          systemRamFreeInfo: z.array(z.string()).exactOptional(),
        }),
      )
      .meta({ description: 'Reports of amounts of available RAM memory (Read-only)' })
      .exactOptional(),
    systemRamTotal: z
      .string()
      .meta({ description: 'Total RAM on the device [in bytes] (Read-only)' })
      .exactOptional(),
    tpmVersionInfo: z
      .object({
        family: z
          .string()
          .meta({
            description:
              'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
          })
          .exactOptional(),
        firmwareVersion: z.string().meta({ description: 'TPM firmware version.' }).exactOptional(),
        manufacturer: z.string().meta({ description: 'TPM manufacturer code.' }).exactOptional(),
        specLevel: z
          .string()
          .meta({
            description:
              'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
          })
          .exactOptional(),
        tpmModel: z.string().meta({ description: 'TPM model number.' }).exactOptional(),
        vendorSpecific: z
          .string()
          .meta({ description: 'Vendor-specific information such as Vendor ID.' })
          .exactOptional(),
      })
      .meta({ description: 'Trusted Platform Module (TPM) (Read-only)' })
      .exactOptional(),
    willAutoRenew: z
      .boolean()
      .meta({
        description:
          'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Google Chrome devices run on the [Chrome OS](https://support.google.com/chromeos). For more information about common API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices).",
  })

export type ChromeOsDevice = z.infer<typeof ChromeOsDeviceSchema>

export const ChromeOsDeviceActionSchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'Action to be taken on the Chrome OS device.' })
      .exactOptional(),
    deprovisionReason: z
      .string()
      .meta({
        description:
          'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data about an update to the status of a Chrome OS device.' })

export type ChromeOsDeviceAction = z.infer<typeof ChromeOsDeviceActionSchema>

export const ChromeOsDevicesSchema = z.object({
  chromeosdevices: z
    .array(ChromeOsDeviceSchema)
    .meta({ description: 'A list of Chrome OS Device objects.' })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#chromeosdevices')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        "Token used to access the next page of this result. To access the next page, use this token's value in the `pageToken` query string of this request.",
    })
    .exactOptional(),
})

export type ChromeOsDevices = z.infer<typeof ChromeOsDevicesSchema>

export const ChromeOsMoveDevicesToOuSchema = z.object({
  deviceIds: z
    .array(z.string())
    .meta({ description: 'Chrome OS devices to be moved to OU' })
    .exactOptional(),
})

export type ChromeOsMoveDevicesToOu = z.infer<typeof ChromeOsMoveDevicesToOuSchema>

export const CustomerPostalAddressSchema = z.object({
  addressLine1: z
    .string()
    .meta({
      description:
        "A customer's physical address. The address can be composed of one to three lines.",
    })
    .exactOptional(),
  addressLine2: z.string().meta({ description: 'Address line 2 of the address.' }).exactOptional(),
  addressLine3: z.string().meta({ description: 'Address line 3 of the address.' }).exactOptional(),
  contactName: z.string().meta({ description: "The customer contact's name." }).exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        'This is a required property. For `countryCode` information see the [ISO 3166 country code elements](https://www.iso.org/iso/country_codes.htm).',
    })
    .exactOptional(),
  locality: z
    .string()
    .meta({
      description:
        'Name of the locality. An example of a locality value is the city of `San Francisco`.',
    })
    .exactOptional(),
  organizationName: z
    .string()
    .meta({ description: 'The company or company division name.' })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({
      description:
        'The postal code. A postalCode example is a postal zip code such as `10009`. This is in accordance with - http: //portablecontacts.net/draft-spec.html#address_element.',
    })
    .exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Name of the region. An example of a region value is `NY` for the state of New York.',
    })
    .exactOptional(),
})

export type CustomerPostalAddress = z.infer<typeof CustomerPostalAddressSchema>

export const CustomerSchema = z.object({
  alternateEmail: z
    .string()
    .meta({
      description:
        "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
    })
    .exactOptional(),
  customerCreationTime: z.iso
    .datetime({ offset: true })
    .meta({ description: "The customer's creation time (Readonly)" })
    .exactOptional(),
  customerDomain: z
    .string()
    .meta({
      description:
        "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
    })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  id: z
    .string()
    .meta({ description: "The unique ID for the customer's Google Workspace account. (Readonly)" })
    .exactOptional(),
  kind: z
    .string()
    .default('admin#directory#customer')
    .meta({
      description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
    })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
    })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({
      description:
        "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
    })
    .exactOptional(),
  postalAddress: CustomerPostalAddressSchema.meta({
    description: "The customer's postal address information.",
  }).exactOptional(),
})

export type Customer = z.infer<typeof CustomerSchema>

export const DirectoryChromeosdevicesCommandResultSchema = z
  .object({
    commandResultPayload: z
      .string()
      .meta({
        description:
          'The payload for the command result. The following commands respond with a payload: * `DEVICE_START_CRD_SESSION`: Payload is a stringified JSON object in the form: { "url": url }. The URL provides a link to the Chrome Remote Desktop session.',
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description:
          'The error message with a short explanation as to why the command failed. Only present if the command failed.',
      })
      .exactOptional(),
    executeTime: z
      .string()
      .meta({ description: 'The time at which the command was executed or failed to execute.' })
      .exactOptional(),
    result: z
      .enum(['COMMAND_RESULT_TYPE_UNSPECIFIED', 'IGNORED', 'FAILURE', 'SUCCESS'])
      .meta({ description: 'The result of the command.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of executing a command.' })

export type DirectoryChromeosdevicesCommandResult = z.infer<
  typeof DirectoryChromeosdevicesCommandResultSchema
>

export const DirectoryChromeosdevicesCommandSchema = z
  .object({
    commandExpireTime: z
      .string()
      .meta({
        description:
          "The time at which the command will expire. If the device doesn't execute the command within this time the command will become expired.",
      })
      .exactOptional(),
    commandId: z.string().meta({ description: 'Unique ID of a device command.' }).exactOptional(),
    commandResult: DirectoryChromeosdevicesCommandResultSchema.meta({
      description: 'The result of the command execution.',
    }).exactOptional(),
    issueTime: z
      .string()
      .meta({ description: 'The timestamp when the command was issued by the admin.' })
      .exactOptional(),
    payload: z
      .string()
      .meta({ description: 'The payload that the command specified, if any.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'EXPIRED',
        'CANCELLED',
        'SENT_TO_CLIENT',
        'ACKED_BY_CLIENT',
        'EXECUTED_BY_CLIENT',
      ])
      .meta({ description: 'Indicates the command state.' })
      .exactOptional(),
    type: z
      .enum([
        'COMMAND_TYPE_UNSPECIFIED',
        'REBOOT',
        'TAKE_A_SCREENSHOT',
        'SET_VOLUME',
        'WIPE_USERS',
        'REMOTE_POWERWASH',
        'DEVICE_START_CRD_SESSION',
        'CAPTURE_LOGS',
        'FETCH_SUPPORT_PACKET',
      ])
      .meta({ description: 'The type of the command.' })
      .exactOptional(),
  })
  .meta({ description: 'Information regarding a command that was issued to a device.' })

export type DirectoryChromeosdevicesCommand = z.infer<typeof DirectoryChromeosdevicesCommandSchema>

export const DirectoryChromeosdevicesIssueCommandRequestSchema = z
  .object({
    commandType: z
      .enum([
        'COMMAND_TYPE_UNSPECIFIED',
        'REBOOT',
        'TAKE_A_SCREENSHOT',
        'SET_VOLUME',
        'WIPE_USERS',
        'REMOTE_POWERWASH',
        'DEVICE_START_CRD_SESSION',
        'CAPTURE_LOGS',
        'FETCH_SUPPORT_PACKET',
      ])
      .meta({ description: 'The type of command.' })
      .exactOptional(),
    payload: z
      .string()
      .meta({
        description:
          'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request for issuing a command.' })

export type DirectoryChromeosdevicesIssueCommandRequest = z.infer<
  typeof DirectoryChromeosdevicesIssueCommandRequestSchema
>

export const DirectoryChromeosdevicesIssueCommandResponseSchema = z
  .object({
    commandId: z
      .string()
      .meta({
        description: 'The unique ID of the issued command, used to retrieve the command status.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response for issuing a command.' })

export type DirectoryChromeosdevicesIssueCommandResponse = z.infer<
  typeof DirectoryChromeosdevicesIssueCommandResponseSchema
>

export const DomainAliasSchema = z.object({
  creationTime: z
    .string()
    .meta({ description: 'The creation time of the domain alias. (Read-only).' })
    .exactOptional(),
  domainAliasName: z.string().meta({ description: 'The domain alias name.' }).exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#domainAlias')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
  parentDomainName: z
    .string()
    .meta({
      description:
        'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
    })
    .exactOptional(),
  verified: z
    .boolean()
    .meta({ description: 'Indicates the verification state of a domain alias. (Read-only)' })
    .exactOptional(),
})

export type DomainAlias = z.infer<typeof DomainAliasSchema>

export const DomainAliasesSchema = z.object({
  domainAliases: z
    .array(DomainAliasSchema)
    .meta({ description: 'A list of domain alias objects.' })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#domainAliases')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
})

export type DomainAliases = z.infer<typeof DomainAliasesSchema>

export const DomainsSchema = z.object({
  creationTime: z
    .string()
    .meta({
      description:
        'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
    })
    .exactOptional(),
  domainAliases: z
    .array(DomainAliasSchema)
    .meta({ description: 'A list of domain alias objects. (Read-only)' })
    .exactOptional(),
  domainName: z.string().meta({ description: 'The domain name of the customer.' }).exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  isPrimary: z
    .boolean()
    .meta({ description: 'Indicates if the domain is a primary domain (Read-only).' })
    .exactOptional(),
  kind: z
    .string()
    .default('admin#directory#domain')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
  verified: z
    .boolean()
    .meta({ description: 'Indicates the verification state of a domain. (Read-only).' })
    .exactOptional(),
})

export type Domains = z.infer<typeof DomainsSchema>

export const Domains2Schema = z.object({
  domains: z
    .array(DomainsSchema)
    .meta({ description: 'A list of domain objects.' })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#domains')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
})

export type Domains2 = z.infer<typeof Domains2Schema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FeatureSchema = z
  .object({
    etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#resources#features#Feature')
      .meta({ description: 'Kind of resource this is.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the feature.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for Feature object in Directory API.' })

export type Feature = z.infer<typeof FeatureSchema>

export const FeatureInstanceSchema = z
  .object({
    feature: FeatureSchema.meta({
      description:
        'The feature that this is an instance of. A calendar resource may have multiple instances of a feature.',
    }).exactOptional(),
  })
  .meta({ description: 'JSON template for a feature instance.' })

export type FeatureInstance = z.infer<typeof FeatureInstanceSchema>

export const FeatureRenameSchema = z.object({
  newName: z.string().meta({ description: 'New name of the feature.' }).exactOptional(),
})

export type FeatureRename = z.infer<typeof FeatureRenameSchema>

export const FeaturesSchema = z
  .object({
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    features: z
      .array(FeatureSchema)
      .meta({ description: 'The Features in this page of results.' })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#resources#features#featuresList')
      .meta({ description: 'Kind of resource this is.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Public API: Resources.features' })

export type Features = z.infer<typeof FeaturesSchema>

export const GroupSchema = z
  .object({
    adminCreated: z
      .boolean()
      .meta({
        description:
          'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
      })
      .exactOptional(),
    aliases: z
      .array(z.string())
      .meta({
        description:
          "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
      })
      .exactOptional(),
    directMembersCount: z
      .string()
      .meta({
        description:
          'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
      })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
      })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#group')
      .meta({
        description:
          'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
      })
      .exactOptional(),
    name: z.string().meta({ description: "The group's display name." }).exactOptional(),
    nonEditableAliases: z
      .array(z.string())
      .meta({
        description:
          "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Google Groups provide your users the ability to send messages to groups of people using the group's email address. For more information about common tasks, see the [Developer's Guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-groups). For information about other types of groups, see the [Cloud Identity Groups API documentation](https://cloud.google.com/identity/docs/groups). Note: The user calling the API (or being impersonated by a service account) must have an assigned [role](https://developers.google.com/admin-sdk/directory/v1/guides/manage-roles) that includes Admin API Groups permissions, such as Super Admin or Groups Admin.",
  })

export type Group = z.infer<typeof GroupSchema>

export const GroupAliasSchema = z
  .object({
    alias: z.string().meta({ description: 'The alias email address.' }).exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    id: z.string().meta({ description: 'The unique ID of the group.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
      })
      .exactOptional(),
    primaryEmail: z
      .string()
      .meta({ description: 'The primary email address of the group.' })
      .exactOptional(),
  })
  .meta({
    description: 'The Directory API manages aliases, which are alternative email addresses.',
  })

export type GroupAlias = z.infer<typeof GroupAliasSchema>

export const GroupsSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  groups: z.array(GroupSchema).meta({ description: 'A list of group objects.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#groups')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token used to access next page of this result.' })
    .exactOptional(),
})

export type Groups = z.infer<typeof GroupsSchema>

export const ListPrintServersResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token that can be sent as `page_token` in a request to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    })
    .exactOptional(),
  printServers: z
    .array(PrintServerSchema)
    .meta({ description: 'List of print servers.' })
    .exactOptional(),
})

export type ListPrintServersResponse = z.infer<typeof ListPrintServersResponseSchema>

export const PrinterModelSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Display name. eq. "Brother MFC-8840D"' })
      .exactOptional(),
    makeAndModel: z
      .string()
      .meta({
        description:
          'Make and model as represented in "make_and_model" field in Printer object. eq. "brother mfc-8840d"',
      })
      .exactOptional(),
    manufacturer: z.string().meta({ description: 'Manufacturer. eq. "Brother"' }).exactOptional(),
  })
  .meta({ description: 'Printer manufacturer and model' })

export type PrinterModel = z.infer<typeof PrinterModelSchema>

export const ListPrinterModelsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    printerModels: z
      .array(PrinterModelSchema)
      .meta({
        description:
          'Printer models that are currently allowed to be configured for ChromeOs. Some printers may be added or removed over time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing allowed printer models.' })

export type ListPrinterModelsResponse = z.infer<typeof ListPrinterModelsResponseSchema>

export const ListPrintersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    printers: z
      .array(PrinterSchema)
      .meta({
        description:
          'List of printers. If `org_unit_id` was given in the request, then only printers visible for this OU will be returned. If `org_unit_id` was not given in the request, then all printers will be returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing printers.' })

export type ListPrintersResponse = z.infer<typeof ListPrintersResponseSchema>

export const MemberSchema = z
  .object({
    delivery_settings: z
      .string()
      .meta({
        description:
          'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
      })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
      })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#member')
      .meta({
        description:
          'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
      })
      .exactOptional(),
    status: z.string().meta({ description: 'Status of member (Immutable)' }).exactOptional(),
    type: z.string().meta({ description: 'The type of group member.' }).exactOptional(),
  })
  .meta({
    description:
      "A Google Groups member can be a user or another group. This member can be inside or outside of your account's domains. For more information about common group member tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-group-members).",
  })

export type Member = z.infer<typeof MemberSchema>

export const MembersSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#members')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
  members: z.array(MemberSchema).meta({ description: 'A list of member objects.' }).exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token used to access next page of this result.' })
    .exactOptional(),
})

export type Members = z.infer<typeof MembersSchema>

export const MembersHasMemberSchema = z
  .object({
    isMember: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the given user is a member of the group. Membership can be direct or nested.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for Has Member response in Directory API.' })

export type MembersHasMember = z.infer<typeof MembersHasMemberSchema>

export const MobileDeviceSchema = z
  .object({
    adbStatus: z
      .boolean()
      .meta({ description: 'Adb (USB debugging) enabled or disabled on device (Read-only)' })
      .exactOptional(),
    applications: z
      .array(
        z.object({
          displayName: z
            .string()
            .meta({ description: "The application's display name. An example is `Browser`." })
            .exactOptional(),
          packageName: z
            .string()
            .meta({
              description: "The application's package name. An example is `com.android.browser`.",
            })
            .exactOptional(),
          permission: z
            .array(z.string())
            .meta({
              description:
                "The list of permissions of this application. These can be either a standard Android permission or one defined by the application, and are found in an application's [Android manifest](https://developer.android.com/guide/topics/manifest/uses-permission-element.html). Examples of a Calendar application's permissions are `READ_CALENDAR`, or `MANAGE_ACCOUNTS`.",
            })
            .exactOptional(),
          versionCode: z
            .int32()
            .meta({ description: "The application's version code. An example is `13`." })
            .exactOptional(),
          versionName: z
            .string()
            .meta({ description: "The application's version name. An example is `3.2-140714`." })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The list of applications installed on an Android mobile device. It is not applicable to Google Sync and iOS devices. The list includes any Android applications that access Google Workspace data. When updating an applications list, it is important to note that updates replace the existing list. If the Android device has two existing applications and the API updates the list with five applications, the is now the updated list of five applications.',
      })
      .exactOptional(),
    basebandVersion: z
      .string()
      .meta({ description: "The device's baseband version." })
      .exactOptional(),
    bootloaderVersion: z
      .string()
      .meta({ description: 'Mobile Device Bootloader version (Read-only)' })
      .exactOptional(),
    brand: z.string().meta({ description: 'Mobile Device Brand (Read-only)' }).exactOptional(),
    buildNumber: z
      .string()
      .meta({ description: "The device's operating system build number." })
      .exactOptional(),
    defaultLanguage: z
      .string()
      .meta({ description: 'The default locale used on the device.' })
      .exactOptional(),
    developerOptionsStatus: z
      .boolean()
      .meta({ description: 'Developer options enabled or disabled on device (Read-only)' })
      .exactOptional(),
    deviceCompromisedStatus: z
      .string()
      .meta({ description: 'The compromised device status.' })
      .exactOptional(),
    deviceId: z
      .string()
      .meta({
        description:
          'The serial number for a Google Sync mobile device. For Android and iOS devices, this is a software generated unique identifier.',
      })
      .exactOptional(),
    devicePasswordStatus: z
      .string()
      .meta({ description: 'DevicePasswordStatus (Read-only)' })
      .exactOptional(),
    email: z
      .array(z.string())
      .meta({
        description:
          "The list of the owner's email addresses. If your application needs the current list of user emails, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For additional information, see the [retrieve a user](/admin-sdk/directory/v1/guides/manage-users#get_user) method.",
      })
      .exactOptional(),
    encryptionStatus: z
      .string()
      .meta({ description: 'Mobile Device Encryption Status (Read-only)' })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    firstSync: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time the device was first synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      })
      .exactOptional(),
    hardware: z
      .string()
      .meta({ description: 'Mobile Device Hardware (Read-only)' })
      .exactOptional(),
    hardwareId: z
      .string()
      .meta({
        description:
          'The IMEI/MEID unique identifier for Android hardware. It is not applicable to Google Sync devices. When adding an Android mobile device, this is an optional property. When updating one of these devices, this is a read-only property.',
      })
      .exactOptional(),
    imei: z.string().meta({ description: "The device's IMEI number." }).exactOptional(),
    kernelVersion: z.string().meta({ description: "The device's kernel version." }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#mobiledevice')
      .meta({
        description:
          'The type of the API resource. For Mobiledevices resources, the value is `admin#directory#mobiledevice`.',
      })
      .exactOptional(),
    lastSync: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      })
      .exactOptional(),
    managedAccountIsOnOwnerProfile: z
      .boolean()
      .meta({
        description: 'Boolean indicating if this account is on owner/primary profile or not.',
      })
      .exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'Mobile Device manufacturer (Read-only)' })
      .exactOptional(),
    meid: z.string().meta({ description: "The device's MEID number." }).exactOptional(),
    model: z
      .string()
      .meta({
        description:
          "The mobile device's model name, for example Nexus S. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile=devices#update_mobile_device).",
      })
      .exactOptional(),
    name: z
      .array(z.string())
      .meta({
        description:
          "The list of the owner's user names. If your application needs the current list of device owner names, use the [get](/admin-sdk/directory/v1/reference/mobiledevices/get.html) method. For more information about retrieving mobile device user information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-users#get_user).",
      })
      .exactOptional(),
    networkOperator: z
      .string()
      .meta({ description: 'Mobile Device mobile or network operator (if available) (Read-only)' })
      .exactOptional(),
    os: z
      .string()
      .meta({
        description:
          "The mobile device's operating system, for example IOS 4.3 or Android 2.3.5. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
      })
      .exactOptional(),
    otherAccountsInfo: z
      .array(z.string())
      .meta({ description: 'The list of accounts added on device (Read-only)' })
      .exactOptional(),
    privilege: z.string().meta({ description: 'DMAgentPermission (Read-only)' }).exactOptional(),
    releaseVersion: z
      .string()
      .meta({ description: 'Mobile Device release version version (Read-only)' })
      .exactOptional(),
    resourceId: z
      .string()
      .meta({ description: 'The unique ID the API service uses to identify the mobile device.' })
      .exactOptional(),
    securityPatchLevel: z
      .string()
      .meta({ description: 'Mobile Device Security patch level (Read-only)' })
      .exactOptional(),
    serialNumber: z.string().meta({ description: "The device's serial number." }).exactOptional(),
    status: z.string().meta({ description: "The device's status." }).exactOptional(),
    supportsWorkProfile: z
      .boolean()
      .meta({ description: 'Work profile supported on device (Read-only)' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of mobile device.' }).exactOptional(),
    unknownSourcesStatus: z
      .boolean()
      .meta({ description: 'Unknown sources enabled or disabled on device (Read-only)' })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({
        description:
          "Gives information about the device such as `os` version. This property can be [updated](/admin-sdk/directory/v1/reference/mobiledevices/update.html). For more information, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices#update_mobile_device).",
      })
      .exactOptional(),
    wifiMacAddress: z
      .string()
      .meta({ description: "The device's MAC address on Wi-Fi networks." })
      .exactOptional(),
  })
  .meta({
    description:
      "Google Workspace Mobile Management includes Android, [Google Sync](https://support.google.com/a/answer/135937), and iOS devices. For more information about common group mobile device API tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-mobile-devices.html).",
  })

export type MobileDevice = z.infer<typeof MobileDeviceSchema>

export const MobileDeviceActionSchema = z.object({
  action: z
    .string()
    .meta({ description: 'The action to be performed on the device.' })
    .exactOptional(),
})

export type MobileDeviceAction = z.infer<typeof MobileDeviceActionSchema>

export const MobileDevicesSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#mobiledevices')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
  mobiledevices: z
    .array(MobileDeviceSchema)
    .meta({ description: 'A list of Mobile Device objects.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token used to access next page of this result.' })
    .exactOptional(),
})

export type MobileDevices = z.infer<typeof MobileDevicesSchema>

export const OrgUnitSchema = z
  .object({
    blockInheritance: z
      .boolean()
      .meta({
        description:
          'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
        deprecated: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the organizational unit.' })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#orgUnit')
      .meta({
        description:
          'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
      })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({ description: 'The unique ID of the organizational unit.' })
      .exactOptional(),
    orgUnitPath: z
      .string()
      .meta({
        description:
          "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
      })
      .exactOptional(),
    parentOrgUnitId: z
      .string()
      .meta({
        description:
          'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
      })
      .exactOptional(),
    parentOrgUnitPath: z
      .string()
      .meta({
        description:
          "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Managing your account's organizational units allows you to configure your users' access to services and custom settings. For more information about common organizational unit tasks, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-org-units.html). The customer's organizational unit hierarchy is limited to 35 levels of depth.",
  })

export type OrgUnit = z.infer<typeof OrgUnitSchema>

export const OrgUnitsSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#orgUnits')
    .meta({
      description:
        'The type of the API resource. For Org Unit resources, the type is `admin#directory#orgUnits`.',
    })
    .exactOptional(),
  organizationUnits: z
    .array(OrgUnitSchema)
    .meta({ description: 'A list of organizational unit objects.' })
    .exactOptional(),
})

export type OrgUnits = z.infer<typeof OrgUnitsSchema>

type PrivilegeType = {
  childPrivileges?: PrivilegeType[]
  etag?: string
  isOuScopable?: boolean
  kind?: string
  privilegeName?: string
  serviceId?: string
  serviceName?: string
}

export const PrivilegeSchema: z.ZodType<PrivilegeType> = z.object({
  childPrivileges: z
    .array(z.lazy(() => PrivilegeSchema))
    .meta({
      description:
        'A list of child privileges. Privileges for a service form a tree. Each privilege can have a list of child privileges; this list is empty for a leaf privilege.',
    })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  isOuScopable: z
    .boolean()
    .meta({ description: 'If the privilege can be restricted to an organization unit.' })
    .exactOptional(),
  kind: z
    .string()
    .default('admin#directory#privilege')
    .meta({
      description: 'The type of the API resource. This is always `admin#directory#privilege`.',
    })
    .exactOptional(),
  privilegeName: z.string().meta({ description: 'The name of the privilege.' }).exactOptional(),
  serviceId: z
    .string()
    .meta({
      description:
        'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
    })
    .exactOptional(),
  serviceName: z
    .string()
    .meta({ description: 'The name of the service this privilege is for.' })
    .exactOptional(),
})

export type Privilege = z.infer<typeof PrivilegeSchema>

export const PrivilegesSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  items: z
    .array(PrivilegeSchema)
    .meta({ description: 'A list of Privilege resources.' })
    .exactOptional(),
  kind: z
    .string()
    .default('admin#directory#privileges')
    .meta({
      description: 'The type of the API resource. This is always `admin#directory#privileges`.',
    })
    .exactOptional(),
})

export type Privileges = z.infer<typeof PrivilegesSchema>

export const RoleSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  isSuperAdminRole: z
    .boolean()
    .meta({ description: 'Returns `true` if the role is a super admin role.' })
    .exactOptional(),
  isSystemRole: z
    .boolean()
    .meta({ description: 'Returns `true` if this is a pre-defined system role.' })
    .exactOptional(),
  kind: z
    .string()
    .default('admin#directory#role')
    .meta({ description: 'The type of the API resource. This is always `admin#directory#role`.' })
    .exactOptional(),
  roleDescription: z
    .string()
    .meta({ description: 'A short description of the role.' })
    .exactOptional(),
  roleId: z.string().meta({ description: 'ID of the role.' }).exactOptional(),
  roleName: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
  rolePrivileges: z
    .array(
      z.object({
        privilegeName: z
          .string()
          .meta({ description: 'The name of the privilege.' })
          .exactOptional(),
        serviceId: z
          .string()
          .meta({
            description:
              'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The set of privileges that are granted to this role.' })
    .exactOptional(),
})

export type Role = z.infer<typeof RoleSchema>

export const RoleAssignmentSchema = z
  .object({
    assignedTo: z
      .string()
      .meta({
        description:
          'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
      })
      .exactOptional(),
    assigneeType: z
      .enum(['user', 'group'])
      .meta({
        description: 'Output only. The type of the assignee (`USER` or `GROUP`).',
        readOnly: true,
      })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#roleAssignment')
      .meta({
        description:
          'The type of the API resource. This is always `admin#directory#roleAssignment`.',
      })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({
        description:
          'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
      })
      .exactOptional(),
    roleAssignmentId: z
      .string()
      .meta({ description: 'ID of this roleAssignment.' })
      .exactOptional(),
    roleId: z
      .string()
      .meta({ description: 'The ID of the role that is assigned.' })
      .exactOptional(),
    scopeType: z
      .string()
      .meta({ description: 'The scope in which this role is assigned.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines an assignment of a role.' })

export type RoleAssignment = z.infer<typeof RoleAssignmentSchema>

export const RoleAssignmentsSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  items: z
    .array(RoleAssignmentSchema)
    .meta({ description: 'A list of RoleAssignment resources.' })
    .exactOptional(),
  kind: z
    .string()
    .default('admin#directory#roleAssignments')
    .meta({
      description:
        'The type of the API resource. This is always `admin#directory#roleAssignments`.',
    })
    .exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type RoleAssignments = z.infer<typeof RoleAssignmentsSchema>

export const RolesSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  items: z.array(RoleSchema).meta({ description: 'A list of Role resources.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#roles')
    .meta({ description: 'The type of the API resource. This is always `admin#directory#roles`.' })
    .exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type Roles = z.infer<typeof RolesSchema>

export const SchemaFieldSpecSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display Name of the field.' }).exactOptional(),
    etag: z.string().meta({ description: 'The ETag of the field.' }).exactOptional(),
    fieldId: z
      .string()
      .meta({ description: 'The unique identifier of the field (Read-only)' })
      .exactOptional(),
    fieldName: z.string().meta({ description: 'The name of the field.' }).exactOptional(),
    fieldType: z.string().meta({ description: 'The type of the field.' }).exactOptional(),
    indexed: z
      .boolean()
      .default(true)
      .meta({
        description: 'Boolean specifying whether the field is indexed or not. Default: `true`.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#schema#fieldspec')
      .meta({
        description:
          'The kind of resource this is. For schema fields this is always `admin#directory#schema#fieldspec`.',
      })
      .exactOptional(),
    multiValued: z
      .boolean()
      .meta({
        description:
          'A boolean specifying whether this is a multi-valued field or not. Default: `false`.',
      })
      .exactOptional(),
    numericIndexingSpec: z
      .object({
        maxValue: z
          .number()
          .meta({
            description:
              'Maximum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
          })
          .exactOptional(),
        minValue: z
          .number()
          .meta({
            description:
              'Minimum value of this field. This is meant to be indicative rather than enforced. Values outside this range will still be indexed, but search may not be as performant.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Indexing spec for a numeric field. By default, only exact match queries will be supported for numeric fields. Setting the `numericIndexingSpec` allows range queries to be supported.',
      })
      .exactOptional(),
    readAccessType: z
      .string()
      .default('ALL_DOMAIN_USERS')
      .meta({
        description:
          'Specifies who can view values of this field. See [Retrieve users as a non-administrator](/admin-sdk/directory/v1/guides/manage-users#retrieve_users_non_admin) for more information. Note: It may take up to 24 hours for changes to this field to be reflected.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'You can use schemas to add custom fields to user profiles. You can use these fields to store information such as the projects your users work on, their physical locations, their hire dates, or whatever else fits your business needs. For more information, see [Custom User Fields](/admin-sdk/directory/v1/guides/manage-schemas).',
  })

export type SchemaFieldSpec = z.infer<typeof SchemaFieldSpecSchema>

export const SchemaSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name for the schema.' }).exactOptional(),
    etag: z.string().meta({ description: 'The ETag of the resource.' }).exactOptional(),
    fields: z
      .array(SchemaFieldSpecSchema)
      .meta({ description: 'A list of fields in the schema.' })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#schema')
      .meta({ description: 'Kind of resource this is.' })
      .exactOptional(),
    schemaId: z
      .string()
      .meta({ description: 'The unique identifier of the schema (Read-only)' })
      .exactOptional(),
    schemaName: z
      .string()
      .meta({
        description:
          "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The type of API resource. For Schema resources, this is always `admin#directory#schema`.',
  })

export type Schema = z.infer<typeof SchemaSchema>

export const SchemasSchema = z
  .object({
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#schemas')
      .meta({ description: 'Kind of resource this is.' })
      .exactOptional(),
    schemas: z
      .array(SchemaSchema)
      .meta({ description: 'A list of UserSchema objects.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON response template for List Schema operation in Directory API.' })

export type Schemas = z.infer<typeof SchemasSchema>

export const TokenSchema = z
  .object({
    anonymous: z
      .boolean()
      .meta({
        description:
          'Whether the application is registered with Google. The value is `true` if the application has an anonymous Client ID.',
      })
      .exactOptional(),
    clientId: z
      .string()
      .meta({ description: 'The Client ID of the application the token is issued to.' })
      .exactOptional(),
    displayText: z
      .string()
      .meta({ description: 'The displayable name of the application the token is issued to.' })
      .exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#token')
      .meta({
        description: 'The type of the API resource. This is always `admin#directory#token`.',
      })
      .exactOptional(),
    nativeApp: z
      .boolean()
      .meta({
        description:
          'Whether the token is issued to an installed application. The value is `true` if the application is installed to a desktop or mobile device.',
      })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'A list of authorization scopes the application is granted.' })
      .exactOptional(),
    userKey: z
      .string()
      .meta({ description: 'The unique ID of the user that issued the token.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for token resource in Directory API.' })

export type Token = z.infer<typeof TokenSchema>

export const TokensSchema = z
  .object({
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    items: z.array(TokenSchema).meta({ description: 'A list of Token resources.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#tokenList')
      .meta({
        description: 'The type of the API resource. This is always `admin#directory#tokenList`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON response template for List tokens operation in Directory API.' })

export type Tokens = z.infer<typeof TokensSchema>

export const UserCustomPropertiesSchema = z
  .record(z.string(), z.any())
  .meta({
    description:
      'JSON template for a set of custom properties (i.e. all fields in a particular schema)',
  })

export type UserCustomProperties = z.infer<typeof UserCustomPropertiesSchema>

export const UserNameSchema = z.object({
  displayName: z
    .string()
    .meta({ description: "The user's display name. Limit: 256 characters." })
    .exactOptional(),
  familyName: z
    .string()
    .meta({ description: "The user's last name. Required when creating a user account." })
    .exactOptional(),
  fullName: z
    .string()
    .meta({
      description: "The user's full name formed by concatenating the first and last name values.",
    })
    .exactOptional(),
  givenName: z
    .string()
    .meta({ description: "The user's first name. Required when creating a user account." })
    .exactOptional(),
})

export type UserName = z.infer<typeof UserNameSchema>

export const UserSchema = z
  .object({
    addresses: z
      .any()
      .meta({
        description:
          "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
      })
      .exactOptional(),
    agreedToTerms: z
      .boolean()
      .meta({
        description:
          'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
        readOnly: true,
      })
      .exactOptional(),
    aliases: z
      .array(z.string())
      .meta({
        description: "Output only. The list of the user's alias email addresses.",
        readOnly: true,
      })
      .exactOptional(),
    archived: z.boolean().meta({ description: 'Indicates if user is archived.' }).exactOptional(),
    changePasswordAtNextLogin: z
      .boolean()
      .meta({
        description:
          "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
      })
      .exactOptional(),
    creationTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "User's G Suite account creation time. (Read-only)", readOnly: true })
      .exactOptional(),
    customSchemas: z
      .record(z.string(), UserCustomPropertiesSchema)
      .meta({
        description:
          "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
      })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
        readOnly: true,
      })
      .exactOptional(),
    deletionTime: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    emails: z
      .any()
      .meta({
        description:
          "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({ description: 'Output only. ETag of the resource.', readOnly: true })
      .exactOptional(),
    externalIds: z
      .any()
      .meta({
        description:
          'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
      })
      .exactOptional(),
    gender: z
      .any()
      .meta({
        description: "The user's gender. The maximum allowed data size for this field is 1KB.",
      })
      .exactOptional(),
    hashFunction: z
      .string()
      .meta({
        description:
          'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
      })
      .exactOptional(),
    ims: z
      .any()
      .meta({
        description:
          "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
      })
      .exactOptional(),
    includeInGlobalAddressList: z
      .boolean()
      .meta({
        description:
          "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
      })
      .exactOptional(),
    ipWhitelisted: z
      .boolean()
      .meta({
        description:
          "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
      })
      .exactOptional(),
    isAdmin: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
        readOnly: true,
      })
      .exactOptional(),
    isDelegatedAdmin: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
        readOnly: true,
      })
      .exactOptional(),
    isEnforcedIn2Sv: z
      .boolean()
      .meta({
        description: 'Output only. Is 2-step verification enforced (Read-only)',
        readOnly: true,
      })
      .exactOptional(),
    isEnrolledIn2Sv: z
      .boolean()
      .meta({
        description: 'Output only. Is enrolled in 2-step verification (Read-only)',
        readOnly: true,
      })
      .exactOptional(),
    isMailboxSetup: z
      .boolean()
      .meta({
        description:
          "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
        readOnly: true,
      })
      .exactOptional(),
    keywords: z
      .any()
      .meta({
        description:
          "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
      })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#user')
      .meta({
        description:
          'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
        readOnly: true,
      })
      .exactOptional(),
    languages: z
      .any()
      .meta({
        description: "The user's languages. The maximum allowed data size for this field is 1KB.",
      })
      .exactOptional(),
    lastLoginTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "User's last login time. (Read-only)", readOnly: true })
      .exactOptional(),
    locations: z
      .any()
      .meta({
        description: "The user's locations. The maximum allowed data size for this field is 10KB.",
      })
      .exactOptional(),
    name: UserNameSchema.meta({
      description:
        'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
    }).exactOptional(),
    nonEditableAliases: z
      .array(z.string())
      .meta({
        description:
          "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
        readOnly: true,
      })
      .exactOptional(),
    notes: z.any().meta({ description: 'Notes for the user.' }).exactOptional(),
    orgUnitPath: z
      .string()
      .meta({
        description:
          'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
      })
      .exactOptional(),
    organizations: z
      .any()
      .meta({
        description:
          'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
      })
      .exactOptional(),
    password: z.string().meta({ description: "User's password" }).exactOptional(),
    phones: z
      .any()
      .meta({
        description:
          "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
      })
      .exactOptional(),
    posixAccounts: z
      .any()
      .meta({
        description:
          'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
      })
      .exactOptional(),
    primaryEmail: z
      .string()
      .meta({
        description:
          "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
      })
      .exactOptional(),
    recoveryEmail: z.string().meta({ description: 'Recovery email of the user.' }).exactOptional(),
    recoveryPhone: z
      .string()
      .meta({
        description:
          'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
      })
      .exactOptional(),
    relations: z
      .any()
      .meta({
        description:
          "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
      })
      .exactOptional(),
    sshPublicKeys: z.any().meta({ description: 'A list of SSH public keys.' }).exactOptional(),
    suspended: z.boolean().meta({ description: 'Indicates if user is suspended.' }).exactOptional(),
    suspensionReason: z
      .string()
      .meta({
        description:
          'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
        readOnly: true,
      })
      .exactOptional(),
    thumbnailPhotoEtag: z
      .string()
      .meta({ description: "Output only. ETag of the user's photo (Read-only)", readOnly: true })
      .exactOptional(),
    thumbnailPhotoUrl: z
      .string()
      .meta({
        description:
          "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
        readOnly: true,
      })
      .exactOptional(),
    websites: z
      .any()
      .meta({
        description: "The user's websites. The maximum allowed data size for this field is 2KB.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The Directory API allows you to create and manage your account's users, user aliases, and user Google profile photos. For more information about common tasks, see the [User Accounts Developer's Guide](/admin-sdk/directory/v1/guides/manage-users.html) and the [User Aliases Developer's Guide](/admin-sdk/directory/v1/guides/manage-user-aliases.html).",
  })

export type User = z.infer<typeof UserSchema>

export const UserAboutSchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description:
          'About entry can have a type which indicates the content type. It can either be plain or html. By default, notes contents are assumed to contain plain text.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'Actual value of notes.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for About (notes) of a user in Directory API.' })

export type UserAbout = z.infer<typeof UserAboutSchema>

export const UserAddressSchema = z
  .object({
    country: z.string().meta({ description: 'Country.' }).exactOptional(),
    countryCode: z.string().meta({ description: 'Country code.' }).exactOptional(),
    customType: z.string().meta({ description: 'Custom type.' }).exactOptional(),
    extendedAddress: z.string().meta({ description: 'Extended Address.' }).exactOptional(),
    formatted: z.string().meta({ description: 'Formatted address.' }).exactOptional(),
    locality: z.string().meta({ description: 'Locality.' }).exactOptional(),
    poBox: z.string().meta({ description: 'Other parts of address.' }).exactOptional(),
    postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
    primary: z
      .boolean()
      .meta({
        description:
          "If this is user's primary address. Only one entry could be marked as primary.",
      })
      .exactOptional(),
    region: z.string().meta({ description: 'Region.' }).exactOptional(),
    sourceIsStructured: z
      .boolean()
      .meta({
        description:
          'User supplied address was structured. Structured addresses are NOT supported at this time. You might be able to write structured addresses but any values will eventually be clobbered.',
      })
      .exactOptional(),
    streetAddress: z.string().meta({ description: 'Street.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Each entry can have a type which indicates standard values of that entry. For example address could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such type should have the CUSTOM value as type and also have a customType value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for address.' })

export type UserAddress = z.infer<typeof UserAddressSchema>

export const UserAliasSchema = z
  .object({
    alias: z.string().meta({ description: 'The alias email address.' }).exactOptional(),
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    id: z.string().meta({ description: 'The unique ID for the user.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The type of the API resource. For Alias resources, the value is `admin#directory#alias`.',
      })
      .exactOptional(),
    primaryEmail: z
      .string()
      .meta({ description: "The user's primary email address." })
      .exactOptional(),
  })
  .meta({
    description: 'The Directory API manages aliases, which are alternative email addresses.',
  })

export type UserAlias = z.infer<typeof UserAliasSchema>

export const UserEmailSchema = z
  .object({
    address: z.string().meta({ description: 'Email id of the user.' }).exactOptional(),
    customType: z.string().meta({ description: 'Custom Type.' }).exactOptional(),
    primary: z
      .boolean()
      .meta({
        description: "If this is user's primary email. Only one entry could be marked as primary.",
      })
      .exactOptional(),
    public_key_encryption_certificates: z
      .object({
        certificate: z
          .string()
          .meta({
            description:
              'X.509 encryption certificate in `PEM` format. Must only be an end-entity (leaf) certificate.',
          })
          .exactOptional(),
        is_default: z
          .boolean()
          .meta({
            description: 'Whether this is the default certificate for the given email address.',
          })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description:
              "Denotes the certificate's state in its lifecycle. Possible values are `not_yet_validated`, `valid`, `invalid`, `expired`, and `revoked`.",
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Public Key Encryption Certificates. Current limit: 1 per email address, and 5 per user.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example email could be of home, work etc. In addition to the standard type, an entry can have a custom type and can take any value Such types should have the CUSTOM value as type and also have a customType value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an email.' })

export type UserEmail = z.infer<typeof UserEmailSchema>

export const UserExternalIdSchema = z
  .object({
    customType: z.string().meta({ description: 'Custom type.' }).exactOptional(),
    type: z.string().meta({ description: 'The type of the Id.' }).exactOptional(),
    value: z.string().meta({ description: 'The value of the id.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for an externalId entry.' })

export type UserExternalId = z.infer<typeof UserExternalIdSchema>

export const UserGenderSchema = z.object({
  addressMeAs: z
    .string()
    .meta({
      description:
        'AddressMeAs. A human-readable string containing the proper way to refer to the profile owner by humans for example he/him/his or they/them/their.',
    })
    .exactOptional(),
  customGender: z.string().meta({ description: 'Custom gender.' }).exactOptional(),
  type: z.string().meta({ description: 'Gender.' }).exactOptional(),
})

export type UserGender = z.infer<typeof UserGenderSchema>

export const UserImSchema = z
  .object({
    customProtocol: z.string().meta({ description: 'Custom protocol.' }).exactOptional(),
    customType: z.string().meta({ description: 'Custom type.' }).exactOptional(),
    im: z.string().meta({ description: 'Instant messenger id.' }).exactOptional(),
    primary: z
      .boolean()
      .meta({
        description: "If this is user's primary im. Only one entry could be marked as primary.",
      })
      .exactOptional(),
    protocol: z
      .string()
      .meta({
        description:
          'Protocol used in the instant messenger. It should be one of the values from ImProtocolTypes map. Similar to type it can take a CUSTOM value and specify the custom name in customProtocol field.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example instant messengers could be of home work etc. In addition to the standard type an entry can have a custom type and can take any value. Such types should have the CUSTOM value as type and also have a customType value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for instant messenger of an user.' })

export type UserIm = z.infer<typeof UserImSchema>

export const UserKeywordSchema = z
  .object({
    customType: z.string().meta({ description: 'Custom Type.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Each entry can have a type which indicates standard type of that entry. For example keyword could be of type occupation or outlook. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'Keyword.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a keyword entry.' })

export type UserKeyword = z.infer<typeof UserKeywordSchema>

export const UserLanguageSchema = z
  .object({
    customLanguage: z
      .string()
      .meta({
        description:
          "Other language. User can provide their own language name if there is no corresponding ISO 639 language code. If this is set, `languageCode` can't be set.",
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          "ISO 639 string representation of a language. See [Language Codes](/admin-sdk/directory/v1/languages) for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. Illegal values cause `SchemaException`. If this is set, `customLanguage` can't be set.",
      })
      .exactOptional(),
    preference: z
      .string()
      .meta({
        description:
          "Optional. If present, controls whether the specified `languageCode` is the user's preferred language. If `customLanguage` is set, this can't be set. Allowed values are `preferred` and `not_preferred`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for a language entry.' })

export type UserLanguage = z.infer<typeof UserLanguageSchema>

export const UserLocationSchema = z
  .object({
    area: z
      .string()
      .meta({
        description:
          "Textual location. This is most useful for display purposes to concisely describe the location. For example 'Mountain View, CA', 'Near Seattle', 'US-NYC-9TH 9A209A.''",
      })
      .exactOptional(),
    buildingId: z.string().meta({ description: 'Building Identifier.' }).exactOptional(),
    customType: z.string().meta({ description: 'Custom Type.' }).exactOptional(),
    deskCode: z
      .string()
      .meta({ description: 'Most specific textual code of individual desk location.' })
      .exactOptional(),
    floorName: z.string().meta({ description: 'Floor name/number.' }).exactOptional(),
    floorSection: z
      .string()
      .meta({
        description:
          "Floor section. More specific location within the floor. For example if a floor is divided into sections 'A', 'B' and 'C' this field would identify one of those values.",
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          "Each entry can have a type which indicates standard types of that entry. For example location could be of types default and desk. In addition to standard type an entry can have a custom type and can give it any name. Such types should have 'custom' as type and also have a customType value.",
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for a location entry.' })

export type UserLocation = z.infer<typeof UserLocationSchema>

export const UserMakeAdminSchema = z.object({
  status: z
    .boolean()
    .meta({ description: 'Indicates the administrator status of the user.' })
    .exactOptional(),
})

export type UserMakeAdmin = z.infer<typeof UserMakeAdminSchema>

export const UserOrganizationSchema = z
  .object({
    costCenter: z
      .string()
      .meta({ description: 'The cost center of the users department.' })
      .exactOptional(),
    customType: z.string().meta({ description: 'Custom type.' }).exactOptional(),
    department: z
      .string()
      .meta({ description: 'Department within the organization.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the organization.' })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'The domain to which the organization belongs to.' })
      .exactOptional(),
    fullTimeEquivalent: z
      .int32()
      .meta({
        description:
          'The full-time equivalent millipercent within the organization (100000 = 100%).',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'Location of the organization. This need not be fully qualified address.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the organization' }).exactOptional(),
    primary: z
      .boolean()
      .meta({ description: "If it user's primary organization." })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol of the organization.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title (designation) of the user in the organization.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example organization could be of school work etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a CustomType value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an organization entry.' })

export type UserOrganization = z.infer<typeof UserOrganizationSchema>

export const UserPhoneSchema = z
  .object({
    customType: z.string().meta({ description: 'Custom Type.' }).exactOptional(),
    primary: z
      .boolean()
      .meta({ description: "If this is user's primary phone or not." })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example phone could be of home_fax work mobile etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'Phone number.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a phone entry.' })

export type UserPhone = z.infer<typeof UserPhoneSchema>

export const UserPhotoSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  height: z.int32().meta({ description: 'Height of the photo in pixels.' }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID the API uses to uniquely identify the user.' })
    .exactOptional(),
  kind: z
    .string()
    .default('admin#directory#user#photo')
    .meta({
      description:
        'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
    })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({
      description:
        'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
    })
    .exactOptional(),
  photoData: z
    .string()
    .meta({
      description:
        "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
    })
    .exactOptional(),
  primaryEmail: z
    .string()
    .meta({ description: "The user's primary email address." })
    .exactOptional(),
  width: z.int32().meta({ description: 'Width of the photo in pixels.' }).exactOptional(),
})

export type UserPhoto = z.infer<typeof UserPhotoSchema>

export const UserPosixAccountSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'A POSIX account field identifier.' })
      .exactOptional(),
    gecos: z
      .string()
      .meta({ description: 'The GECOS (user information) for this account.' })
      .exactOptional(),
    gid: z.string().meta({ description: 'The default group ID.' }).exactOptional(),
    homeDirectory: z
      .string()
      .meta({ description: 'The path to the home directory for this account.' })
      .exactOptional(),
    operatingSystemType: z
      .string()
      .meta({ description: 'The operating system type for this account.' })
      .exactOptional(),
    primary: z
      .boolean()
      .meta({ description: "If this is user's primary account within the SystemId." })
      .exactOptional(),
    shell: z
      .string()
      .meta({ description: 'The path to the login shell for this account.' })
      .exactOptional(),
    systemId: z
      .string()
      .meta({ description: 'System identifier for which account Username or Uid apply to.' })
      .exactOptional(),
    uid: z.string().meta({ description: 'The POSIX compliant user ID.' }).exactOptional(),
    username: z.string().meta({ description: 'The username of the account.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a POSIX account entry.' })

export type UserPosixAccount = z.infer<typeof UserPosixAccountSchema>

export const UserRelationSchema = z
  .object({
    customType: z.string().meta({ description: 'Custom Type.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The relation of the user. Some of the possible values are mother father sister brother manager assistant partner.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The name of the relation.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a relation entry.' })

export type UserRelation = z.infer<typeof UserRelationSchema>

export const UserSshPublicKeySchema = z
  .object({
    expirationTimeUsec: z
      .string()
      .meta({ description: 'An expiration time in microseconds since epoch.' })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description: 'A SHA-256 fingerprint of the SSH public key. (Read-only)',
        readOnly: true,
      })
      .exactOptional(),
    key: z.string().meta({ description: 'An SSH public key.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a POSIX account entry.' })

export type UserSshPublicKey = z.infer<typeof UserSshPublicKeySchema>

export const UserUndeleteSchema = z.object({
  orgUnitPath: z.string().meta({ description: 'OrgUnit of User' }).exactOptional(),
})

export type UserUndelete = z.infer<typeof UserUndeleteSchema>

export const UserWebsiteSchema = z
  .object({
    customType: z.string().meta({ description: 'Custom Type.' }).exactOptional(),
    primary: z
      .boolean()
      .meta({ description: "If this is user's primary website or not." })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Each entry can have a type which indicates standard types of that entry. For example website could be of home work blog etc. In addition to the standard type an entry can have a custom type and can give it any name. Such types should have the CUSTOM value as type and also have a customType value.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'Website.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a website entry.' })

export type UserWebsite = z.infer<typeof UserWebsiteSchema>

export const UsersSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  kind: z
    .string()
    .default('admin#directory#users')
    .meta({ description: 'Kind of resource this is.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token used to access next page of this result.' })
    .exactOptional(),
  trigger_event: z
    .string()
    .meta({
      description: 'Event that triggered this response (only used in case of Push Response)',
    })
    .exactOptional(),
  users: z.array(UserSchema).meta({ description: 'A list of user objects.' }).exactOptional(),
})

export type Users = z.infer<typeof UsersSchema>

export const VerificationCodeSchema = z
  .object({
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('admin#directory#verificationCode')
      .meta({
        description: 'The type of the resource. This is always `admin#directory#verificationCode`.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'The obfuscated unique ID of the user.' })
      .exactOptional(),
    verificationCode: z
      .string()
      .meta({
        description:
          'A current verification code for the user. Invalidated or used verification codes are not returned as part of the result.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Directory API allows you to view, generate, and invalidate backup verification codes for a user.',
  })

export type VerificationCode = z.infer<typeof VerificationCodeSchema>

export const VerificationCodesSchema = z
  .object({
    etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    items: z
      .array(VerificationCodeSchema)
      .meta({ description: 'A list of verification code resources.' })
      .exactOptional(),
    kind: z
      .string()
      .default('admin#directory#verificationCodesList')
      .meta({
        description:
          'The type of the resource. This is always `admin#directory#verificationCodesList`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'JSON response template for list verification codes operation in Directory API.',
  })

export type VerificationCodes = z.infer<typeof VerificationCodesSchema>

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
  param: z.object({ customerId: z.string() }),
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
    includeChildOrgunits: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    orderBy: z
      .enum(['annotatedLocation', 'annotatedUser', 'lastSync', 'notes', 'serialNumber', 'status'])
      .exactOptional(),
    orgUnitPath: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    projection: z.enum(['BASIC', 'FULL']).exactOptional(),
    query: z.string().exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: ChromeOsDevicesSchema,
})

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuHandler =
  defineHandler({
    param: z.object({ customerId: z.string() }),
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
      orgUnitPath: z.string(),
    }),
    json: ChromeOsMoveDevicesToOuSchema,
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: z.object({ customerId: z.string(), deviceId: z.string() }),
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
    projection: z.enum(['BASIC', 'FULL']).exactOptional(),
  }),
  response: ChromeOsDeviceSchema,
})

export const putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: z.object({ customerId: z.string(), deviceId: z.string() }),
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
    projection: z.enum(['BASIC', 'FULL']).exactOptional(),
  }),
  json: ChromeOsDeviceSchema,
  response: ChromeOsDeviceSchema,
})

export const patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler = defineHandler({
  param: z.object({ customerId: z.string(), deviceId: z.string() }),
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
    projection: z.enum(['BASIC', 'FULL']).exactOptional(),
  }),
  json: ChromeOsDeviceSchema,
  response: ChromeOsDeviceSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), deviceId: z.string(), commandId: z.string() }),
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
    response: DirectoryChromeosdevicesCommandSchema,
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommandHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), deviceId: z.string() }),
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
    json: DirectoryChromeosdevicesIssueCommandRequestSchema,
    response: DirectoryChromeosdevicesIssueCommandResponseSchema,
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), resourceId: z.string() }),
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
    json: ChromeOsDeviceActionSchema,
  })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusHandler =
  defineHandler({
    param: z.object({ customerId: z.string() }),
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
    json: BatchChangeChromeOsDeviceStatusRequestSchema,
    response: BatchChangeChromeOsDeviceStatusResponseSchema,
  })

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    orderBy: z
      .enum(['deviceId', 'email', 'lastSync', 'model', 'name', 'os', 'status', 'type'])
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    projection: z.enum(['BASIC', 'FULL']).exactOptional(),
    query: z.string().exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: MobileDevicesSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler({
  param: z.object({ customerId: z.string(), resourceId: z.string() }),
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
    projection: z.enum(['BASIC', 'FULL']).exactOptional(),
  }),
  response: MobileDeviceSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler = defineHandler(
  {
    param: z.object({ customerId: z.string(), resourceId: z.string() }),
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
  },
)

export const postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), resourceId: z.string() }),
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
    json: MobileDeviceActionSchema,
  })

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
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
    orgUnitPath: z.string().exactOptional(),
    type: z.enum(['all', 'children', 'allIncludingParent']).exactOptional(),
  }),
  response: OrgUnitsSchema,
})

export const postAdminDirectoryV1CustomerCustomerIdOrgunitsHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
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
  json: OrgUnitSchema,
  response: OrgUnitSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: z.object({ customerId: z.string(), orgUnitPath: z.string() }),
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
  response: OrgUnitSchema,
})

export const putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: z.object({ customerId: z.string(), orgUnitPath: z.string() }),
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
  json: OrgUnitSchema,
  response: OrgUnitSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: z.object({ customerId: z.string(), orgUnitPath: z.string() }),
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
})

export const patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler = defineHandler({
  param: z.object({ customerId: z.string(), orgUnitPath: z.string() }),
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
  json: OrgUnitSchema,
  response: OrgUnitSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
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
  response: SchemasSchema,
})

export const postAdminDirectoryV1CustomerCustomerIdSchemasHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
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
  json: SchemaSchema,
  response: SchemaSchema,
})

export const getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: z.object({ customerId: z.string(), schemaKey: z.string() }),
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
  response: SchemaSchema,
})

export const putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: z.object({ customerId: z.string(), schemaKey: z.string() }),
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
  json: SchemaSchema,
  response: SchemaSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: z.object({ customerId: z.string(), schemaKey: z.string() }),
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
})

export const patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler = defineHandler({
  param: z.object({ customerId: z.string(), schemaKey: z.string() }),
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
  json: SchemaSchema,
  response: SchemaSchema,
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
    parentDomainName: z.string().exactOptional(),
  }),
  response: DomainAliasesSchema,
})

export const postAdminDirectoryV1CustomerCustomerDomainaliasesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  json: DomainAliasSchema,
  response: DomainAliasSchema,
})

export const getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler = defineHandler(
  {
    param: z.object({ customer: z.string(), domainAliasName: z.string() }),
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
    response: DomainAliasSchema,
  },
)

export const deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler =
  defineHandler({
    param: z.object({ customer: z.string(), domainAliasName: z.string() }),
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
  })

export const getAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  response: Domains2Schema,
})

export const postAdminDirectoryV1CustomerCustomerDomainsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  json: DomainsSchema,
  response: DomainsSchema,
})

export const getAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: z.object({ customer: z.string(), domainName: z.string() }),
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
  response: DomainsSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler = defineHandler({
  param: z.object({ customer: z.string(), domainName: z.string() }),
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
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: BuildingsSchema,
})

export const postAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
    coordinatesSource: z
      .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
      .exactOptional(),
  }),
  json: BuildingSchema,
  response: BuildingSchema,
})

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: z.object({ customer: z.string(), buildingId: z.string() }),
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
    response: BuildingSchema,
  },
)

export const putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler = defineHandler(
  {
    param: z.object({ customer: z.string(), buildingId: z.string() }),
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
      coordinatesSource: z
        .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
        .exactOptional(),
    }),
    json: BuildingSchema,
    response: BuildingSchema,
  },
)

export const deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), buildingId: z.string() }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), buildingId: z.string() }),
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
      coordinatesSource: z
        .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
        .exactOptional(),
    }),
    json: BuildingSchema,
    response: BuildingSchema,
  })

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: CalendarResourcesSchema,
})

export const postAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  json: CalendarResourceSchema,
  response: CalendarResourceSchema,
})

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), calendarResourceId: z.string() }),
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
    response: CalendarResourceSchema,
  })

export const putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), calendarResourceId: z.string() }),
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
    json: CalendarResourceSchema,
    response: CalendarResourceSchema,
  })

export const deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), calendarResourceId: z.string() }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), calendarResourceId: z.string() }),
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
    json: CalendarResourceSchema,
    response: CalendarResourceSchema,
  })

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: FeaturesSchema,
})

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  json: FeatureSchema,
  response: FeatureSchema,
})

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: z.object({ customer: z.string(), featureKey: z.string() }),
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
  response: FeatureSchema,
})

export const putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler = defineHandler({
  param: z.object({ customer: z.string(), featureKey: z.string() }),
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
  json: FeatureSchema,
  response: FeatureSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: z.object({ customer: z.string(), featureKey: z.string() }),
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
  })

export const patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler =
  defineHandler({
    param: z.object({ customer: z.string(), featureKey: z.string() }),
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
    json: FeatureSchema,
    response: FeatureSchema,
  })

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameHandler =
  defineHandler({
    param: z.object({ customer: z.string(), oldName: z.string() }),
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
    json: FeatureRenameSchema,
  })

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
    includeIndirectRoleAssignments: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    roleId: z.string().exactOptional(),
    userKey: z.string().exactOptional(),
  }),
  response: RoleAssignmentsSchema,
})

export const postAdminDirectoryV1CustomerCustomerRoleassignmentsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  json: RoleAssignmentSchema,
  response: RoleAssignmentSchema,
})

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), roleAssignmentId: z.string() }),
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
    response: RoleAssignmentSchema,
  })

export const deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler =
  defineHandler({
    param: z.object({ customer: z.string(), roleAssignmentId: z.string() }),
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
  })

export const getAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: RolesSchema,
})

export const postAdminDirectoryV1CustomerCustomerRolesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  json: RoleSchema,
  response: RoleSchema,
})

export const getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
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
  response: PrivilegesSchema,
})

export const getAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: z.object({ customer: z.string(), roleId: z.string() }),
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
  response: RoleSchema,
})

export const putAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: z.object({ customer: z.string(), roleId: z.string() }),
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
  json: RoleSchema,
  response: RoleSchema,
})

export const deleteAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: z.object({ customer: z.string(), roleId: z.string() }),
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
})

export const patchAdminDirectoryV1CustomerCustomerRolesRoleIdHandler = defineHandler({
  param: z.object({ customer: z.string(), roleId: z.string() }),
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
  json: RoleSchema,
  response: RoleSchema,
})

export const getAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: z.object({ customerKey: z.string() }),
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
  response: CustomerSchema,
})

export const putAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: z.object({ customerKey: z.string() }),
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
  json: CustomerSchema,
  response: CustomerSchema,
})

export const patchAdminDirectoryV1CustomersCustomerKeyHandler = defineHandler({
  param: z.object({ customerKey: z.string() }),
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
  json: CustomerSchema,
  response: CustomerSchema,
})

export const getAdminDirectoryV1GroupsHandler = defineHandler({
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
    customer: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    orderBy: z.literal('email').exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    userKey: z.string().exactOptional(),
  }),
  response: GroupsSchema,
})

export const postAdminDirectoryV1GroupsHandler = defineHandler({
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
  json: GroupSchema,
  response: GroupSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
  response: GroupSchema,
})

export const putAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
})

export const patchAdminDirectoryV1GroupsGroupKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
  json: GroupSchema,
  response: GroupSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
  response: AliasesSchema,
})

export const postAdminDirectoryV1GroupsGroupKeyAliasesHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
  json: AliasSchema,
  response: AliasSchema,
})

export const deleteAdminDirectoryV1GroupsGroupKeyAliasesAliasHandler = defineHandler({
  param: z.object({ groupKey: z.string(), alias: z.string() }),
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
})

export const getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string(), memberKey: z.string() }),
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
  response: MembersHasMemberSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
    includeDerivedMembership: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    roles: z.string().exactOptional(),
  }),
  response: MembersSchema,
})

export const postAdminDirectoryV1GroupsGroupKeyMembersHandler = defineHandler({
  param: z.object({ groupKey: z.string() }),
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
  json: MemberSchema,
  response: MemberSchema,
})

export const getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string(), memberKey: z.string() }),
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
  response: MemberSchema,
})

export const putAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string(), memberKey: z.string() }),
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
  json: MemberSchema,
  response: MemberSchema,
})

export const deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string(), memberKey: z.string() }),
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
})

export const patchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler = defineHandler({
  param: z.object({ groupKey: z.string(), memberKey: z.string() }),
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
  json: MemberSchema,
  response: MemberSchema,
})

export const getAdminDirectoryV1UsersHandler = defineHandler({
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
    customFieldMask: z.string().exactOptional(),
    customer: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    orderBy: z.enum(['email', 'familyName', 'givenName']).exactOptional(),
    pageToken: z.string().exactOptional(),
    projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
    query: z.string().exactOptional(),
    showDeleted: z.string().exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
  }),
  response: UsersSchema,
})

export const postAdminDirectoryV1UsersHandler = defineHandler({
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
    resolveConflictAccount: z.stringbool().exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const postAdminDirectoryV1UsersWatchHandler = defineHandler({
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
    customFieldMask: z.string().exactOptional(),
    customer: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    orderBy: z.enum(['email', 'familyName', 'givenName']).exactOptional(),
    pageToken: z.string().exactOptional(),
    projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
    query: z.string().exactOptional(),
    showDeleted: z.string().exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
    customFieldMask: z.string().exactOptional(),
    projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
    viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
  }),
  response: UserSchema,
})

export const putAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
})

export const patchAdminDirectoryV1UsersUserKeyHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const getAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
    event: z.enum(['add', 'delete']).exactOptional(),
  }),
  response: AliasesSchema,
})

export const postAdminDirectoryV1UsersUserKeyAliasesHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  json: AliasSchema,
  response: AliasSchema,
})

export const postAdminDirectoryV1UsersUserKeyAliasesWatchHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
    event: z.enum(['add', 'delete']).exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyAliasesAliasHandler = defineHandler({
  param: z.object({ userKey: z.string(), alias: z.string() }),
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
})

export const getAdminDirectoryV1UsersUserKeyAspsHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  response: AspsSchema,
})

export const getAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: z.object({
    userKey: z.string(),
    codeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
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
  response: AspSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyAspsCodeIdHandler = defineHandler({
  param: z.object({
    userKey: z.string(),
    codeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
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
})

export const postAdminDirectoryV1UsersUserKeyMakeAdminHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  json: UserMakeAdminSchema,
})

export const getAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  response: UserPhotoSchema,
})

export const putAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  json: UserPhotoSchema,
  response: UserPhotoSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
})

export const patchAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  json: UserPhotoSchema,
  response: UserPhotoSchema,
})

export const postAdminDirectoryV1UsersUserKeySignOutHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
})

export const getAdminDirectoryV1UsersUserKeyTokensHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  response: TokensSchema,
})

export const getAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: z.object({ userKey: z.string(), clientId: z.string() }),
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
  response: TokenSchema,
})

export const deleteAdminDirectoryV1UsersUserKeyTokensClientIdHandler = defineHandler({
  param: z.object({ userKey: z.string(), clientId: z.string() }),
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
})

export const postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
})

export const postAdminDirectoryV1UsersUserKeyUndeleteHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  json: UserUndeleteSchema,
})

export const getAdminDirectoryV1UsersUserKeyVerificationCodesHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
  response: VerificationCodesSchema,
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesGenerateHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
})

export const postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateHandler = defineHandler({
  param: z.object({ userKey: z.string() }),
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
})

export const getAdminDirectoryV1NameHandler = defineHandler({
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
  response: PrintServerSchema,
})

export const deleteAdminDirectoryV1NameHandler = defineHandler({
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

export const patchAdminDirectoryV1NameHandler = defineHandler({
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
  json: PrintServerSchema,
  response: PrintServerSchema,
})

export const getAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPrintServersResponseSchema,
})

export const postAdminDirectoryV1ParentChromePrintServersHandler = defineHandler({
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
  json: PrintServerSchema,
  response: PrintServerSchema,
})

export const postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersHandler =
  defineHandler({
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
    json: BatchCreatePrintServersRequestSchema,
    response: BatchCreatePrintServersResponseSchema,
  })

export const postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersHandler =
  defineHandler({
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
    json: BatchDeletePrintServersRequestSchema,
    response: BatchDeletePrintServersResponseSchema,
  })

export const getAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPrintersResponseSchema,
})

export const postAdminDirectoryV1ParentChromePrintersHandler = defineHandler({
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
  json: PrinterSchema,
  response: PrinterSchema,
})

export const postAdminDirectoryV1ParentChromePrintersBatchCreatePrintersHandler = defineHandler({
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
  json: BatchCreatePrintersRequestSchema,
  response: BatchCreatePrintersResponseSchema,
})

export const postAdminDirectoryV1ParentChromePrintersBatchDeletePrintersHandler = defineHandler({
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
  json: BatchDeletePrintersRequestSchema,
  response: BatchDeletePrintersResponseSchema,
})

export const getAdminDirectoryV1ParentChromePrintersListPrinterModelsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPrinterModelsResponseSchema,
})

export const postAdminDirectoryV1ChannelsStopHandler = defineHandler({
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
  json: ChannelSchema,
})
