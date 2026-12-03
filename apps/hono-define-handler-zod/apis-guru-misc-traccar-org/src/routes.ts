import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AttributeSchema = z.object({
  attribute: z.string().exactOptional(),
  description: z.string().exactOptional(),
  expression: z.string().exactOptional(),
  id: z.int().exactOptional(),
  type: z.string().meta({ description: 'String|Number|Boolean' }).exactOptional(),
})

export type Attribute = z.infer<typeof AttributeSchema>

export const CalendarSchema = z.object({
  attributes: z.object({}).exactOptional(),
  data: z.string().meta({ description: 'base64 encoded in iCalendar format' }).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type Calendar = z.infer<typeof CalendarSchema>

export const CommandSchema = z.object({
  attributes: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  deviceId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  type: z.string().exactOptional(),
})

export type Command = z.infer<typeof CommandSchema>

export const CommandTypeSchema = z.object({ type: z.string().exactOptional() })

export type CommandType = z.infer<typeof CommandTypeSchema>

export const DeviceSchema = z.object({
  attributes: z.object({}).exactOptional(),
  category: z.string().exactOptional(),
  contact: z.string().exactOptional(),
  disabled: z.boolean().exactOptional(),
  geofenceIds: z.array(z.int()).exactOptional(),
  groupId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  lastUpdate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  model: z.string().exactOptional(),
  name: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  positionId: z.int().exactOptional(),
  status: z.string().exactOptional(),
  uniqueId: z.string().exactOptional(),
})

export type Device = z.infer<typeof DeviceSchema>

export const DeviceAccumulatorsSchema = z.object({
  deviceId: z.int().exactOptional(),
  hours: z.number().exactOptional(),
  totalDistance: z.number().meta({ description: 'in meters' }).exactOptional(),
})

export type DeviceAccumulators = z.infer<typeof DeviceAccumulatorsSchema>

export const DriverSchema = z.object({
  attributes: z.object({}).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  uniqueId: z.string().exactOptional(),
})

export type Driver = z.infer<typeof DriverSchema>

export const EventSchema = z.object({
  attributes: z.object({}).exactOptional(),
  deviceId: z.int().exactOptional(),
  eventTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  geofenceId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  maintenanceId: z.int().exactOptional(),
  positionId: z.int().exactOptional(),
  type: z.string().exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const GeofenceSchema = z.object({
  area: z.string().exactOptional(),
  attributes: z.object({}).exactOptional(),
  calendarId: z.int().exactOptional(),
  description: z.string().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type Geofence = z.infer<typeof GeofenceSchema>

export const GroupSchema = z.object({
  attributes: z.object({}).exactOptional(),
  groupId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const MaintenanceSchema = z.object({
  attributes: z.object({}).exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  period: z.number().exactOptional(),
  start: z.number().exactOptional(),
  type: z.string().exactOptional(),
})

export type Maintenance = z.infer<typeof MaintenanceSchema>

export const NotificationSchema = z.object({
  always: z.boolean().exactOptional(),
  attributes: z.object({}).exactOptional(),
  calendarId: z.int().exactOptional(),
  id: z.int().exactOptional(),
  mail: z.boolean().exactOptional(),
  sms: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
  web: z.boolean().exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationTypeSchema = z.object({ type: z.string().exactOptional() })

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const PermissionSchema = z
  .object({
    attributeId: z
      .int()
      .meta({ description: 'Computed Attribute Id, can be second parameter only' })
      .exactOptional(),
    calendarId: z
      .int()
      .meta({
        description:
          'Calendar Id, can be second parameter only and only in combination with userId',
      })
      .exactOptional(),
    deviceId: z
      .int()
      .meta({
        description: 'Device Id, can be first parameter or second only in combination with userId',
      })
      .exactOptional(),
    driverId: z
      .int()
      .meta({ description: 'Driver Id, can be second parameter only' })
      .exactOptional(),
    geofenceId: z
      .int()
      .meta({ description: 'Geofence Id, can be second parameter only' })
      .exactOptional(),
    groupId: z
      .int()
      .meta({
        description: 'Group Id, can be first parameter or second only in combination with userId',
      })
      .exactOptional(),
    managedUserId: z
      .int()
      .meta({
        description: 'User Id, can be second parameter only and only in combination with userId',
      })
      .exactOptional(),
    notificationId: z
      .int()
      .meta({ description: 'Notification Id, can be second parameter only' })
      .exactOptional(),
    userId: z.int().meta({ description: 'User Id, can be only first parameter' }).exactOptional(),
  })
  .meta({
    description:
      'This is a permission map that contain two object indexes. It is used to link/unlink objects. Order is important. Example: { deviceId:8, geofenceId: 16 }',
  })

export type Permission = z.infer<typeof PermissionSchema>

export const PositionSchema = z.object({
  accuracy: z.number().exactOptional(),
  address: z.string().exactOptional(),
  altitude: z.number().exactOptional(),
  attributes: z.object({}).exactOptional(),
  course: z.number().exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  fixTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  id: z.int().exactOptional(),
  latitude: z.number().exactOptional(),
  longitude: z.number().exactOptional(),
  network: z.object({}).exactOptional(),
  outdated: z.boolean().exactOptional(),
  protocol: z.string().exactOptional(),
  serverTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  speed: z.number().meta({ description: 'in knots' }).exactOptional(),
  valid: z.boolean().exactOptional(),
})

export type Position = z.infer<typeof PositionSchema>

export const ReportStopsSchema = z.object({
  address: z.string().exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceName: z.string().exactOptional(),
  duration: z.int().exactOptional(),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  engineHours: z.int().exactOptional(),
  lat: z.number().exactOptional(),
  lon: z.number().exactOptional(),
  spentFuel: z.number().meta({ description: 'in liters' }).exactOptional(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
})

export type ReportStops = z.infer<typeof ReportStopsSchema>

export const ReportSummarySchema = z.object({
  averageSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceName: z.string().exactOptional(),
  distance: z.number().meta({ description: 'in meters' }).exactOptional(),
  engineHours: z.int().exactOptional(),
  maxSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  spentFuel: z.number().meta({ description: 'in liters' }).exactOptional(),
})

export type ReportSummary = z.infer<typeof ReportSummarySchema>

export const ReportTripsSchema = z.object({
  averageSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  deviceId: z.int().exactOptional(),
  deviceName: z.string().exactOptional(),
  distance: z.number().meta({ description: 'in meters' }).exactOptional(),
  driverName: z.string().exactOptional(),
  driverUniqueId: z.int().exactOptional(),
  duration: z.int().exactOptional(),
  endAddress: z.string().exactOptional(),
  endLat: z.number().exactOptional(),
  endLon: z.number().exactOptional(),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  maxSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
  spentFuel: z.number().meta({ description: 'in liters' }).exactOptional(),
  startAddress: z.string().exactOptional(),
  startLat: z.number().exactOptional(),
  startLon: z.number().exactOptional(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
})

export type ReportTrips = z.infer<typeof ReportTripsSchema>

export const ServerSchema = z.object({
  attributes: z.object({}).exactOptional(),
  bingKey: z.string().exactOptional(),
  coordinateFormat: z.string().exactOptional(),
  deviceReadonly: z.boolean().exactOptional(),
  forceSettings: z.boolean().exactOptional(),
  id: z.int().exactOptional(),
  latitude: z.number().exactOptional(),
  limitCommands: z.boolean().exactOptional(),
  longitude: z.number().exactOptional(),
  map: z.string().exactOptional(),
  mapUrl: z.string().exactOptional(),
  poiLayer: z.string().exactOptional(),
  readonly: z.boolean().exactOptional(),
  registration: z.boolean().exactOptional(),
  twelveHourFormat: z.boolean().exactOptional(),
  version: z.string().exactOptional(),
  zoom: z.int().exactOptional(),
})

export type Server = z.infer<typeof ServerSchema>

export const StatisticsSchema = z.object({
  activeDevices: z.int().exactOptional(),
  activeUsers: z.int().exactOptional(),
  captureTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  messagesReceived: z.int().exactOptional(),
  messagesStored: z.int().exactOptional(),
  requests: z.int().exactOptional(),
})

export type Statistics = z.infer<typeof StatisticsSchema>

export const UserSchema = z.object({
  administrator: z.boolean().exactOptional(),
  attributes: z.object({}).exactOptional(),
  coordinateFormat: z.string().exactOptional(),
  deviceLimit: z.int().exactOptional(),
  deviceReadonly: z.boolean().exactOptional(),
  disabled: z.boolean().exactOptional(),
  email: z.string().exactOptional(),
  expirationTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
    .exactOptional(),
  id: z.int().exactOptional(),
  latitude: z.number().exactOptional(),
  limitCommands: z.boolean().exactOptional(),
  longitude: z.number().exactOptional(),
  map: z.string().exactOptional(),
  name: z.string().exactOptional(),
  password: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  poiLayer: z.string().exactOptional(),
  readonly: z.boolean().exactOptional(),
  twelveHourFormat: z.boolean().exactOptional(),
  userLimit: z.int().exactOptional(),
  zoom: z.int().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AllParamsSchema = z.stringbool()
export const DeviceIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const DeviceIdArrayParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  ),
)
export const EntityIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FromTimeParamsSchema = z.iso.datetime({ offset: true })
export const GroupIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const GroupIdArrayParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  ),
)
export const RefreshParamsSchema = z.stringbool()
export const ToTimeParamsSchema = z.iso.datetime({ offset: true })
export const UserIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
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

export const getAttributesComputedHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    refresh: z.stringbool().exactOptional(),
  }),
  response: z.array(AttributeSchema),
})

export const postAttributesComputedHandler = defineHandler({
  json: AttributeSchema,
  response: AttributeSchema,
})

export const putAttributesComputedIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AttributeSchema,
  response: AttributeSchema,
})

export const deleteAttributesComputedIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getCalendarsHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(CalendarSchema),
})

export const postCalendarsHandler = defineHandler({
  json: CalendarSchema,
  response: CalendarSchema,
})

export const putCalendarsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CalendarSchema,
  response: CalendarSchema,
})

export const deleteCalendarsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getCommandsHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    refresh: z.stringbool().exactOptional(),
  }),
  response: z.array(CommandSchema),
})

export const postCommandsHandler = defineHandler({ json: CommandSchema, response: CommandSchema })

export const getCommandsSendHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(CommandSchema),
})

export const postCommandsSendHandler = defineHandler({
  json: CommandSchema,
  response: CommandSchema,
})

export const getCommandsTypesHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    protocol: z.string().exactOptional(),
    textChannel: z.stringbool().exactOptional(),
  }),
  response: z.array(CommandTypeSchema),
})

export const putCommandsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CommandSchema,
  response: CommandSchema,
})

export const deleteCommandsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getDevicesHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    uniqueId: z.string().exactOptional(),
  }),
  response: z.array(DeviceSchema),
})

export const postDevicesHandler = defineHandler({ json: DeviceSchema, response: DeviceSchema })

export const putDevicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DeviceSchema,
  response: DeviceSchema,
})

export const deleteDevicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putDevicesIdAccumulatorsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DeviceAccumulatorsSchema,
})

export const getDriversHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    refresh: z.stringbool().exactOptional(),
  }),
  response: z.array(DriverSchema),
})

export const postDriversHandler = defineHandler({ json: DriverSchema, response: DriverSchema })

export const putDriversIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DriverSchema,
  response: DriverSchema,
})

export const deleteDriversIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getEventsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EventSchema,
})

export const getGeofencesHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    refresh: z.stringbool().exactOptional(),
  }),
  response: z.array(GeofenceSchema),
})

export const postGeofencesHandler = defineHandler({
  json: GeofenceSchema,
  response: GeofenceSchema,
})

export const putGeofencesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: GeofenceSchema,
  response: GeofenceSchema,
})

export const deleteGeofencesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(GroupSchema),
})

export const postGroupsHandler = defineHandler({ json: GroupSchema, response: GroupSchema })

export const putGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getMaintenanceHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    refresh: z.stringbool().exactOptional(),
  }),
  response: z.array(MaintenanceSchema),
})

export const postMaintenanceHandler = defineHandler({
  json: MaintenanceSchema,
  response: MaintenanceSchema,
})

export const putMaintenanceIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: MaintenanceSchema,
  response: MaintenanceSchema,
})

export const deleteMaintenanceIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getNotificationsHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    refresh: z.stringbool().exactOptional(),
  }),
  response: z.array(NotificationSchema),
})

export const postNotificationsHandler = defineHandler({
  json: NotificationSchema,
  response: NotificationSchema,
})

export const postNotificationsTestHandler = defineHandler({})

export const getNotificationsTypesHandler = defineHandler({
  response: z.array(NotificationTypeSchema),
})

export const putNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: NotificationSchema,
  response: NotificationSchema,
})

export const deleteNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postPermissionsHandler = defineHandler({
  json: PermissionSchema,
  response: PermissionSchema,
})

export const deletePermissionsHandler = defineHandler({ json: PermissionSchema })

export const getPositionsHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PositionSchema),
})

export const getReportsEventsHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
  }),
  response: z.array(EventSchema),
})

export const getReportsRouteHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
  }),
  response: z.array(PositionSchema),
})

export const getReportsStopsHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
  }),
  response: z.array(ReportStopsSchema),
})

export const getReportsSummaryHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
  }),
  response: z.array(ReportSummarySchema),
})

export const getReportsTripsHandler = defineHandler({
  query: z.object({
    deviceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
  }),
  response: z.array(ReportTripsSchema),
})

export const getServerHandler = defineHandler({ response: ServerSchema })

export const putServerHandler = defineHandler({ json: ServerSchema, response: ServerSchema })

export const getSessionHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional() }),
  response: UserSchema,
})

export const postSessionHandler = defineHandler({
  form: z.object({ email: z.string(), password: z.string() }),
  response: UserSchema,
})

export const deleteSessionHandler = defineHandler({})

export const getStatisticsHandler = defineHandler({
  query: z.object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) }),
  response: z.array(StatisticsSchema),
})

export const getUsersHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  response: z.array(UserSchema),
})

export const postUsersHandler = defineHandler({ json: UserSchema, response: UserSchema })

export const putUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})
