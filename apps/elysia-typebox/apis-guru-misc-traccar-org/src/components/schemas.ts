import { t } from 'elysia'

export const AttributeSchema = t.Object({
  attribute: t.Optional(t.String()),
  description: t.Optional(t.String()),
  expression: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.Optional(t.String({ description: 'String|Number|Boolean' })),
})

export const CalendarSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  data: t.Optional(t.String({ description: 'base64 encoded in iCalendar format' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const CommandSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
})

export const CommandTypeSchema = t.Object({ type: t.Optional(t.String()) })

export const DeviceSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  category: t.Optional(t.String()),
  contact: t.Optional(t.String()),
  disabled: t.Optional(t.Boolean()),
  geofenceIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
  model: t.Optional(t.String()),
  name: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  positionId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  uniqueId: t.Optional(t.String()),
})

export const DeviceAccumulatorsSchema = t.Object({
  deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hours: t.Optional(t.Number()),
  totalDistance: t.Optional(t.Number({ description: 'in meters' })),
})

export const DriverSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  uniqueId: t.Optional(t.String()),
})

export const EventSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  eventTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
  geofenceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maintenanceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  positionId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
})

export const GeofenceSchema = t.Object({
  area: t.Optional(t.String()),
  attributes: t.Optional(t.Object({})),
  calendarId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const GroupSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const MaintenanceSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  period: t.Optional(t.Number()),
  start: t.Optional(t.Number()),
  type: t.Optional(t.String()),
})

export const NotificationSchema = t.Object({
  always: t.Optional(t.Boolean()),
  attributes: t.Optional(t.Object({})),
  calendarId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  mail: t.Optional(t.Boolean()),
  sms: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
  web: t.Optional(t.Boolean()),
})

export const NotificationTypeSchema = t.Object({ type: t.Optional(t.String()) })

export const PermissionSchema = t.Object(
  {
    attributeId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Computed Attribute Id, can be second parameter only',
      }),
    ),
    calendarId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Calendar Id, can be second parameter only and only in combination with userId',
      }),
    ),
    deviceId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Device Id, can be first parameter or second only in combination with userId',
      }),
    ),
    driverId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Driver Id, can be second parameter only',
      }),
    ),
    geofenceId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Geofence Id, can be second parameter only',
      }),
    ),
    groupId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Group Id, can be first parameter or second only in combination with userId',
      }),
    ),
    managedUserId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'User Id, can be second parameter only and only in combination with userId',
      }),
    ),
    notificationId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Notification Id, can be second parameter only',
      }),
    ),
    userId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'User Id, can be only first parameter' }),
    ),
  },
  {
    description:
      'This is a permission map that contain two object indexes. It is used to link/unlink objects. Order is important. Example: { deviceId:8, geofenceId: 16 }',
  },
)

export const PositionSchema = t.Object({
  accuracy: t.Optional(t.Number()),
  address: t.Optional(t.String()),
  altitude: t.Optional(t.Number()),
  attributes: t.Optional(t.Object({})),
  course: t.Optional(t.Number()),
  deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  deviceTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
  fixTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  latitude: t.Optional(t.Number()),
  longitude: t.Optional(t.Number()),
  network: t.Optional(t.Object({})),
  outdated: t.Optional(t.Boolean()),
  protocol: t.Optional(t.String()),
  serverTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
  speed: t.Optional(t.Number({ description: 'in knots' })),
  valid: t.Optional(t.Boolean()),
})

export const ReportStopsSchema = t.Object({
  address: t.Optional(t.String()),
  deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  deviceName: t.Optional(t.String()),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
  engineHours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lat: t.Optional(t.Number()),
  lon: t.Optional(t.Number()),
  spentFuel: t.Optional(t.Number({ description: 'in liters' })),
  startTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
})

export const ReportSummarySchema = t.Object({
  averageSpeed: t.Optional(t.Number({ description: 'in knots' })),
  deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  deviceName: t.Optional(t.String()),
  distance: t.Optional(t.Number({ description: 'in meters' })),
  engineHours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maxSpeed: t.Optional(t.Number({ description: 'in knots' })),
  spentFuel: t.Optional(t.Number({ description: 'in liters' })),
})

export const ReportTripsSchema = t.Object({
  averageSpeed: t.Optional(t.Number({ description: 'in knots' })),
  deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  deviceName: t.Optional(t.String()),
  distance: t.Optional(t.Number({ description: 'in meters' })),
  driverName: t.Optional(t.String()),
  driverUniqueId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endAddress: t.Optional(t.String()),
  endLat: t.Optional(t.Number()),
  endLon: t.Optional(t.Number()),
  endTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
  maxSpeed: t.Optional(t.Number({ description: 'in knots' })),
  spentFuel: t.Optional(t.Number({ description: 'in liters' })),
  startAddress: t.Optional(t.String()),
  startLat: t.Optional(t.Number()),
  startLon: t.Optional(t.Number()),
  startTime: t.Optional(t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })),
})

export const ServerSchema = t.Object({
  attributes: t.Optional(t.Object({})),
  bingKey: t.Optional(t.String()),
  coordinateFormat: t.Optional(t.String()),
  deviceReadonly: t.Optional(t.Boolean()),
  forceSettings: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  latitude: t.Optional(t.Number()),
  limitCommands: t.Optional(t.Boolean()),
  longitude: t.Optional(t.Number()),
  map: t.Optional(t.String()),
  mapUrl: t.Optional(t.String()),
  poiLayer: t.Optional(t.String()),
  readonly: t.Optional(t.Boolean()),
  registration: t.Optional(t.Boolean()),
  twelveHourFormat: t.Optional(t.Boolean()),
  version: t.Optional(t.String()),
  zoom: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const StatisticsSchema = t.Object({
  activeDevices: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  activeUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  captureTime: t.Optional(
    t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  messagesReceived: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  messagesStored: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  requests: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UserSchema = t.Object({
  administrator: t.Optional(t.Boolean()),
  attributes: t.Optional(t.Object({})),
  coordinateFormat: t.Optional(t.String()),
  deviceLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  deviceReadonly: t.Optional(t.Boolean()),
  disabled: t.Optional(t.Boolean()),
  email: t.Optional(t.String()),
  expirationTime: t.Optional(
    t.Date({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  latitude: t.Optional(t.Number()),
  limitCommands: t.Optional(t.Boolean()),
  longitude: t.Optional(t.Number()),
  map: t.Optional(t.String()),
  name: t.Optional(t.String()),
  password: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  poiLayer: t.Optional(t.String()),
  readonly: t.Optional(t.Boolean()),
  twelveHourFormat: t.Optional(t.Boolean()),
  userLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  zoom: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})
