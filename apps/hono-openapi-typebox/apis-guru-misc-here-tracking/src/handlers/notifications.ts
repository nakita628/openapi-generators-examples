import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const notificationsHandler = new Hono()
  .get(
    '/notifications/v3/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.Optional(Type.String({ description: 'Health status' })) },
                    { examples: [{ message: 'healthy' }] },
                  ),
                ),
              ),
            },
          },
          description: 'OK\n\nThe service is performing as expected\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service health',
      tags: ['Notifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/v3/registration/:channelId',
    describeRoute({
      description: 'Gets details of the notification channel `channelId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    registration: Type.Optional(
                      Type.Union([
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('webhook'),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          url: Type.String({
                            description:
                              'A URL for webhook notifications capable of receiving POST requests.\n',
                          }),
                        }),
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('email'),
                          emailBounce: Type.Optional(
                            Type.Boolean({
                              description:
                                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                            }),
                          ),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          userId: Type.String({
                            pattern:
                              '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                            description: 'User Id.\n',
                          }),
                        }),
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('browserPull'),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          userId: Type.String({
                            pattern:
                              '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                            description: 'User Id.\n',
                          }),
                        }),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful\n\nThe notification channel was updated.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The channel ID was not found.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The channel ID not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a single notification channel information',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/v3/registration/:channelId',
    describeRoute({
      description:
        'Updates the `url`, `ruleId`, `eventSource`, `eventType` and `initialState` parameters of\nthe notification channel `channelId`. If a property is not provided in the request body,\nits value will be updated to null. When updating a webhook channel, the `url` parameter must be provided.\n\nAfter a successful update, the response provides the updated notification channel details.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    registration: Type.Optional(
                      Type.Union([
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('webhook'),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          url: Type.String({
                            description:
                              'A URL for webhook notifications capable of receiving POST requests.\n',
                          }),
                        }),
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('email'),
                          emailBounce: Type.Optional(
                            Type.Boolean({
                              description:
                                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                            }),
                          ),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          userId: Type.String({
                            pattern:
                              '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                            description: 'User Id.\n',
                          }),
                        }),
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('browserPull'),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          userId: Type.String({
                            pattern:
                              '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                            description: 'User Id.\n',
                          }),
                        }),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful\n\nThe notification channel registration was updated.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The channel ID was not found.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The channel ID not found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                code: 409,
                details: { hereErrorCode: 404306 },
                error: 'Conflict',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource already exists.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Conflict\n\nThe specified resource already exists\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a notification channel',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channelType: Type.Union(
            [Type.Literal('webhook'), Type.Literal('email'), Type.Literal('browserPull')],
            { description: 'The type of notification channel.' },
          ),
          eventSource: Type.Optional(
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
          eventType: Type.Optional(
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
          initialState: Type.Optional(
            Type.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'A webhook URL that will receive notifications POST requests.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/v3/registration/:channelId',
    describeRoute({
      description:
        'Unregisters from notifications and deletes the notification channel `channelId`.\n',
      responses: {
        '204': {
          description:
            'Successful\n\nThe notification channel registration was successfully deleted.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The channel ID was not found.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The channel ID not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Unregisters from notifications',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/v3/registrations',
    describeRoute({
      description: 'Gets a list of all registered notification channels.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object({
                        count: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 100,
                            description: 'The number of items in the response.',
                            default: 100,
                          }),
                        ),
                        pageToken: Type.Optional(
                          Type.String({
                            description:
                              'A token that can be used to retrieve the next page of the response.',
                          }),
                        ),
                      }),
                      Type.Object({
                        data: Type.Optional(
                          Type.Array(
                            Type.Union([
                              Type.Object({
                                channelId: Type.String({
                                  format: 'uuid',
                                  description: 'channel ID\n',
                                }),
                                channelType: Type.Literal('webhook'),
                                eventSource: Type.Optional(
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
                                eventType: Type.Optional(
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
                                initialState: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                                  }),
                                ),
                                ruleId: Type.Optional(
                                  Type.String({
                                    format: 'uuid',
                                    description: 'Must be a valid UUIDv4.\n',
                                  }),
                                ),
                                url: Type.String({
                                  description:
                                    'A URL for webhook notifications capable of receiving POST requests.\n',
                                }),
                              }),
                              Type.Object({
                                channelId: Type.String({
                                  format: 'uuid',
                                  description: 'channel ID\n',
                                }),
                                channelType: Type.Literal('email'),
                                emailBounce: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                                  }),
                                ),
                                eventSource: Type.Optional(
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
                                eventType: Type.Optional(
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
                                initialState: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                                  }),
                                ),
                                ruleId: Type.Optional(
                                  Type.String({
                                    format: 'uuid',
                                    description: 'Must be a valid UUIDv4.\n',
                                  }),
                                ),
                                userId: Type.String({
                                  pattern:
                                    '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                  description: 'User Id.\n',
                                }),
                              }),
                              Type.Object({
                                channelId: Type.String({
                                  format: 'uuid',
                                  description: 'channel ID\n',
                                }),
                                channelType: Type.Literal('browserPull'),
                                eventSource: Type.Optional(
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
                                eventType: Type.Optional(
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
                                initialState: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                                  }),
                                ),
                                ruleId: Type.Optional(
                                  Type.String({
                                    format: 'uuid',
                                    description: 'Must be a valid UUIDv4.\n',
                                  }),
                                ),
                                userId: Type.String({
                                  pattern:
                                    '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                  description: 'User Id.\n',
                                }),
                              }),
                            ]),
                          ),
                        ),
                      }),
                    ],
                    {
                      description:
                        'Response body contains an array of notification registration objects, count indicating the number of registrations,\nand pageToken if available. If no registrations are found, an object with empty data array is returned.\n',
                      examples: [
                        {
                          count: 3,
                          data: [
                            {
                              channelId: '11bf5b37-e0b8-42e0-8dcf-dc8c4aefc000',
                              channelType: 'webhook',
                              url: 'https://example.com/call/this/web/hook1',
                            },
                            {
                              channelId: '97870f23-36cb-440f-96ef-38992d0b4ctd',
                              channelType: 'webhook',
                              eventSource: 'battery',
                              eventType: 'BELOW_RANGE',
                              initialState: 'false',
                              ruleId: 'a3f652bc-a456-7f12-cd11-123ah761yt41',
                              url: 'https://example.com/call/this/web/hook2',
                            },
                            {
                              channelId: 'b6b07cae-db4c-49c1-b353-93c8dfc09453',
                              channelType: 'email',
                              emailBounce: 'false',
                              ruleId: 'e0abbb7c-3bd7-4428-a576-7a9f347a82f3',
                              userId: 'HERE-f51801ff-61c9-45b7-8f04-ecc68b6a7959',
                            },
                          ],
                          pageToken: '1490376144514',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Success\n\nThe list of registered notification channels was returned\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all registered notification channels',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageToken: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          projectId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          channelType: Type.Optional(
            Type.Array(
              Type.Union(
                [Type.Literal('webhook'), Type.Literal('email'), Type.Literal('browserPull')],
                { description: 'The type of notification channel.' },
              ),
            ),
          ),
          userId: Type.Optional(
            Type.String({
              pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'The HERE Account ID of a user.',
            }),
          ),
          emailBounce: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/v3/registrations',
    describeRoute({
      description:
        'User can subscribe to notifications of all events triggered by device telemetry and rules and geofences.\n\nTo get notified about some specific events only, one can set up `ruleId`, `eventSource`, `eventType` \nand `initialState` filters for a notification channel.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    registration: Type.Optional(
                      Type.Union([
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('webhook'),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          url: Type.String({
                            description:
                              'A URL for webhook notifications capable of receiving POST requests.\n',
                          }),
                        }),
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('email'),
                          emailBounce: Type.Optional(
                            Type.Boolean({
                              description:
                                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                            }),
                          ),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          userId: Type.String({
                            pattern:
                              '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                            description: 'User Id.\n',
                          }),
                        }),
                        Type.Object({
                          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
                          channelType: Type.Literal('browserPull'),
                          eventSource: Type.Optional(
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
                          eventType: Type.Optional(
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
                          initialState: Type.Optional(
                            Type.Boolean({
                              description:
                                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                            }),
                          ),
                          ruleId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Must be a valid UUIDv4.\n',
                            }),
                          ),
                          userId: Type.String({
                            pattern:
                              '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                            description: 'User Id.\n',
                          }),
                        }),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Created\n\nThe notification channel for the specified user or device was\nsuccessfully created\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Registers for notifications',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          userId: Type.Optional(
            Type.String({
              pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'The HERE Account ID of a user.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channelType: Type.Union(
            [Type.Literal('webhook'), Type.Literal('email'), Type.Literal('browserPull')],
            { description: 'The type of notification channel.' },
          ),
          eventSource: Type.Optional(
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
          eventType: Type.Optional(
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
          initialState: Type.Optional(
            Type.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'A webhook URL that will receive notifications POST requests.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/v3/registrations',
    describeRoute({
      description:
        'Deletes all the notification channels. \nThis would result in unregistering from all the notifications.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description:
            'Successful (no content)\n\nAll notification registrations were successfully deleted.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Unregisters from all notifications',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ format: 'uuid' })),
          'x-confirm': Type.Literal('true'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/v3/version',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
              },
            },
          },
          description: 'Success\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service version',
      tags: ['Notifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
