import * as v from 'valibot'

export const AttributeSchema = v.partial(
  v.object({
    attribute: v.string(),
    description: v.string(),
    expression: v.string(),
    id: v.pipe(v.number(), v.integer()),
    type: v.pipe(v.string(), v.description('String|Number|Boolean')),
  }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const CalendarSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    data: v.pipe(v.string(), v.description('base64 encoded in iCalendar format')),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
  }),
)

export type Calendar = v.InferOutput<typeof CalendarSchema>

export const CommandSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    description: v.string(),
    deviceId: v.pipe(v.number(), v.integer()),
    id: v.pipe(v.number(), v.integer()),
    type: v.string(),
  }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandTypeSchema = v.partial(v.object({ type: v.string() }))

export type CommandType = v.InferOutput<typeof CommandTypeSchema>

export const DeviceSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    category: v.string(),
    contact: v.string(),
    disabled: v.boolean(),
    geofenceIds: v.array(v.pipe(v.number(), v.integer())),
    groupId: v.pipe(v.number(), v.integer()),
    id: v.pipe(v.number(), v.integer()),
    lastUpdate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    model: v.string(),
    name: v.string(),
    phone: v.string(),
    positionId: v.pipe(v.number(), v.integer()),
    status: v.string(),
    uniqueId: v.string(),
  }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceAccumulatorsSchema = v.partial(
  v.object({
    deviceId: v.pipe(v.number(), v.integer()),
    hours: v.number(),
    totalDistance: v.pipe(v.number(), v.description('in meters')),
  }),
)

export type DeviceAccumulators = v.InferOutput<typeof DeviceAccumulatorsSchema>

export const DriverSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    uniqueId: v.string(),
  }),
)

export type Driver = v.InferOutput<typeof DriverSchema>

export const EventSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    deviceId: v.pipe(v.number(), v.integer()),
    eventTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    geofenceId: v.pipe(v.number(), v.integer()),
    id: v.pipe(v.number(), v.integer()),
    maintenanceId: v.pipe(v.number(), v.integer()),
    positionId: v.pipe(v.number(), v.integer()),
    type: v.string(),
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const GeofenceSchema = v.partial(
  v.object({
    area: v.string(),
    attributes: v.partial(v.object({})),
    calendarId: v.pipe(v.number(), v.integer()),
    description: v.string(),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
  }),
)

export type Geofence = v.InferOutput<typeof GeofenceSchema>

export const GroupSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    groupId: v.pipe(v.number(), v.integer()),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const MaintenanceSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    period: v.number(),
    start: v.number(),
    type: v.string(),
  }),
)

export type Maintenance = v.InferOutput<typeof MaintenanceSchema>

export const NotificationSchema = v.partial(
  v.object({
    always: v.boolean(),
    attributes: v.partial(v.object({})),
    calendarId: v.pipe(v.number(), v.integer()),
    id: v.pipe(v.number(), v.integer()),
    mail: v.boolean(),
    sms: v.boolean(),
    type: v.string(),
    web: v.boolean(),
  }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationTypeSchema = v.partial(v.object({ type: v.string() }))

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      attributeId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Computed Attribute Id, can be second parameter only'),
      ),
      calendarId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Calendar Id, can be second parameter only and only in combination with userId',
        ),
      ),
      deviceId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Device Id, can be first parameter or second only in combination with userId',
        ),
      ),
      driverId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Driver Id, can be second parameter only'),
      ),
      geofenceId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Geofence Id, can be second parameter only'),
      ),
      groupId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Group Id, can be first parameter or second only in combination with userId'),
      ),
      managedUserId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('User Id, can be second parameter only and only in combination with userId'),
      ),
      notificationId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Notification Id, can be second parameter only'),
      ),
      userId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('User Id, can be only first parameter'),
      ),
    }),
  ),
  v.description(
    'This is a permission map that contain two object indexes. It is used to link/unlink objects. Order is important. Example: { deviceId:8, geofenceId: 16 }',
  ),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PositionSchema = v.partial(
  v.object({
    accuracy: v.number(),
    address: v.string(),
    altitude: v.number(),
    attributes: v.partial(v.object({})),
    course: v.number(),
    deviceId: v.pipe(v.number(), v.integer()),
    deviceTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    fixTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    id: v.pipe(v.number(), v.integer()),
    latitude: v.number(),
    longitude: v.number(),
    network: v.partial(v.object({})),
    outdated: v.boolean(),
    protocol: v.string(),
    serverTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    speed: v.pipe(v.number(), v.description('in knots')),
    valid: v.boolean(),
  }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const ReportStopsSchema = v.partial(
  v.object({
    address: v.string(),
    deviceId: v.pipe(v.number(), v.integer()),
    deviceName: v.string(),
    duration: v.pipe(v.number(), v.integer()),
    endTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    engineHours: v.pipe(v.number(), v.integer()),
    lat: v.number(),
    lon: v.number(),
    spentFuel: v.pipe(v.number(), v.description('in liters')),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
  }),
)

export type ReportStops = v.InferOutput<typeof ReportStopsSchema>

export const ReportSummarySchema = v.partial(
  v.object({
    averageSpeed: v.pipe(v.number(), v.description('in knots')),
    deviceId: v.pipe(v.number(), v.integer()),
    deviceName: v.string(),
    distance: v.pipe(v.number(), v.description('in meters')),
    engineHours: v.pipe(v.number(), v.integer()),
    maxSpeed: v.pipe(v.number(), v.description('in knots')),
    spentFuel: v.pipe(v.number(), v.description('in liters')),
  }),
)

export type ReportSummary = v.InferOutput<typeof ReportSummarySchema>

export const ReportTripsSchema = v.partial(
  v.object({
    averageSpeed: v.pipe(v.number(), v.description('in knots')),
    deviceId: v.pipe(v.number(), v.integer()),
    deviceName: v.string(),
    distance: v.pipe(v.number(), v.description('in meters')),
    driverName: v.string(),
    driverUniqueId: v.pipe(v.number(), v.integer()),
    duration: v.pipe(v.number(), v.integer()),
    endAddress: v.string(),
    endLat: v.number(),
    endLon: v.number(),
    endTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    maxSpeed: v.pipe(v.number(), v.description('in knots')),
    spentFuel: v.pipe(v.number(), v.description('in liters')),
    startAddress: v.string(),
    startLat: v.number(),
    startLon: v.number(),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
  }),
)

export type ReportTrips = v.InferOutput<typeof ReportTripsSchema>

export const ServerSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({})),
    bingKey: v.string(),
    coordinateFormat: v.string(),
    deviceReadonly: v.boolean(),
    forceSettings: v.boolean(),
    id: v.pipe(v.number(), v.integer()),
    latitude: v.number(),
    limitCommands: v.boolean(),
    longitude: v.number(),
    map: v.string(),
    mapUrl: v.string(),
    poiLayer: v.string(),
    readonly: v.boolean(),
    registration: v.boolean(),
    twelveHourFormat: v.boolean(),
    version: v.string(),
    zoom: v.pipe(v.number(), v.integer()),
  }),
)

export type Server = v.InferOutput<typeof ServerSchema>

export const StatisticsSchema = v.partial(
  v.object({
    activeDevices: v.pipe(v.number(), v.integer()),
    activeUsers: v.pipe(v.number(), v.integer()),
    captureTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    messagesReceived: v.pipe(v.number(), v.integer()),
    messagesStored: v.pipe(v.number(), v.integer()),
    requests: v.pipe(v.number(), v.integer()),
  }),
)

export type Statistics = v.InferOutput<typeof StatisticsSchema>

export const UserSchema = v.partial(
  v.object({
    administrator: v.boolean(),
    attributes: v.partial(v.object({})),
    coordinateFormat: v.string(),
    deviceLimit: v.pipe(v.number(), v.integer()),
    deviceReadonly: v.boolean(),
    disabled: v.boolean(),
    email: v.string(),
    expirationTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
    ),
    id: v.pipe(v.number(), v.integer()),
    latitude: v.number(),
    limitCommands: v.boolean(),
    longitude: v.number(),
    map: v.string(),
    name: v.string(),
    password: v.string(),
    phone: v.string(),
    poiLayer: v.string(),
    readonly: v.boolean(),
    twelveHourFormat: v.boolean(),
    userLimit: v.pipe(v.number(), v.integer()),
    zoom: v.pipe(v.number(), v.integer()),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AllParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const DeviceIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const DeviceIdArrayParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  ),
)
export const EntityIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FromTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const GroupIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const GroupIdArrayParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  ),
)
export const RefreshParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ToTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UserIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

export const BasicAuthSecurityScheme = {
  description: 'Basic HTTP authorization with _email_ and _password_',
  scheme: 'basic',
  type: 'http',
}

export const AttributeRequestBody = {
  content: { 'application/json': { schema: AttributeSchema } },
  required: true,
}
export const CalendarRequestBody = {
  content: { 'application/json': { schema: CalendarSchema } },
  required: true,
}
export const CommandRequestBody = {
  content: { 'application/json': { schema: CommandSchema } },
  required: true,
}
export const DeviceRequestBody = {
  content: { 'application/json': { schema: DeviceSchema } },
  required: true,
}
export const DriverRequestBody = {
  content: { 'application/json': { schema: DriverSchema } },
  required: true,
}
export const GeofenceRequestBody = {
  content: { 'application/json': { schema: GeofenceSchema } },
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: GroupSchema } },
  required: true,
}
export const MaintenanceRequestBody = {
  content: { 'application/json': { schema: MaintenanceSchema } },
  required: true,
}
export const NotificationRequestBody = {
  content: { 'application/json': { schema: NotificationSchema } },
  required: true,
}
export const PermissionRequestBody = {
  content: { 'application/json': { schema: PermissionSchema } },
  required: true,
}
export const UserRequestBody = {
  content: { 'application/json': { schema: UserSchema } },
  required: true,
}
