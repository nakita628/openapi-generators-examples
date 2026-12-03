import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AttributeSchema = Schema.Struct({
  attribute: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  expression: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'String|Number|Boolean' })),
}).annotate({ identifier: 'Attribute' })

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const CalendarSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'base64 encoded in iCalendar format' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Calendar' })

export type Calendar = Schema.Schema.Type<typeof CalendarSchema>

export const CommandSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Command' })

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const CommandTypeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CommandType' })

export type CommandType = Schema.Schema.Type<typeof CommandTypeSchema>

export const DeviceSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  category: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(Schema.String),
  disabled: Schema.optionalKey(Schema.Boolean),
  geofenceIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lastUpdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  model: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  positionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
  uniqueId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceAccumulatorsSchema = Schema.Struct({
  deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hours: Schema.optionalKey(Schema.Number),
  totalDistance: Schema.optionalKey(Schema.Number.annotate({ description: 'in meters' })),
}).annotate({ identifier: 'DeviceAccumulators' })

export type DeviceAccumulators = Schema.Schema.Type<typeof DeviceAccumulatorsSchema>

export const DriverSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  uniqueId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Driver' })

export type Driver = Schema.Schema.Type<typeof DriverSchema>

export const EventSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  eventTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  geofenceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maintenanceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  positionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const GeofenceSchema = Schema.Struct({
  area: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Struct({})),
  calendarId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Geofence' })

export type Geofence = Schema.Schema.Type<typeof GeofenceSchema>

export const GroupSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const MaintenanceSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  period: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Maintenance' })

export type Maintenance = Schema.Schema.Type<typeof MaintenanceSchema>

export const NotificationSchema = Schema.Struct({
  always: Schema.optionalKey(Schema.Boolean),
  attributes: Schema.optionalKey(Schema.Struct({})),
  calendarId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mail: Schema.optionalKey(Schema.Boolean),
  sms: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
  web: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationTypeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'NotificationType' })

export type NotificationType = Schema.Schema.Type<typeof NotificationTypeSchema>

export const PermissionSchema = Schema.Struct({
  attributeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Computed Attribute Id, can be second parameter only',
    }),
  ),
  calendarId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Calendar Id, can be second parameter only and only in combination with userId',
    }),
  ),
  deviceId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Device Id, can be first parameter or second only in combination with userId',
    }),
  ),
  driverId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Driver Id, can be second parameter only',
    }),
  ),
  geofenceId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Geofence Id, can be second parameter only',
    }),
  ),
  groupId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Group Id, can be first parameter or second only in combination with userId',
    }),
  ),
  managedUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'User Id, can be second parameter only and only in combination with userId',
    }),
  ),
  notificationId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Notification Id, can be second parameter only',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'User Id, can be only first parameter',
    }),
  ),
})
  .annotate({
    description:
      'This is a permission map that contain two object indexes. It is used to link/unlink objects. Order is important. Example: { deviceId:8, geofenceId: 16 }',
  })
  .annotate({ identifier: 'Permission' })

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const PositionSchema = Schema.Struct({
  accuracy: Schema.optionalKey(Schema.Number),
  address: Schema.optionalKey(Schema.String),
  altitude: Schema.optionalKey(Schema.Number),
  attributes: Schema.optionalKey(Schema.Struct({})),
  course: Schema.optionalKey(Schema.Number),
  deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deviceTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  fixTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  network: Schema.optionalKey(Schema.Struct({})),
  outdated: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.String),
  serverTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  speed: Schema.optionalKey(Schema.Number.annotate({ description: 'in knots' })),
  valid: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Position' })

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const ReportStopsSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deviceName: Schema.optionalKey(Schema.String),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  engineHours: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lat: Schema.optionalKey(Schema.Number),
  lon: Schema.optionalKey(Schema.Number),
  spentFuel: Schema.optionalKey(Schema.Number.annotate({ description: 'in liters' })),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
}).annotate({ identifier: 'ReportStops' })

export type ReportStops = Schema.Schema.Type<typeof ReportStopsSchema>

export const ReportSummarySchema = Schema.Struct({
  averageSpeed: Schema.optionalKey(Schema.Number.annotate({ description: 'in knots' })),
  deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deviceName: Schema.optionalKey(Schema.String),
  distance: Schema.optionalKey(Schema.Number.annotate({ description: 'in meters' })),
  engineHours: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxSpeed: Schema.optionalKey(Schema.Number.annotate({ description: 'in knots' })),
  spentFuel: Schema.optionalKey(Schema.Number.annotate({ description: 'in liters' })),
}).annotate({ identifier: 'ReportSummary' })

export type ReportSummary = Schema.Schema.Type<typeof ReportSummarySchema>

export const ReportTripsSchema = Schema.Struct({
  averageSpeed: Schema.optionalKey(Schema.Number.annotate({ description: 'in knots' })),
  deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deviceName: Schema.optionalKey(Schema.String),
  distance: Schema.optionalKey(Schema.Number.annotate({ description: 'in meters' })),
  driverName: Schema.optionalKey(Schema.String),
  driverUniqueId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endAddress: Schema.optionalKey(Schema.String),
  endLat: Schema.optionalKey(Schema.Number),
  endLon: Schema.optionalKey(Schema.Number),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  maxSpeed: Schema.optionalKey(Schema.Number.annotate({ description: 'in knots' })),
  spentFuel: Schema.optionalKey(Schema.Number.annotate({ description: 'in liters' })),
  startAddress: Schema.optionalKey(Schema.String),
  startLat: Schema.optionalKey(Schema.Number),
  startLon: Schema.optionalKey(Schema.Number),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
}).annotate({ identifier: 'ReportTrips' })

export type ReportTrips = Schema.Schema.Type<typeof ReportTripsSchema>

export const ServerSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({})),
  bingKey: Schema.optionalKey(Schema.String),
  coordinateFormat: Schema.optionalKey(Schema.String),
  deviceReadonly: Schema.optionalKey(Schema.Boolean),
  forceSettings: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  latitude: Schema.optionalKey(Schema.Number),
  limitCommands: Schema.optionalKey(Schema.Boolean),
  longitude: Schema.optionalKey(Schema.Number),
  map: Schema.optionalKey(Schema.String),
  mapUrl: Schema.optionalKey(Schema.String),
  poiLayer: Schema.optionalKey(Schema.String),
  readonly: Schema.optionalKey(Schema.Boolean),
  registration: Schema.optionalKey(Schema.Boolean),
  twelveHourFormat: Schema.optionalKey(Schema.Boolean),
  version: Schema.optionalKey(Schema.String),
  zoom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Server' })

export type Server = Schema.Schema.Type<typeof ServerSchema>

export const StatisticsSchema = Schema.Struct({
  activeDevices: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  activeUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  captureTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  messagesReceived: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  messagesStored: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  requests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Statistics' })

export type Statistics = Schema.Schema.Type<typeof StatisticsSchema>

export const UserSchema = Schema.Struct({
  administrator: Schema.optionalKey(Schema.Boolean),
  attributes: Schema.optionalKey(Schema.Struct({})),
  coordinateFormat: Schema.optionalKey(Schema.String),
  deviceLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deviceReadonly: Schema.optionalKey(Schema.Boolean),
  disabled: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(Schema.String),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  latitude: Schema.optionalKey(Schema.Number),
  limitCommands: Schema.optionalKey(Schema.Boolean),
  longitude: Schema.optionalKey(Schema.Number),
  map: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  poiLayer: Schema.optionalKey(Schema.String),
  readonly: Schema.optionalKey(Schema.Boolean),
  twelveHourFormat: Schema.optionalKey(Schema.Boolean),
  userLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  zoom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const AllParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const DeviceIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const DeviceIdArrayParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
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
      ),
    ),
  ),
)
export const EntityIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const FromTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const GroupIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const GroupIdArrayParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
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
      ),
    ),
  ),
)
export const RefreshParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const ToTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UserIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)

export const BasicAuthSecurityScheme = {
  description: 'Basic HTTP authorization with _email_ and _password_',
  scheme: 'basic',
  type: 'http',
}

export const AttributeRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(AttributeSchema)) } },
  required: true,
}
export const CalendarRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(CalendarSchema)) } },
  required: true,
}
export const CommandRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommandSchema)) } },
  required: true,
}
export const DeviceRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) } },
  required: true,
}
export const DriverRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(DriverSchema)) } },
  required: true,
}
export const GeofenceRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(GeofenceSchema)) } },
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) } },
  required: true,
}
export const MaintenanceRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(MaintenanceSchema)) },
  },
  required: true,
}
export const NotificationRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotificationSchema)) },
  },
  required: true,
}
export const PermissionRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PermissionSchema)) },
  },
  required: true,
}
export const UserRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) } },
  required: true,
}
