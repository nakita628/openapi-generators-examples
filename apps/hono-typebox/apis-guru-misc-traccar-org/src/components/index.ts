import { Type, Codec, type Static } from 'typebox'

export const AttributeSchema = Type.Object({
  attribute: Type.Optional(Type.String()),
  description: Type.Optional(Type.String()),
  expression: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  type: Type.Optional(Type.String({ description: 'String|Number|Boolean' })),
})

export type Attribute = Static<typeof AttributeSchema>

export const CalendarSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  data: Type.Optional(Type.String({ description: 'base64 encoded in iCalendar format' })),
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
})

export type Calendar = Static<typeof CalendarSchema>

export const CommandSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  description: Type.Optional(Type.String()),
  deviceId: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  type: Type.Optional(Type.String()),
})

export type Command = Static<typeof CommandSchema>

export const CommandTypeSchema = Type.Object({ type: Type.Optional(Type.String()) })

export type CommandType = Static<typeof CommandTypeSchema>

export const DeviceSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  category: Type.Optional(Type.String()),
  contact: Type.Optional(Type.String()),
  disabled: Type.Optional(Type.Boolean()),
  geofenceIds: Type.Optional(Type.Array(Type.Integer())),
  groupId: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  lastUpdate: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  model: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  phone: Type.Optional(Type.String()),
  positionId: Type.Optional(Type.Integer()),
  status: Type.Optional(Type.String()),
  uniqueId: Type.Optional(Type.String()),
})

export type Device = Static<typeof DeviceSchema>

export const DeviceAccumulatorsSchema = Type.Object({
  deviceId: Type.Optional(Type.Integer()),
  hours: Type.Optional(Type.Number()),
  totalDistance: Type.Optional(Type.Number({ description: 'in meters' })),
})

export type DeviceAccumulators = Static<typeof DeviceAccumulatorsSchema>

export const DriverSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
  uniqueId: Type.Optional(Type.String()),
})

export type Driver = Static<typeof DriverSchema>

export const EventSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  deviceId: Type.Optional(Type.Integer()),
  eventTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  geofenceId: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  maintenanceId: Type.Optional(Type.Integer()),
  positionId: Type.Optional(Type.Integer()),
  type: Type.Optional(Type.String()),
})

export type Event = Static<typeof EventSchema>

export const GeofenceSchema = Type.Object({
  area: Type.Optional(Type.String()),
  attributes: Type.Optional(Type.Object({})),
  calendarId: Type.Optional(Type.Integer()),
  description: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
})

export type Geofence = Static<typeof GeofenceSchema>

export const GroupSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  groupId: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
})

export type Group = Static<typeof GroupSchema>

export const MaintenanceSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
  period: Type.Optional(Type.Number()),
  start: Type.Optional(Type.Number()),
  type: Type.Optional(Type.String()),
})

export type Maintenance = Static<typeof MaintenanceSchema>

export const NotificationSchema = Type.Object({
  always: Type.Optional(Type.Boolean()),
  attributes: Type.Optional(Type.Object({})),
  calendarId: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  mail: Type.Optional(Type.Boolean()),
  sms: Type.Optional(Type.Boolean()),
  type: Type.Optional(Type.String()),
  web: Type.Optional(Type.Boolean()),
})

export type Notification = Static<typeof NotificationSchema>

export const NotificationTypeSchema = Type.Object({ type: Type.Optional(Type.String()) })

export type NotificationType = Static<typeof NotificationTypeSchema>

export const PermissionSchema = Type.Object(
  {
    attributeId: Type.Optional(
      Type.Integer({ description: 'Computed Attribute Id, can be second parameter only' }),
    ),
    calendarId: Type.Optional(
      Type.Integer({
        description:
          'Calendar Id, can be second parameter only and only in combination with userId',
      }),
    ),
    deviceId: Type.Optional(
      Type.Integer({
        description: 'Device Id, can be first parameter or second only in combination with userId',
      }),
    ),
    driverId: Type.Optional(
      Type.Integer({ description: 'Driver Id, can be second parameter only' }),
    ),
    geofenceId: Type.Optional(
      Type.Integer({ description: 'Geofence Id, can be second parameter only' }),
    ),
    groupId: Type.Optional(
      Type.Integer({
        description: 'Group Id, can be first parameter or second only in combination with userId',
      }),
    ),
    managedUserId: Type.Optional(
      Type.Integer({
        description: 'User Id, can be second parameter only and only in combination with userId',
      }),
    ),
    notificationId: Type.Optional(
      Type.Integer({ description: 'Notification Id, can be second parameter only' }),
    ),
    userId: Type.Optional(Type.Integer({ description: 'User Id, can be only first parameter' })),
  },
  {
    description:
      'This is a permission map that contain two object indexes. It is used to link/unlink objects. Order is important. Example: { deviceId:8, geofenceId: 16 }',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const PositionSchema = Type.Object({
  accuracy: Type.Optional(Type.Number()),
  address: Type.Optional(Type.String()),
  altitude: Type.Optional(Type.Number()),
  attributes: Type.Optional(Type.Object({})),
  course: Type.Optional(Type.Number()),
  deviceId: Type.Optional(Type.Integer()),
  deviceTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  fixTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  id: Type.Optional(Type.Integer()),
  latitude: Type.Optional(Type.Number()),
  longitude: Type.Optional(Type.Number()),
  network: Type.Optional(Type.Object({})),
  outdated: Type.Optional(Type.Boolean()),
  protocol: Type.Optional(Type.String()),
  serverTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  speed: Type.Optional(Type.Number({ description: 'in knots' })),
  valid: Type.Optional(Type.Boolean()),
})

export type Position = Static<typeof PositionSchema>

export const ReportStopsSchema = Type.Object({
  address: Type.Optional(Type.String()),
  deviceId: Type.Optional(Type.Integer()),
  deviceName: Type.Optional(Type.String()),
  duration: Type.Optional(Type.Integer()),
  endTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  engineHours: Type.Optional(Type.Integer()),
  lat: Type.Optional(Type.Number()),
  lon: Type.Optional(Type.Number()),
  spentFuel: Type.Optional(Type.Number({ description: 'in liters' })),
  startTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
})

export type ReportStops = Static<typeof ReportStopsSchema>

export const ReportSummarySchema = Type.Object({
  averageSpeed: Type.Optional(Type.Number({ description: 'in knots' })),
  deviceId: Type.Optional(Type.Integer()),
  deviceName: Type.Optional(Type.String()),
  distance: Type.Optional(Type.Number({ description: 'in meters' })),
  engineHours: Type.Optional(Type.Integer()),
  maxSpeed: Type.Optional(Type.Number({ description: 'in knots' })),
  spentFuel: Type.Optional(Type.Number({ description: 'in liters' })),
})

export type ReportSummary = Static<typeof ReportSummarySchema>

export const ReportTripsSchema = Type.Object({
  averageSpeed: Type.Optional(Type.Number({ description: 'in knots' })),
  deviceId: Type.Optional(Type.Integer()),
  deviceName: Type.Optional(Type.String()),
  distance: Type.Optional(Type.Number({ description: 'in meters' })),
  driverName: Type.Optional(Type.String()),
  driverUniqueId: Type.Optional(Type.Integer()),
  duration: Type.Optional(Type.Integer()),
  endAddress: Type.Optional(Type.String()),
  endLat: Type.Optional(Type.Number()),
  endLon: Type.Optional(Type.Number()),
  endTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  maxSpeed: Type.Optional(Type.Number({ description: 'in knots' })),
  spentFuel: Type.Optional(Type.Number({ description: 'in liters' })),
  startAddress: Type.Optional(Type.String()),
  startLat: Type.Optional(Type.Number()),
  startLon: Type.Optional(Type.Number()),
  startTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
})

export type ReportTrips = Static<typeof ReportTripsSchema>

export const ServerSchema = Type.Object({
  attributes: Type.Optional(Type.Object({})),
  bingKey: Type.Optional(Type.String()),
  coordinateFormat: Type.Optional(Type.String()),
  deviceReadonly: Type.Optional(Type.Boolean()),
  forceSettings: Type.Optional(Type.Boolean()),
  id: Type.Optional(Type.Integer()),
  latitude: Type.Optional(Type.Number()),
  limitCommands: Type.Optional(Type.Boolean()),
  longitude: Type.Optional(Type.Number()),
  map: Type.Optional(Type.String()),
  mapUrl: Type.Optional(Type.String()),
  poiLayer: Type.Optional(Type.String()),
  readonly: Type.Optional(Type.Boolean()),
  registration: Type.Optional(Type.Boolean()),
  twelveHourFormat: Type.Optional(Type.Boolean()),
  version: Type.Optional(Type.String()),
  zoom: Type.Optional(Type.Integer()),
})

export type Server = Static<typeof ServerSchema>

export const StatisticsSchema = Type.Object({
  activeDevices: Type.Optional(Type.Integer()),
  activeUsers: Type.Optional(Type.Integer()),
  captureTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  messagesReceived: Type.Optional(Type.Integer()),
  messagesStored: Type.Optional(Type.Integer()),
  requests: Type.Optional(Type.Integer()),
})

export type Statistics = Static<typeof StatisticsSchema>

export const UserSchema = Type.Object({
  administrator: Type.Optional(Type.Boolean()),
  attributes: Type.Optional(Type.Object({})),
  coordinateFormat: Type.Optional(Type.String()),
  deviceLimit: Type.Optional(Type.Integer()),
  deviceReadonly: Type.Optional(Type.Boolean()),
  disabled: Type.Optional(Type.Boolean()),
  email: Type.Optional(Type.String()),
  expirationTime: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`',
    }),
  ),
  id: Type.Optional(Type.Integer()),
  latitude: Type.Optional(Type.Number()),
  limitCommands: Type.Optional(Type.Boolean()),
  longitude: Type.Optional(Type.Number()),
  map: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  password: Type.Optional(Type.String()),
  phone: Type.Optional(Type.String()),
  poiLayer: Type.Optional(Type.String()),
  readonly: Type.Optional(Type.Boolean()),
  twelveHourFormat: Type.Optional(Type.Boolean()),
  userLimit: Type.Optional(Type.Integer()),
  zoom: Type.Optional(Type.Integer()),
})

export type User = Static<typeof UserSchema>

export const AllParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const DeviceIdParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const DeviceIdArrayParamsSchema = Type.Array(
  Codec(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const EntityIdParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const FromTimeParamsSchema = Type.String({ format: 'date-time' })
export const GroupIdParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const GroupIdArrayParamsSchema = Type.Array(
  Codec(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const RefreshParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const ToTimeParamsSchema = Type.String({ format: 'date-time' })
export const UserIdParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))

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
