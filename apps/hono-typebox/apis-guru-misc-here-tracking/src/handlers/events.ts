import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const eventsHandler = new Hono()
  .get(
    '/events/v3',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        eventSource: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('attach'),
                Type.Literal('battery'),
                Type.Literal('geofence'),
                Type.Literal('humidity'),
                Type.Literal('pressure'),
                Type.Literal('tamper'),
                Type.Literal('temperature'),
                Type.Literal('acceleration'),
                Type.Literal('dwelling'),
                Type.Literal('stock'),
                Type.Literal('detention'),
                Type.Literal('utilization'),
                Type.Literal('online'),
                Type.Literal('shipmentSchedule'),
              ],
              { description: 'The event source rule type.\n' },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('attach'),
                  Type.Literal('battery'),
                  Type.Literal('geofence'),
                  Type.Literal('humidity'),
                  Type.Literal('pressure'),
                  Type.Literal('tamper'),
                  Type.Literal('temperature'),
                  Type.Literal('acceleration'),
                  Type.Literal('dwelling'),
                  Type.Literal('stock'),
                  Type.Literal('detention'),
                  Type.Literal('utilization'),
                  Type.Literal('online'),
                  Type.Literal('shipmentSchedule'),
                ],
                { description: 'The event source rule type.\n' },
              ),
            ),
          ]),
        ),
        eventType: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('BELOW_RANGE'),
                Type.Literal('IN_RANGE'),
                Type.Literal('ABOVE_RANGE'),
                Type.Literal('FALSE_TO_TRUE'),
                Type.Literal('TRUE_TO_FALSE'),
                Type.Literal('EVENT'),
                Type.Literal('INSIDE_GEOFENCE'),
                Type.Literal('OUTSIDE_GEOFENCE'),
                Type.Literal('OVERSTOCK'),
                Type.Literal('NORMAL_VOLUME'),
                Type.Literal('UNDERSTOCK'),
                Type.Literal('DWELLING_STARTED'),
                Type.Literal('DWELLING_ENDED'),
                Type.Literal('DETENTION_STARTED'),
                Type.Literal('DETENTION_ENDED'),
                Type.Literal('UTILIZED'),
                Type.Literal('UNUTILIZED'),
                Type.Literal('SHIPMENT_EARLY'),
                Type.Literal('SHIPMENT_ON_TIME'),
                Type.Literal('SHIPMENT_DELAYED'),
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('BELOW_RANGE'),
                  Type.Literal('IN_RANGE'),
                  Type.Literal('ABOVE_RANGE'),
                  Type.Literal('FALSE_TO_TRUE'),
                  Type.Literal('TRUE_TO_FALSE'),
                  Type.Literal('EVENT'),
                  Type.Literal('INSIDE_GEOFENCE'),
                  Type.Literal('OUTSIDE_GEOFENCE'),
                  Type.Literal('OVERSTOCK'),
                  Type.Literal('NORMAL_VOLUME'),
                  Type.Literal('UNDERSTOCK'),
                  Type.Literal('DWELLING_STARTED'),
                  Type.Literal('DWELLING_ENDED'),
                  Type.Literal('DETENTION_STARTED'),
                  Type.Literal('DETENTION_ENDED'),
                  Type.Literal('UTILIZED'),
                  Type.Literal('UNUTILIZED'),
                  Type.Literal('SHIPMENT_EARLY'),
                  Type.Literal('SHIPMENT_ON_TIME'),
                  Type.Literal('SHIPMENT_DELAYED'),
                ],
                {
                  description:
                    'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                },
              ),
            ),
          ]),
        ),
        ruleId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
            }),
            Type.Array(
              Type.String({
                format: 'uuid',
                description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
              }),
            ),
          ]),
        ),
        initialState: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageToken: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appId: Type.Optional(Type.String({ minLength: 8 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/v3/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/events/v3/statuses',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        eventSource: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('attach'),
                Type.Literal('battery'),
                Type.Literal('geofence'),
                Type.Literal('humidity'),
                Type.Literal('pressure'),
                Type.Literal('tamper'),
                Type.Literal('temperature'),
                Type.Literal('acceleration'),
                Type.Literal('dwelling'),
                Type.Literal('stock'),
                Type.Literal('detention'),
                Type.Literal('utilization'),
                Type.Literal('online'),
                Type.Literal('shipmentSchedule'),
              ],
              { description: 'The event source rule type.\n' },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('attach'),
                  Type.Literal('battery'),
                  Type.Literal('geofence'),
                  Type.Literal('humidity'),
                  Type.Literal('pressure'),
                  Type.Literal('tamper'),
                  Type.Literal('temperature'),
                  Type.Literal('acceleration'),
                  Type.Literal('dwelling'),
                  Type.Literal('stock'),
                  Type.Literal('detention'),
                  Type.Literal('utilization'),
                  Type.Literal('online'),
                  Type.Literal('shipmentSchedule'),
                ],
                { description: 'The event source rule type.\n' },
              ),
            ),
          ]),
        ),
        eventType: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('BELOW_RANGE'),
                Type.Literal('IN_RANGE'),
                Type.Literal('ABOVE_RANGE'),
                Type.Literal('FALSE_TO_TRUE'),
                Type.Literal('TRUE_TO_FALSE'),
                Type.Literal('EVENT'),
                Type.Literal('INSIDE_GEOFENCE'),
                Type.Literal('OUTSIDE_GEOFENCE'),
                Type.Literal('OVERSTOCK'),
                Type.Literal('NORMAL_VOLUME'),
                Type.Literal('UNDERSTOCK'),
                Type.Literal('DWELLING_STARTED'),
                Type.Literal('DWELLING_ENDED'),
                Type.Literal('DETENTION_STARTED'),
                Type.Literal('DETENTION_ENDED'),
                Type.Literal('UTILIZED'),
                Type.Literal('UNUTILIZED'),
                Type.Literal('SHIPMENT_EARLY'),
                Type.Literal('SHIPMENT_ON_TIME'),
                Type.Literal('SHIPMENT_DELAYED'),
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('BELOW_RANGE'),
                  Type.Literal('IN_RANGE'),
                  Type.Literal('ABOVE_RANGE'),
                  Type.Literal('FALSE_TO_TRUE'),
                  Type.Literal('TRUE_TO_FALSE'),
                  Type.Literal('EVENT'),
                  Type.Literal('INSIDE_GEOFENCE'),
                  Type.Literal('OUTSIDE_GEOFENCE'),
                  Type.Literal('OVERSTOCK'),
                  Type.Literal('NORMAL_VOLUME'),
                  Type.Literal('UNDERSTOCK'),
                  Type.Literal('DWELLING_STARTED'),
                  Type.Literal('DWELLING_ENDED'),
                  Type.Literal('DETENTION_STARTED'),
                  Type.Literal('DETENTION_ENDED'),
                  Type.Literal('UTILIZED'),
                  Type.Literal('UNUTILIZED'),
                  Type.Literal('SHIPMENT_EARLY'),
                  Type.Literal('SHIPMENT_ON_TIME'),
                  Type.Literal('SHIPMENT_DELAYED'),
                ],
                {
                  description:
                    'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                },
              ),
            ),
          ]),
        ),
        trackingId: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
            Type.Array(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            ),
          ]),
        ),
        ruleId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
            }),
            Type.Array(
              Type.String({
                format: 'uuid',
                description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
              }),
            ),
          ]),
        ),
        geofenceId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'ID of the geofence. Must be a valid UUIDv4.\nThis filter can be used to filter results related to dwelling event source.\n',
            }),
            Type.Array(
              Type.String({
                format: 'uuid',
                description:
                  'ID of the geofence. Must be a valid UUIDv4.\nThis filter can be used to filter results related to dwelling event source.\n',
              }),
            ),
          ]),
        ),
        shipments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appId: Type.Optional(Type.String({ minLength: 8 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/v3/statuses/deviceCounts',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        groupBy: Type.Optional(
          Type.Union([Type.Literal('ruleId'), Type.Literal('eventSource')], {
            description:
              'Define whether the number of devices and shipments in each event state is calculated per rule ID or per rule type.\n',
            default: 'ruleId',
          }),
        ),
        eventSource: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('attach'),
                Type.Literal('battery'),
                Type.Literal('geofence'),
                Type.Literal('humidity'),
                Type.Literal('pressure'),
                Type.Literal('tamper'),
                Type.Literal('temperature'),
                Type.Literal('acceleration'),
                Type.Literal('dwelling'),
                Type.Literal('detention'),
                Type.Literal('utilization'),
                Type.Literal('online'),
                Type.Literal('shipmentSchedule'),
              ],
              { description: 'Source of the event.\n' },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('attach'),
                  Type.Literal('battery'),
                  Type.Literal('geofence'),
                  Type.Literal('humidity'),
                  Type.Literal('pressure'),
                  Type.Literal('tamper'),
                  Type.Literal('temperature'),
                  Type.Literal('acceleration'),
                  Type.Literal('dwelling'),
                  Type.Literal('detention'),
                  Type.Literal('utilization'),
                  Type.Literal('online'),
                  Type.Literal('shipmentSchedule'),
                ],
                { description: 'Source of the event.\n' },
              ),
            ),
          ]),
        ),
        trackingId: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
            Type.Array(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            ),
          ]),
        ),
        ruleId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
            }),
            Type.Array(
              Type.String({
                format: 'uuid',
                description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
              }),
            ),
          ]),
        ),
        geofenceId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'ID of the geofence. Must be a valid UUIDv4.\nThis filter can be used to filter results related to dwelling event source.\n',
            }),
            Type.Array(
              Type.String({
                format: 'uuid',
                description:
                  'ID of the geofence. Must be a valid UUIDv4.\nThis filter can be used to filter results related to dwelling event source.\n',
              }),
            ),
          ]),
        ),
        shipments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageToken: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appId: Type.Optional(Type.String({ minLength: 8 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/v3/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/events/v3/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        eventSource: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('attach'),
                Type.Literal('battery'),
                Type.Literal('geofence'),
                Type.Literal('humidity'),
                Type.Literal('pressure'),
                Type.Literal('tamper'),
                Type.Literal('temperature'),
                Type.Literal('acceleration'),
                Type.Literal('dwelling'),
                Type.Literal('stock'),
                Type.Literal('detention'),
                Type.Literal('utilization'),
                Type.Literal('online'),
                Type.Literal('shipmentSchedule'),
              ],
              { description: 'The event source rule type.\n' },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('attach'),
                  Type.Literal('battery'),
                  Type.Literal('geofence'),
                  Type.Literal('humidity'),
                  Type.Literal('pressure'),
                  Type.Literal('tamper'),
                  Type.Literal('temperature'),
                  Type.Literal('acceleration'),
                  Type.Literal('dwelling'),
                  Type.Literal('stock'),
                  Type.Literal('detention'),
                  Type.Literal('utilization'),
                  Type.Literal('online'),
                  Type.Literal('shipmentSchedule'),
                ],
                { description: 'The event source rule type.\n' },
              ),
            ),
          ]),
        ),
        eventType: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('BELOW_RANGE'),
                Type.Literal('IN_RANGE'),
                Type.Literal('ABOVE_RANGE'),
                Type.Literal('FALSE_TO_TRUE'),
                Type.Literal('TRUE_TO_FALSE'),
                Type.Literal('EVENT'),
                Type.Literal('INSIDE_GEOFENCE'),
                Type.Literal('OUTSIDE_GEOFENCE'),
                Type.Literal('OVERSTOCK'),
                Type.Literal('NORMAL_VOLUME'),
                Type.Literal('UNDERSTOCK'),
                Type.Literal('DWELLING_STARTED'),
                Type.Literal('DWELLING_ENDED'),
                Type.Literal('DETENTION_STARTED'),
                Type.Literal('DETENTION_ENDED'),
                Type.Literal('UTILIZED'),
                Type.Literal('UNUTILIZED'),
                Type.Literal('SHIPMENT_EARLY'),
                Type.Literal('SHIPMENT_ON_TIME'),
                Type.Literal('SHIPMENT_DELAYED'),
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('BELOW_RANGE'),
                  Type.Literal('IN_RANGE'),
                  Type.Literal('ABOVE_RANGE'),
                  Type.Literal('FALSE_TO_TRUE'),
                  Type.Literal('TRUE_TO_FALSE'),
                  Type.Literal('EVENT'),
                  Type.Literal('INSIDE_GEOFENCE'),
                  Type.Literal('OUTSIDE_GEOFENCE'),
                  Type.Literal('OVERSTOCK'),
                  Type.Literal('NORMAL_VOLUME'),
                  Type.Literal('UNDERSTOCK'),
                  Type.Literal('DWELLING_STARTED'),
                  Type.Literal('DWELLING_ENDED'),
                  Type.Literal('DETENTION_STARTED'),
                  Type.Literal('DETENTION_ENDED'),
                  Type.Literal('UTILIZED'),
                  Type.Literal('UNUTILIZED'),
                  Type.Literal('SHIPMENT_EARLY'),
                  Type.Literal('SHIPMENT_ON_TIME'),
                  Type.Literal('SHIPMENT_DELAYED'),
                ],
                {
                  description:
                    'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                },
              ),
            ),
          ]),
        ),
        ruleId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
            }),
            Type.Array(
              Type.String({
                format: 'uuid',
                description: 'ID of the rule or geofence. Must be a valid UUIDv4.\n',
              }),
            ),
          ]),
        ),
        initialState: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageToken: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appId: Type.Optional(Type.String({ minLength: 8 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
