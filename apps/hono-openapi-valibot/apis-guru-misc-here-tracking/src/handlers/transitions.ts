import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.intersect([
                    v.object({
                      count: v.pipe(
                        v.optional(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                          100,
                        ),
                        v.description('The number of items in the response.'),
                      ),
                      pageToken: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'A token that can be used to retrieve the next page of the response.',
                          ),
                        ),
                      ),
                    }),
                    v.partial(
                      v.object({
                        data: v.array(
                          v.pipe(
                            v.strictObject({
                              geofence: v.optional(
                                v.union([
                                  v.object({
                                    definition: v.pipe(
                                      v.object({
                                        center: v.pipe(
                                          v.object({
                                            lat: v.pipe(
                                              v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                              v.description(
                                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                              ),
                                            ),
                                            lng: v.pipe(
                                              v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                              v.description(
                                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'The coordinates of the center point of the circle.',
                                          ),
                                        ),
                                        floor: v.optional(
                                          v.pipe(
                                            v.object({
                                              id: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(100),
                                                ),
                                                v.description('The building ID'),
                                              ),
                                              level: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-999),
                                                    v.maxValue(999),
                                                  ),
                                                  v.description(
                                                    'The floor of the geofence in integer format',
                                                  ),
                                                ),
                                              ),
                                              name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(255),
                                                ),
                                                v.description('The building name'),
                                              ),
                                            }),
                                            v.description(
                                              'The building associated with the geofence',
                                            ),
                                          ),
                                        ),
                                        radius: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description('The radius of the circle in meters.'),
                                        ),
                                      }),
                                      v.description(
                                        'An object that defines the area of a circular geofence',
                                      ),
                                    ),
                                    description: v.optional(
                                      v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(1000)),
                                        v.description(
                                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                                        ),
                                      ),
                                    ),
                                    name: v.optional(
                                      v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(50)),
                                        v.description('A human-readable name of the geofence.'),
                                      ),
                                    ),
                                    type: v.pipe(
                                      v.literal('circle'),
                                      v.description('The geofence type.'),
                                    ),
                                  }),
                                  v.object({
                                    definition: v.pipe(
                                      v.object({
                                        floor: v.optional(
                                          v.pipe(
                                            v.object({
                                              id: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(100),
                                                ),
                                                v.description('The building ID'),
                                              ),
                                              level: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-999),
                                                    v.maxValue(999),
                                                  ),
                                                  v.description(
                                                    'The floor of the geofence in integer format',
                                                  ),
                                                ),
                                              ),
                                              name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(255),
                                                ),
                                                v.description('The building name'),
                                              ),
                                            }),
                                            v.description(
                                              'The building associated with the geofence',
                                            ),
                                          ),
                                        ),
                                        points: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.object({
                                                lat: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-90),
                                                    v.maxValue(90),
                                                  ),
                                                  v.description(
                                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                  ),
                                                ),
                                                lng: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-180),
                                                    v.maxValue(180),
                                                  ),
                                                  v.description(
                                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.minLength(3),
                                            v.maxLength(10),
                                          ),
                                          v.description(
                                            'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'An object that defines the area of a polygonal geofence.',
                                      ),
                                    ),
                                    description: v.optional(
                                      v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(1000)),
                                        v.description(
                                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                                        ),
                                      ),
                                    ),
                                    name: v.optional(
                                      v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(50)),
                                        v.description('A human-readable name of the geofence.'),
                                      ),
                                    ),
                                    type: v.pipe(
                                      v.literal('polygon'),
                                      v.description('The geofence type.'),
                                    ),
                                  }),
                                  v.object({
                                    definition: v.optional(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            floor: v.pipe(
                                              v.object({
                                                id: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(100),
                                                  ),
                                                  v.description('The building ID'),
                                                ),
                                                level: v.optional(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.minValue(-999),
                                                      v.maxValue(999),
                                                    ),
                                                    v.description(
                                                      'The floor of the geofence in integer format',
                                                    ),
                                                  ),
                                                ),
                                                name: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(255),
                                                  ),
                                                  v.description('The building name'),
                                                ),
                                              }),
                                              v.description(
                                                'The building associated with the geofence',
                                              ),
                                            ),
                                            location: v.pipe(
                                              v.partial(
                                                v.object({
                                                  address: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(255),
                                                    ),
                                                    v.description('Address'),
                                                  ),
                                                  country: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(255),
                                                    ),
                                                    v.description('Country'),
                                                  ),
                                                  position: v.pipe(
                                                    v.object({
                                                      lat: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.minValue(-90),
                                                          v.maxValue(90),
                                                        ),
                                                        v.description(
                                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                        ),
                                                      ),
                                                      lng: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.minValue(-180),
                                                          v.maxValue(180),
                                                        ),
                                                        v.description(
                                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'Coordinates for visualization purposes',
                                                    ),
                                                  ),
                                                  room: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(100),
                                                    ),
                                                    v.description('The room ID'),
                                                  ),
                                                }),
                                              ),
                                              v.description('Details of the geofence location'),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'An object that defines the area of a POI geofence.',
                                        ),
                                      ),
                                    ),
                                    description: v.optional(
                                      v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(1000)),
                                        v.description(
                                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                                        ),
                                      ),
                                    ),
                                    name: v.optional(
                                      v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(50)),
                                        v.description('A human-readable name of the geofence.'),
                                      ),
                                    ),
                                    type: v.pipe(
                                      v.literal('poi'),
                                      v.description('The geofence type.'),
                                    ),
                                  }),
                                ]),
                              ),
                              geofenceId: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                  ),
                                ),
                                v.description('Must be a valid UUIDv4.\n'),
                              ),
                              inOut: v.picklist(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
                              notificationStatus: v.picklist(['SENT', 'NOT_SENT']),
                              timestamp: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(2),
                                  v.maxValue(4102448400000),
                                ),
                                v.description(
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                ),
                              ),
                              trackingId: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                v.description(
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                ),
                              ),
                            }),
                            v.description(
                              '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
                            ),
                            v.metadata({
                              examples: [
                                {
                                  geofence:
                                    '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
                                  geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                                  inOut: 'PING_IN_FENCE',
                                  notificationStatus: 'NOT_SENT',
                                  timestamp: 1499258057036,
                                  trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                                },
                              ],
                            }),
                          ),
                        ),
                      }),
                    ),
                  ]),
                  v.description(
                    'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
                  ),
                  v.metadata({
                    examples: [
                      {
                        count: 2,
                        data: [
                          {
                            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                            inOut: 'PING_OUTSIDE_FENCE',
                            notificationStatus: 'SENT',
                            timestamp: 1499258184142,
                            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                          },
                          {
                            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                            inOut: 'PING_IN_FENCE',
                            notificationStatus: 'NOT_SENT',
                            timestamp: 1499258057035,
                            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                          },
                        ],
                        pageToken: '1234abcd',
                      },
                    ],
                  }),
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
                message: 'The trackingId was not found.',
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
          description: 'TrackingId not found.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets transitions for a device',
      tags: ['Transitions'],
    }),
    validator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        count: v.pipe(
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
  .get(
    '/transitions/v2/health',
    describeRoute({
      deprecated: true,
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
