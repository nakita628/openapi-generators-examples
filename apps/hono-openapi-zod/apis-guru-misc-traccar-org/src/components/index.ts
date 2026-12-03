import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AttributeSchema = z
  .object({
    attribute: z.string().exactOptional(),
    description: z.string().exactOptional(),
    expression: z.string().exactOptional(),
    id: z.int().exactOptional(),
    type: z.string().meta({ description: 'String|Number|Boolean' }).exactOptional(),
  })
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const CalendarSchema = z
  .object({
    attributes: z.object({}).exactOptional(),
    data: z.string().meta({ description: 'base64 encoded in iCalendar format' }).exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Calendar' })

export type Calendar = z.infer<typeof CalendarSchema>

export const CommandSchema = z
  .object({
    attributes: z.object({}).exactOptional(),
    description: z.string().exactOptional(),
    deviceId: z.int().exactOptional(),
    id: z.int().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'Command' })

export type Command = z.infer<typeof CommandSchema>

export const CommandTypeSchema = z
  .object({ type: z.string().exactOptional() })
  .meta({ ref: 'CommandType' })

export type CommandType = z.infer<typeof CommandTypeSchema>

export const DeviceSchema = z
  .object({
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
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceAccumulatorsSchema = z
  .object({
    deviceId: z.int().exactOptional(),
    hours: z.number().exactOptional(),
    totalDistance: z.number().meta({ description: 'in meters' }).exactOptional(),
  })
  .meta({ ref: 'DeviceAccumulators' })

export type DeviceAccumulators = z.infer<typeof DeviceAccumulatorsSchema>

export const DriverSchema = z
  .object({
    attributes: z.object({}).exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    uniqueId: z.string().exactOptional(),
  })
  .meta({ ref: 'Driver' })

export type Driver = z.infer<typeof DriverSchema>

export const EventSchema = z
  .object({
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
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const GeofenceSchema = z
  .object({
    area: z.string().exactOptional(),
    attributes: z.object({}).exactOptional(),
    calendarId: z.int().exactOptional(),
    description: z.string().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Geofence' })

export type Geofence = z.infer<typeof GeofenceSchema>

export const GroupSchema = z
  .object({
    attributes: z.object({}).exactOptional(),
    groupId: z.int().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const MaintenanceSchema = z
  .object({
    attributes: z.object({}).exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    period: z.number().exactOptional(),
    start: z.number().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'Maintenance' })

export type Maintenance = z.infer<typeof MaintenanceSchema>

export const NotificationSchema = z
  .object({
    always: z.boolean().exactOptional(),
    attributes: z.object({}).exactOptional(),
    calendarId: z.int().exactOptional(),
    id: z.int().exactOptional(),
    mail: z.boolean().exactOptional(),
    sms: z.boolean().exactOptional(),
    type: z.string().exactOptional(),
    web: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationTypeSchema = z
  .object({ type: z.string().exactOptional() })
  .meta({ ref: 'NotificationType' })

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
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const PositionSchema = z
  .object({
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
  .meta({ ref: 'Position' })

export type Position = z.infer<typeof PositionSchema>

export const ReportStopsSchema = z
  .object({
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
  .meta({ ref: 'ReportStops' })

export type ReportStops = z.infer<typeof ReportStopsSchema>

export const ReportSummarySchema = z
  .object({
    averageSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
    deviceId: z.int().exactOptional(),
    deviceName: z.string().exactOptional(),
    distance: z.number().meta({ description: 'in meters' }).exactOptional(),
    engineHours: z.int().exactOptional(),
    maxSpeed: z.number().meta({ description: 'in knots' }).exactOptional(),
    spentFuel: z.number().meta({ description: 'in liters' }).exactOptional(),
  })
  .meta({ ref: 'ReportSummary' })

export type ReportSummary = z.infer<typeof ReportSummarySchema>

export const ReportTripsSchema = z
  .object({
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
  .meta({ ref: 'ReportTrips' })

export type ReportTrips = z.infer<typeof ReportTripsSchema>

export const ServerSchema = z
  .object({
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
  .meta({ ref: 'Server' })

export type Server = z.infer<typeof ServerSchema>

export const StatisticsSchema = z
  .object({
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
  .meta({ ref: 'Statistics' })

export type Statistics = z.infer<typeof StatisticsSchema>

export const UserSchema = z
  .object({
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
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const AllParamsSchema = resolver(z.stringbool())
export const DeviceIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const DeviceIdArrayParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    ),
  ),
)
export const EntityIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const FromTimeParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const GroupIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const GroupIdArrayParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    ),
  ),
)
export const RefreshParamsSchema = resolver(z.stringbool())
export const ToTimeParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UserIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)

export const BasicAuthSecurityScheme = {
  description: 'Basic HTTP authorization with _email_ and _password_',
  scheme: 'basic',
  type: 'http',
}

export const AttributeRequestBody = {
  content: { 'application/json': { schema: resolver(AttributeSchema) } },
  required: true,
}
export const CalendarRequestBody = {
  content: { 'application/json': { schema: resolver(CalendarSchema) } },
  required: true,
}
export const CommandRequestBody = {
  content: { 'application/json': { schema: resolver(CommandSchema) } },
  required: true,
}
export const DeviceRequestBody = {
  content: { 'application/json': { schema: resolver(DeviceSchema) } },
  required: true,
}
export const DriverRequestBody = {
  content: { 'application/json': { schema: resolver(DriverSchema) } },
  required: true,
}
export const GeofenceRequestBody = {
  content: { 'application/json': { schema: resolver(GeofenceSchema) } },
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: resolver(GroupSchema) } },
  required: true,
}
export const MaintenanceRequestBody = {
  content: { 'application/json': { schema: resolver(MaintenanceSchema) } },
  required: true,
}
export const NotificationRequestBody = {
  content: { 'application/json': { schema: resolver(NotificationSchema) } },
  required: true,
}
export const PermissionRequestBody = {
  content: { 'application/json': { schema: resolver(PermissionSchema) } },
  required: true,
}
export const UserRequestBody = {
  content: { 'application/json': { schema: resolver(UserSchema) } },
  required: true,
}
