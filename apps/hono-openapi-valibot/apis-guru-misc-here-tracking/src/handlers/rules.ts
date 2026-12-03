import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const rulesHandler = new Hono()
  .get(
    '/rules/v4',
    describeRoute({
      description: 'Gets all rules definitions.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                items: [
                  {
                    rule: { threshold: { durationS: 3600 }, type: 'dwelling' },
                    ruleId: 'f4c26630-5d26-4cd1-a57e-g7834e72cb99',
                  },
                ],
                limit: 100,
                nextPageToken: '024ggjjea253d79fc',
              },
              schema: resolver(
                v.strictObject({
                  count: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                    v.description('Number of items returned in the response'),
                  ),
                  items: v.array(
                    v.object({
                      rule: v.union([
                        v.strictObject({
                          description: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(1000)),
                              v.description('Rule description'),
                            ),
                          ),
                          name: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('Rule name'),
                            ),
                          ),
                          threshold: v.pipe(
                            v.strictObject({
                              durationS: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Duration in seconds'),
                              ),
                            }),
                            v.description(
                              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                            ),
                          ),
                          type: v.pipe(v.literal('utilization'), v.description('The rule type')),
                        }),
                        v.strictObject({
                          description: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(1000)),
                              v.description('Rule description'),
                            ),
                          ),
                          name: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('Rule name'),
                            ),
                          ),
                          threshold: v.pipe(
                            v.strictObject({
                              durationS: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Duration in seconds'),
                              ),
                            }),
                            v.description(
                              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                            ),
                          ),
                          type: v.pipe(v.literal('detention'), v.description('The rule type')),
                        }),
                        v.strictObject({
                          description: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(1000)),
                              v.description('Rule description'),
                            ),
                          ),
                          name: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('Rule name'),
                            ),
                          ),
                          threshold: v.pipe(
                            v.strictObject({
                              durationS: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Duration in seconds'),
                              ),
                            }),
                            v.description(
                              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                            ),
                          ),
                          type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
                        }),
                        v.strictObject({
                          description: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(1000)),
                              v.description('Rule description'),
                            ),
                          ),
                          geofenceId: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('Geofence ID'),
                          ),
                          name: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('Rule name'),
                            ),
                          ),
                          threshold: v.partial(
                            v.strictObject({
                              maxVolume: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0)),
                                v.description('A maximum volume of stock'),
                              ),
                              minVolume: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0)),
                                v.description('A minimum volume of stock'),
                              ),
                            }),
                          ),
                          type: v.pipe(v.literal('stock'), v.description('The rule type')),
                        }),
                        v.strictObject({
                          description: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(1000)),
                              v.description('Rule description'),
                            ),
                          ),
                          name: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('Rule name'),
                            ),
                          ),
                          type: v.pipe(v.literal('online'), v.description('The rule type')),
                        }),
                        v.strictObject({
                          description: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(1000)),
                              v.description('Rule description'),
                            ),
                          ),
                          name: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('Rule name'),
                            ),
                          ),
                          threshold: v.partial(
                            v.strictObject({
                              after: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                                ),
                              ),
                              before: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                                ),
                              ),
                            }),
                          ),
                          type: v.pipe(
                            v.literal('shipmentSchedule'),
                            v.description('The rule type'),
                          ),
                        }),
                      ]),
                      ruleId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Must be a valid UUIDv4.\n'),
                      ),
                    }),
                  ),
                  limit: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
                    v.description('Maximum number of items as specified in request'),
                  ),
                  nextPageToken: v.optional(
                    v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
                  ),
                }),
              ),
            },
          },
          description:
            'Response body contains an array of rule objects, `count` indicates the number of returned rules,\nand `pageToken` is the next page token if available.\n\nIf no rules are found, an object with an empty data array is returned.\n',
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all rules',
      tags: ['Rules'],
    }),
    validator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/v4',
    describeRoute({
      description:
        'Creates a rule of the specified rule `type` and with the defined `threshold`.\nAfter the rule has been created, it needs to be associated to a device to get activated.\n\nDetention rule\n---\nFor a rule of the `detention` type the threshold is defined as a duration in seconds.\nA `DETENTION_STARTED` event gets triggered when the device has remained\nstationary for longer than the threshold duration.\nA `DETENTION_ENDED` event will be generated when the device starts moving again.\n\nUtilization rule\n---\nFor a rule of the `utilization` type the threshold is defined as a duration in seconds.\nAn `UNUTILIZED` event will\nbe generated when the device has been stationary for longer than the threshold duration, \nand `UTILIZED` event gets triggered when the device starts moving again after having been stationary.\n\nDwelling rule\n---\nFor a rule of the `dwelling` type the threshold is defined as a duration in seconds.\nA `DWELLING_STARTED` event gets triggered when a dwelling time of the device\ninside any device-associated geofence exceeds the threshold duration.\nWhen the device exits the geofence, a `DWELLING_ENDED` event will be generated.\n\nOnline rule\n---\nFor a rule of the `online` type there is no threshold defined.\nA `TRUE_TO_FALSE` event gets triggered when the\ndevice is late for the planned ingestion schedule by more than 5 minutes.\nA `FALSE_TO_TRUE` event is generated when the device starts ingesting again after having been offline.\nThe planned ingestion schedule needs to be configured in the device `desired shadow`\n(the `desired.system.rate.sendMs` property).\n\nStock rule\n---\nFor a rule of the `stock` type the threshold is defined as `minVolume` and/or `maxVolume` values.\nWhen creating a stock rule, also a geofence ID needs to be specified.\nWhen the number of devices inside the specified geofence exceeds `maxVolume`, an `OVERSTOCK`\nevent will be generated. Similarly, when the number of devices inside the specified geofence\ngets below `minVolume`, an `UNDERSTOCK` event will be generated. When the number of\ndevices inside the specified geofence is between `minVolume` and `maxVolume`, a `NORMAL_VOLUME`\nevent will be generated. Note that the stock rule only gets triggered for devices that are associated\nto the specified geofence.\n\nShipment schedule rule\n---\nFor a rule of the `shipmentSchedule` type there are `before` and `after` deviation time thresholds \nfrom the planned shipment ETD/ETA.\nA `SHIPMENT_EARLY` event gets triggered when the shipment is ahead\nof schedule by the number of `before` seconds.\nA `SHIPMENT_DELAYED` event gets triggered when the shipment is behind\nschedule by the number of `after` seconds.\nA `SHIPMENT_ON_TIME` event gets triggered when the shipment is on time.\n\nWhen a rule has been successfully created, the response body will contain the created rule ID.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ruleId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                }),
              ),
            },
          },
          description: 'Created\n\nThe rule was successfully created.\n',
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Creates a rule',
      tags: ['Rules'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            ),
          ),
          type: v.pipe(v.literal('utilization'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('detention'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              maxVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A maximum volume of stock'),
              ),
              minVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A minimum volume of stock'),
              ),
            }),
          ),
          type: v.pipe(v.literal('stock'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          type: v.pipe(v.literal('online'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              after: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                ),
              ),
              before: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                ),
              ),
            }),
          ),
          type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4',
    describeRoute({
      description:
        'Deletes all rules of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description:
            'Successful (no content)\n\nAll rule definitions were successfully deleted.\n',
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes all rules',
      tags: ['Rules'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-request-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'x-confirm': v.literal('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/v4/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({ message: v.pipe(v.string(), v.description('Health status')) }),
                  ),
                  v.metadata({ examples: [{ message: 'healthy' }] }),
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
      tags: ['Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/v4/version',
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
      tags: ['Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/v4/:ruleId',
    describeRoute({
      description: 'Gets details of a single rule identified by the `ruleId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                rule: { threshold: { durationS: 3600 }, type: 'dwelling' },
                ruleId: 'f4c26630-5d26-4cd1-a57e-g7834e72cb99',
              },
              schema: resolver(
                v.object({
                  rule: v.union([
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.pipe(
                        v.strictObject({
                          durationS: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description('Duration in seconds'),
                          ),
                        }),
                        v.description(
                          'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                        ),
                      ),
                      type: v.pipe(v.literal('utilization'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.pipe(
                        v.strictObject({
                          durationS: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description('Duration in seconds'),
                          ),
                        }),
                        v.description(
                          'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                        ),
                      ),
                      type: v.pipe(v.literal('detention'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.pipe(
                        v.strictObject({
                          durationS: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description('Duration in seconds'),
                          ),
                        }),
                        v.description(
                          'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                        ),
                      ),
                      type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      geofenceId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Geofence ID'),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.partial(
                        v.strictObject({
                          maxVolume: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description('A maximum volume of stock'),
                          ),
                          minVolume: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description('A minimum volume of stock'),
                          ),
                        }),
                      ),
                      type: v.pipe(v.literal('stock'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      type: v.pipe(v.literal('online'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.partial(
                        v.strictObject({
                          after: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description(
                              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                            ),
                          ),
                          before: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description(
                              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                            ),
                          ),
                        }),
                      ),
                      type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
                    }),
                  ]),
                  ruleId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                }),
              ),
            },
          },
          description: 'Response body contains a single rule object.\n',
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                message: 'No rules with the provided ruleId were found',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'No rules with the provided ruleId were found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a single rule',
      tags: ['Rules'],
    }),
    validator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/v4/:ruleId',
    describeRoute({
      description:
        'Updates the name, description and threshold of the rule `ruleId`. \nThe rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\n\nIf the rule has been updated successfully, the response will contain the updated rule details.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  rule: v.union([
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.pipe(
                        v.strictObject({
                          durationS: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description('Duration in seconds'),
                          ),
                        }),
                        v.description(
                          'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                        ),
                      ),
                      type: v.pipe(v.literal('utilization'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.pipe(
                        v.strictObject({
                          durationS: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description('Duration in seconds'),
                          ),
                        }),
                        v.description(
                          'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                        ),
                      ),
                      type: v.pipe(v.literal('detention'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.pipe(
                        v.strictObject({
                          durationS: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description('Duration in seconds'),
                          ),
                        }),
                        v.description(
                          'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                        ),
                      ),
                      type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      geofenceId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Geofence ID'),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.partial(
                        v.strictObject({
                          maxVolume: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description('A maximum volume of stock'),
                          ),
                          minVolume: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description('A minimum volume of stock'),
                          ),
                        }),
                      ),
                      type: v.pipe(v.literal('stock'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      type: v.pipe(v.literal('online'), v.description('The rule type')),
                    }),
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Rule description'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                      ),
                      threshold: v.partial(
                        v.strictObject({
                          after: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description(
                              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                            ),
                          ),
                          before: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                            v.description(
                              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                            ),
                          ),
                        }),
                      ),
                      type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
                    }),
                  ]),
                  ruleId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                }),
              ),
            },
          },
          description: 'Successful\n\nThe rule was updated.\n',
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                message: 'No rules with the provided ruleId were found',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'No rules with the provided ruleId were found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a single rule',
      tags: ['Rules'],
    }),
    validator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            ),
          ),
          type: v.pipe(v.literal('utilization'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('detention'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              maxVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A maximum volume of stock'),
              ),
              minVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A minimum volume of stock'),
              ),
            }),
          ),
          type: v.pipe(v.literal('stock'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          type: v.pipe(v.literal('online'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              after: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                ),
              ),
              before: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                ),
              ),
            }),
          ),
          type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4/:ruleId',
    describeRoute({
      description: 'Deletes a rule identified by the `ruleId`.\n',
      responses: {
        '204': { description: 'Successful (no content)' },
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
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
                message: 'No rules with the provided ruleId were found',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'No rules with the provided ruleId were found',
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Conflict\n\nThe specified resource already exists\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes a rule',
      tags: ['Rules'],
    }),
    validator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
