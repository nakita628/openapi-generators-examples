import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const transitionsHandler = new Hono()
  .get(
    '/transitions/v2/devices/:trackingId',
    describeRoute({
      deprecated: true,
      description:
        'Gets all transitions that were recorded within a specific time range.\nDefine the range with `before` and `after` parameters.\nThe returned transitions are listed in descending order based on their timestamps.\n\nNote:\n---\nBy default, the `after` parameter value is 0, and the `before` parameter is set to the current\nsystem time. \nAlways make sure to specify `before` and `after` parameters explicitly, as otherwise it may \ntake a very long time for an API call to complete.\n\nThe `count` and `pageToken` parameters are used for pagination.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'count?': type('number.integer >= 0 & number.integer <= 100').describe(
                      'The number of items in the response.',
                    ),
                    'pageToken?': type('string').describe(
                      'A token that can be used to retrieve the next page of the response.',
                    ),
                  }),
                )
                  .and(
                    type({
                      'data?': type(
                        type({
                          'geofence?': type(
                            type(
                              type({
                                definition: type({
                                  center: type({
                                    lat: type('number >= -90 & number <= 90').describe(
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    ),
                                    lng: type('number >= -180 & number <= 180').describe(
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    ),
                                  }).describe('The coordinates of the center point of the circle.'),
                                  'floor?': type({
                                    id: type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 100 ||
                                          ctx.mustBe('at most 100 characters'),
                                      )
                                      .describe('The building ID'),
                                    'level?': type('number >= -999 & number <= 999').describe(
                                      'The floor of the geofence in integer format',
                                    ),
                                    name: type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 255 ||
                                          ctx.mustBe('at most 255 characters'),
                                      )
                                      .describe('The building name'),
                                  }).describe('The building associated with the geofence'),
                                  radius: type('number >= 0').describe(
                                    'The radius of the circle in meters.',
                                  ),
                                }).describe(
                                  'An object that defines the area of a circular geofence',
                                ),
                                'description?': type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 1000 ||
                                      ctx.mustBe('at most 1000 characters'),
                                  )
                                  .describe(
                                    'A description of the area that the geofence encloses and the purpose of the geofence.',
                                  ),
                                'name?': type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                  )
                                  .describe('A human-readable name of the geofence.'),
                                type: type("'circle'").describe('The geofence type.'),
                              }),
                            ).or(
                              type({
                                definition: type({
                                  'floor?': type({
                                    id: type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 100 ||
                                          ctx.mustBe('at most 100 characters'),
                                      )
                                      .describe('The building ID'),
                                    'level?': type('number >= -999 & number <= 999').describe(
                                      'The floor of the geofence in integer format',
                                    ),
                                    name: type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 255 ||
                                          ctx.mustBe('at most 255 characters'),
                                      )
                                      .describe('The building name'),
                                  }).describe('The building associated with the geofence'),
                                  points: type(
                                    type(
                                      type({
                                        lat: type('number >= -90 & number <= 90').describe(
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                        ),
                                        lng: type('number >= -180 & number <= 180').describe(
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                        ),
                                      }),
                                    ).array(),
                                  )
                                    .and(type('3 <= unknown[] <= 10'))
                                    .describe(
                                      'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                                    ),
                                }).describe(
                                  'An object that defines the area of a polygonal geofence.',
                                ),
                                'description?': type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 1000 ||
                                      ctx.mustBe('at most 1000 characters'),
                                  )
                                  .describe(
                                    'A description of the area that the geofence encloses and the purpose of the geofence.',
                                  ),
                                'name?': type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                  )
                                  .describe('A human-readable name of the geofence.'),
                                type: type("'polygon'").describe('The geofence type.'),
                              }),
                            ),
                          ).or(
                            type({
                              'definition?': type({
                                'floor?': type({
                                  id: type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 100 ||
                                        ctx.mustBe('at most 100 characters'),
                                    )
                                    .describe('The building ID'),
                                  'level?': type('number >= -999 & number <= 999').describe(
                                    'The floor of the geofence in integer format',
                                  ),
                                  name: type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 255 ||
                                        ctx.mustBe('at most 255 characters'),
                                    )
                                    .describe('The building name'),
                                }).describe('The building associated with the geofence'),
                                'location?': type({
                                  'address?': type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 255 ||
                                        ctx.mustBe('at most 255 characters'),
                                    )
                                    .describe('Address'),
                                  'country?': type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 255 ||
                                        ctx.mustBe('at most 255 characters'),
                                    )
                                    .describe('Country'),
                                  'position?': type({
                                    lat: type('number >= -90 & number <= 90').describe(
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    ),
                                    lng: type('number >= -180 & number <= 180').describe(
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    ),
                                  }).describe('Coordinates for visualization purposes'),
                                  'room?': type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 100 ||
                                        ctx.mustBe('at most 100 characters'),
                                    )
                                    .describe('The room ID'),
                                }).describe('Details of the geofence location'),
                              }).describe('An object that defines the area of a POI geofence.'),
                              'description?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 1000 ||
                                    ctx.mustBe('at most 1000 characters'),
                                )
                                .describe(
                                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                                ),
                              'name?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe('A human-readable name of the geofence.'),
                              type: type("'poi'").describe('The geofence type.'),
                            }),
                          ),
                          geofenceId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                          inOut: "'PING_OUTSIDE_FENCE' | 'PING_IN_FENCE'",
                          notificationStatus: "'SENT' | 'NOT_SENT'",
                          timestamp: type(
                            'number.integer >= 2 & number.integer <= 4102448400000',
                          ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                          trackingId: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                            )
                            .describe(
                              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                            ),
                          '+': 'reject',
                        }).describe(
                          '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
                        ),
                      ).array(),
                    }),
                  )
                  .describe(
                    'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
                  ),
              ),
            },
          },
          description:
            'Successful\n\nThe response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                message: 'The trackingId was not found.',
              },
              schema: resolver(
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'TrackingId not found.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets transitions for a device',
      tags: ['Transitions'],
    }),
    validator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/v2/health',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'message?': type('string').describe('Health status') })),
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
      tags: ['Transitions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/v2/version',
    describeRoute({
      deprecated: true,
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
      tags: ['Transitions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
