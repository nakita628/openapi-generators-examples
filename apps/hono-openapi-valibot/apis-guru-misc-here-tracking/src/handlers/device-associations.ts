import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const deviceAssociationsHandler = new Hono()
  .get(
    '/device-associations/v2/health',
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
      tags: ['Device Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-associations/v2/version',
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
      tags: ['Device Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-associations/v2/:trackingId/geofences',
    describeRoute({
      deprecated: true,
      description: 'Gets all geofences associated with the device with `trackingId`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                data: [
                  {
                    geofence: {
                      definition: {
                        points: [
                          { lat: 52.5308398, lng: 13.38490035 },
                          { lat: 52.5408398, lng: 14.38490035 },
                          { lat: 53.5308398, lng: 13.39490035 },
                        ],
                      },
                      type: 'polygon',
                    },
                    id: 'd0c29690-5d26-4cf1-a37e-b7816e72cb99',
                  },
                  {
                    geofence: {
                      definition: {
                        center: { lat: 52.5308398, lng: 13.38490035 },
                        floor: { id: 'DM_82228', name: 'House 3' },
                        radius: 100,
                      },
                      description: 'This is a circular geofence',
                      name: '16fbc82c-88d1-4219-bfad-6e5de52688a2',
                      type: 'circle',
                    },
                    id: 'ff92eda0-3114-4640-b7e6-4ba641ae1124',
                  },
                ],
                pageToken: '027ffffea253d79fc',
              },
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
                          v.object({
                            geofence: v.union([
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
                                              v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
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
                                        v.description('The building associated with the geofence'),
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
                                              v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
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
                                        v.description('The building associated with the geofence'),
                                      ),
                                    ),
                                    points: v.pipe(
                                      v.pipe(
                                        v.array(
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
                                trainingStatus: v.object({
                                  metadata: v.optional(
                                    v.object({
                                      coordinate: v.optional(
                                        v.pipe(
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
                                          v.description('Training data position'),
                                        ),
                                      ),
                                      timestamp: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(2),
                                            v.maxValue(4102448400000),
                                          ),
                                          v.description('Training data timestamp'),
                                        ),
                                      ),
                                      trackingId: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description(
                                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                          ),
                                        ),
                                      ),
                                      usedWlanApCount: v.pipe(
                                        v.number(),
                                        v.description(
                                          'The number of WLAN access point used in training',
                                        ),
                                      ),
                                    }),
                                  ),
                                  trained: v.pipe(
                                    v.boolean(),
                                    v.description('True if the POI geofence is trained'),
                                  ),
                                }),
                                type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
                              }),
                            ]),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('Geofence ID'),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ]),
                  v.description(
                    'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
                  ),
                ),
              ),
            },
            'application/octet-stream': {
              example: '34 56 18 93 45 29 54 62 77 28 23 79 22',
              schema: resolver(
                v.pipe(
                  v.array(v.any()),
                  v.description(
                    'Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\n',
                  ),
                  v.metadata({
                    examples: [
                      {
                        'response data as Protobuf binary, format as follows':
                          'message GeofenceMsg {\n  message GeofenceCircular {\n    //Latitude value\n    float lat = 1;\n    //Longitude value\n    float lng = 2;\n    //Center radius value\n    uint32 radius = 3;\n    //Geofence ID\n    string id = 4;\n  }\n  message GeofencePolygonal {\n    //Latitude value array\n    repeated float lat = 1;\n    //Longitude value array\n    repeated float lng = 2;\n    //Geofence ID\n    string id = 3;\n  }\n  //Circular geofence array\n  repeated GeofenceCircular circulars = 1;\n  //Polygonal geofence array\n  repeated GeofencePolygonal polygonals = 2;\n  //Page token\n  string pageToken = 3;\n}\n',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description:
            "Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\nResponse content type can be either JSON or protobuf depending on the 'Content-Type' request header.\n",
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
      summary: 'Gets geofences associated with a device',
      tags: ['Device Associations'],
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
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
