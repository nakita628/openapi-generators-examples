import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    describeRoute({
      description:
        'Gets all geofences of a project. \nResults can be filtered by using the query parameters.\nIndoor geofences with the `floor` properties\nmay be filtered by `floor[id]`, which specifies the ID of the venue associated with the geofence.\n',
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
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all geofences',
      tags: ['Geofences'],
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
        floor: v.optional(
          v.union([
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                  v.description('ID of the venue, which is associated with the geofence'),
                ),
              }),
            ),
            v.pipe(
              v.literal('null'),
              v.description(
                'Null option can be used to query for geofences without a floor property',
              ),
            ),
          ]),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['circle', 'polygon', 'poi'])),
          ),
        ),
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: -180, maximum: 180 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-180),
                  v.maxValue(180),
                ),
                v.description('Latitude and longitude of Northwest and Southeast corners.'),
              ),
            ),
            v.length(4),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
    '/geofences/v2',
    describeRoute({
      description:
        'One can specify a geofence as a circle, as a polygon or as POI (Point of Interest). One can also\nassign a name and a description to each geofence to help identify them.\n\nCircle\n---\n\nSpecify coordinates of the center point of the circle and a radius in\nmeters.\n\n```json\n    {\n      "name": "Home",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 100\n      },\n      "description": "Small area around my house."\n    }\n```\n\nPolygon\n---\n\nSpecify an array of points. A minimum of three points is required.\n\n*NOTE: If the array of points does not describe a closed polygon, the polygon is\nautomatically closed between the last and first points.*\n\n```json\n    {\n      "name": "Work",\n      "type": "polygon",\n      "definition": {\n        "points": [{\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        }, {\n          "lat": 52.530443,\n          "lng": 13.38482003\n        }, {\n          "lat": 52.5308298,\n          "lng": 13.38492235\n        }]\n      },\n      "description": "The area around work."\n    }\n```\n\nIndoor geofence\n---\n\nCircular and polygonal geofences can be both outdoors and indoors.\nTo create a `circular` `indoor` geofence, add the `floor` property to the request body.\n\n```json\n    {\n      "name": "Office indoor",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 20,\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "Floor 2 of the office."\n    }\n\n```\n\nPOI geofence\n---\n\nSpecify location details of a POI geofence for its initial creation.\n\nAfter the POI geofence has been created, it will need to be trained.\nThe POI geofence boundary is defined using radio measurements.\nThe POI geofence is trained using a telemetry \nthat a device has ingested while being at this desired point of interest.\n\nFor a trained POI geofence, an associated device is considered to be inside the \ngeofence when the radio measurements of the device-ingested telemetry and \nthe training data match.\n\n```json\n    {\n      "name": "POI room in the office",\n      "type": "poi",\n      "definition": {\n        "location": {\n          "room": ROOM_201,\n          "address": Invalidenstrasse 116,\n          "country": Germany,\n          "position": {\n            "lat": 52.5308398,\n            "lng": 13.38490035\n          }\n        },\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "A room where goods should be delivered."\n    }\n```\n\nSuccessful requests have the HTTP status 201 and the response body provides\nthe ID of the created geofence.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: { id: '0d994f31-ceea-42e4-96a5-4484585c3802' },
              schema: resolver(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Geofence ID'),
                  ),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Created\n\nThe geofence was successfully created.\n',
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
      summary: 'Creates a geofence',
      tags: ['Geofences'],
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
                v.description('The coordinates of the center point of the circle.'),
              ),
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
            v.description('An object that defines the area of a circular geofence'),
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
          type: v.pipe(v.literal('circle'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.pipe(
            v.object({
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
            v.description('An object that defines the area of a polygonal geofence.'),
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
          type: v.pipe(v.literal('polygon'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  floor: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                        v.description('The building ID'),
                      ),
                      level: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                          v.description('The floor of the geofence in integer format'),
                        ),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                        v.description('The building name'),
                      ),
                    }),
                    v.description('The building associated with the geofence'),
                  ),
                  location: v.pipe(
                    v.partial(
                      v.object({
                        address: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Address'),
                        ),
                        country: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Country'),
                        ),
                        position: v.pipe(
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
                          v.description('Coordinates for visualization purposes'),
                        ),
                        room: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                          v.description('The room ID'),
                        ),
                      }),
                    ),
                    v.description('Details of the geofence location'),
                  ),
                }),
              ),
              v.description('An object that defines the area of a POI geofence.'),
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
          type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2',
    describeRoute({
      description:
        'Deletes all geofences of a project.\n\nIf a geofence is associated with a stock rule, the rule will also be deleted.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description:
            'Successful (no content)\n\nAll geofence definitions were successfully deleted.\n',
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
      summary: 'Deletes all geofences',
      tags: ['Geofences'],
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
    '/geofences/v2/health',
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
      tags: ['Geofences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/trainingTest',
    describeRoute({
      description:
        'Checks if a POI geofence training is possible with the given request parameters.\n\nThe request body contains a training data sample in form of either a device tracking ID \nalong with a specific time range for the ingested device telemetry or a WLAN scan.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                          v.description('Training data timestamp'),
                        ),
                      ),
                      trackingId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                          ),
                        ),
                      ),
                      usedWlanApCount: v.pipe(
                        v.number(),
                        v.description('The number of WLAN access point used in training'),
                      ),
                    }),
                  ),
                  reason: v.optional(v.string()),
                  success: v.boolean(),
                }),
              ),
            },
          },
          description:
            'Returns an object indicating if the training is possible with the given parameters\n',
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
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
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
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                code: 422,
                details: { hereErrorCode: 422306 },
                error: 'Unprocessable Entity',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request was well-formed but was unable to be followed due to semantic errors.',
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
            'Unprocessable Entity\n\nThe request was well-formed but was unable to be followed due to semantic errors.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Checks if a POI geofence training is possible with the given parameters',
      tags: ['Geofences'],
    }),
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
          after: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            ),
          ),
          before: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
        v.strictObject({
          wlan: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    band: v.optional(
                      v.pipe(
                        v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                        v.description(
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                        ),
                      ),
                    ),
                    mac: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        ),
                      ),
                      v.description(
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                      ),
                    ),
                    powrx: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                      v.description('Received signal level (dBm) at the terminal (Optional)'),
                    ),
                    timestamp: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Time of the wlan measurement (UTC) (Optional)'),
                      ),
                    ),
                  }),
                  v.description('WLAN measurement'),
                ),
              ),
              v.minLength(2),
              v.maxLength(128),
            ),
            v.description('WLAN access points'),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofences/v2/version',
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
      tags: ['Geofences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofences/v2/:geofenceId',
    describeRoute({
      description: 'Gets details of a single geofence identified by the `geofenceId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                geofence: {
                  definition: {
                    floor: { id: 'DM_82228', level: 2, name: 'House 3' },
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
              schema: resolver(
                v.pipe(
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
                              v.description('The coordinates of the center point of the circle.'),
                            ),
                            floor: v.optional(
                              v.pipe(
                                v.object({
                                  id: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                    v.description('The building ID'),
                                  ),
                                  level: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                      v.description('The floor of the geofence in integer format'),
                                    ),
                                  ),
                                  name: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
                          v.description('An object that defines the area of a circular geofence'),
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
                        type: v.pipe(v.literal('circle'), v.description('The geofence type.')),
                      }),
                      v.object({
                        definition: v.pipe(
                          v.object({
                            floor: v.optional(
                              v.pipe(
                                v.object({
                                  id: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                    v.description('The building ID'),
                                  ),
                                  level: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                      v.description('The floor of the geofence in integer format'),
                                    ),
                                  ),
                                  name: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
                          v.description('An object that defines the area of a polygonal geofence.'),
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
                        type: v.pipe(v.literal('polygon'), v.description('The geofence type.')),
                      }),
                      v.object({
                        definition: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                floor: v.pipe(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                                      v.description('The building name'),
                                    ),
                                  }),
                                  v.description('The building associated with the geofence'),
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
                                        v.description('Coordinates for visualization purposes'),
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
                            v.description('An object that defines the area of a POI geofence.'),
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
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                  v.description(
                                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                  ),
                                ),
                              ),
                              usedWlanApCount: v.pipe(
                                v.number(),
                                v.description('The number of WLAN access point used in training'),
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
                  v.description('Response body contains a single geofence object'),
                ),
              ),
            },
            'application/octet-stream': {
              example: '34 56 18 93 45 29 54 62 77 28 23 79 22',
              schema: resolver(
                v.pipe(
                  v.array(v.any()),
                  v.description('Response body contains a single geofence object.\n'),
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
            "Response body contains a single geofence object.\nResponse content type can be either JSON or protobuf depending on the 'Content-Type' request header.\n",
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
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The Geofence ID was not found.',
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
          description: 'Geofence ID not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a single geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/v2/:geofenceId',
    describeRoute({
      description:
        'Updates the geofence `type`, `name`, `description` or `definition` property. \nThe old geofence will be replaced by the new one, and hence the full set of the \ngeofence properties must be provided in the request body. \n`POI` geofence type cannot be changed to `circle` or `polygon` and vice versa.\n\nIf the update was successful, the response will contain the updated geofence details.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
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
                              v.description('The coordinates of the center point of the circle.'),
                            ),
                            floor: v.optional(
                              v.pipe(
                                v.object({
                                  id: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                    v.description('The building ID'),
                                  ),
                                  level: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                      v.description('The floor of the geofence in integer format'),
                                    ),
                                  ),
                                  name: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
                          v.description('An object that defines the area of a circular geofence'),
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
                        type: v.pipe(v.literal('circle'), v.description('The geofence type.')),
                      }),
                      v.object({
                        definition: v.pipe(
                          v.object({
                            floor: v.optional(
                              v.pipe(
                                v.object({
                                  id: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                    v.description('The building ID'),
                                  ),
                                  level: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                      v.description('The floor of the geofence in integer format'),
                                    ),
                                  ),
                                  name: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
                          v.description('An object that defines the area of a polygonal geofence.'),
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
                        type: v.pipe(v.literal('polygon'), v.description('The geofence type.')),
                      }),
                      v.object({
                        definition: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                floor: v.pipe(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                                      v.description('The building name'),
                                    ),
                                  }),
                                  v.description('The building associated with the geofence'),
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
                                        v.description('Coordinates for visualization purposes'),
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
                            v.description('An object that defines the area of a POI geofence.'),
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
                  v.description('Response body contains a single geofence object'),
                ),
              ),
            },
            'application/octet-stream': {
              schema: resolver(
                v.pipe(
                  v.array(v.any()),
                  v.description('Response body contains a single geofence object.\n'),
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
          description: 'Successful\n\nThe geofence definition was updated.\n',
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
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The Geofence ID was not found.',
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
          description: 'Geofence ID not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a single geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
                v.description('The coordinates of the center point of the circle.'),
              ),
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
            v.description('An object that defines the area of a circular geofence'),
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
          type: v.pipe(v.literal('circle'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.pipe(
            v.object({
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
            v.description('An object that defines the area of a polygonal geofence.'),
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
          type: v.pipe(v.literal('polygon'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  floor: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                        v.description('The building ID'),
                      ),
                      level: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                          v.description('The floor of the geofence in integer format'),
                        ),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                        v.description('The building name'),
                      ),
                    }),
                    v.description('The building associated with the geofence'),
                  ),
                  location: v.pipe(
                    v.partial(
                      v.object({
                        address: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Address'),
                        ),
                        country: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Country'),
                        ),
                        position: v.pipe(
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
                          v.description('Coordinates for visualization purposes'),
                        ),
                        room: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                          v.description('The room ID'),
                        ),
                      }),
                    ),
                    v.description('Details of the geofence location'),
                  ),
                }),
              ),
              v.description('An object that defines the area of a POI geofence.'),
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
          type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2/:geofenceId',
    describeRoute({
      description: 'Deletes a single geofence identified by the `geofenceId`.\n',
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
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The Geofence ID was not found.',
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
          description: 'Geofence ID not found',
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
      summary: 'Deletes a geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
    '/geofences/v2/:geofenceId/poiTraining',
    describeRoute({
      description:
        'Trains the POI geofence `geofenceId` using a device telemetry.\nThe POI geofence boundary is defined using radio measurements.\nThe geofence is trained using a telemetry that the device with `trackingId` has ingested \nduring the specified time range, while being at this point of interest.\nOnly telemetries that have been ingested during the last 24 hours can be used in the training.\n\nOptionally, a WLAN scan be used for the training.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                            v.description(
                              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                            ),
                          ),
                        ),
                        usedWlanApCount: v.pipe(
                          v.number(),
                          v.description('The number of WLAN access point used in training'),
                        ),
                      }),
                    ),
                    trained: v.pipe(
                      v.boolean(),
                      v.description('True if the POI geofence is trained'),
                    ),
                  }),
                }),
              ),
            },
          },
          description: 'The POI geofence was trained successfully\n',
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
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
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
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                code: 422,
                details: { hereErrorCode: 422306 },
                error: 'Unprocessable Entity',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request was well-formed but was unable to be followed due to semantic errors.',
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
            'Unprocessable Entity\n\nThe request was well-formed but was unable to be followed due to semantic errors.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Trains a POI geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
          after: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            ),
          ),
          before: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
        v.strictObject({
          wlan: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    band: v.optional(
                      v.pipe(
                        v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                        v.description(
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                        ),
                      ),
                    ),
                    mac: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        ),
                      ),
                      v.description(
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                      ),
                    ),
                    powrx: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                      v.description('Received signal level (dBm) at the terminal (Optional)'),
                    ),
                    timestamp: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Time of the wlan measurement (UTC) (Optional)'),
                      ),
                    ),
                  }),
                  v.description('WLAN measurement'),
                ),
              ),
              v.minLength(2),
              v.maxLength(128),
            ),
            v.description('WLAN access points'),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
