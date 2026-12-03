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
                            Type.Object({
                              geofence: Type.Union([
                                Type.Object({
                                  definition: Type.Object(
                                    {
                                      center: Type.Object(
                                        {
                                          lat: Type.Number({
                                            minimum: -90,
                                            maximum: 90,
                                            description:
                                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          }),
                                          lng: Type.Number({
                                            minimum: -180,
                                            maximum: 180,
                                            description:
                                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          }),
                                        },
                                        {
                                          description:
                                            'The coordinates of the center point of the circle.',
                                        },
                                      ),
                                      floor: Type.Optional(
                                        Type.Object(
                                          {
                                            id: Type.String({
                                              minLength: 1,
                                              maxLength: 100,
                                              description: 'The building ID',
                                            }),
                                            level: Type.Optional(
                                              Type.Number({
                                                minimum: -999,
                                                maximum: 999,
                                                description:
                                                  'The floor of the geofence in integer format',
                                              }),
                                            ),
                                            name: Type.String({
                                              minLength: 1,
                                              maxLength: 255,
                                              description: 'The building name',
                                            }),
                                          },
                                          {
                                            description:
                                              'The building associated with the geofence',
                                          },
                                        ),
                                      ),
                                      radius: Type.Number({
                                        minimum: 0,
                                        description: 'The radius of the circle in meters.',
                                      }),
                                    },
                                    {
                                      description:
                                        'An object that defines the area of a circular geofence',
                                    },
                                  ),
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 1000,
                                      description:
                                        'A description of the area that the geofence encloses and the purpose of the geofence.',
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description: 'A human-readable name of the geofence.',
                                    }),
                                  ),
                                  type: Type.Literal('circle', {
                                    description: 'The geofence type.',
                                  }),
                                }),
                                Type.Object({
                                  definition: Type.Object(
                                    {
                                      floor: Type.Optional(
                                        Type.Object(
                                          {
                                            id: Type.String({
                                              minLength: 1,
                                              maxLength: 100,
                                              description: 'The building ID',
                                            }),
                                            level: Type.Optional(
                                              Type.Number({
                                                minimum: -999,
                                                maximum: 999,
                                                description:
                                                  'The floor of the geofence in integer format',
                                              }),
                                            ),
                                            name: Type.String({
                                              minLength: 1,
                                              maxLength: 255,
                                              description: 'The building name',
                                            }),
                                          },
                                          {
                                            description:
                                              'The building associated with the geofence',
                                          },
                                        ),
                                      ),
                                      points: Type.Array(
                                        Type.Object({
                                          lat: Type.Number({
                                            minimum: -90,
                                            maximum: 90,
                                            description:
                                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          }),
                                          lng: Type.Number({
                                            minimum: -180,
                                            maximum: 180,
                                            description:
                                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          }),
                                        }),
                                        {
                                          minItems: 3,
                                          maxItems: 10,
                                          description:
                                            'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                                        },
                                      ),
                                    },
                                    {
                                      description:
                                        'An object that defines the area of a polygonal geofence.',
                                    },
                                  ),
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 1000,
                                      description:
                                        'A description of the area that the geofence encloses and the purpose of the geofence.',
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description: 'A human-readable name of the geofence.',
                                    }),
                                  ),
                                  type: Type.Literal('polygon', {
                                    description: 'The geofence type.',
                                  }),
                                }),
                                Type.Object({
                                  definition: Type.Optional(
                                    Type.Object(
                                      {
                                        floor: Type.Optional(
                                          Type.Object(
                                            {
                                              id: Type.String({
                                                minLength: 1,
                                                maxLength: 100,
                                                description: 'The building ID',
                                              }),
                                              level: Type.Optional(
                                                Type.Number({
                                                  minimum: -999,
                                                  maximum: 999,
                                                  description:
                                                    'The floor of the geofence in integer format',
                                                }),
                                              ),
                                              name: Type.String({
                                                minLength: 1,
                                                maxLength: 255,
                                                description: 'The building name',
                                              }),
                                            },
                                            {
                                              description:
                                                'The building associated with the geofence',
                                            },
                                          ),
                                        ),
                                        location: Type.Optional(
                                          Type.Object(
                                            {
                                              address: Type.Optional(
                                                Type.String({
                                                  minLength: 1,
                                                  maxLength: 255,
                                                  description: 'Address',
                                                }),
                                              ),
                                              country: Type.Optional(
                                                Type.String({
                                                  minLength: 1,
                                                  maxLength: 255,
                                                  description: 'Country',
                                                }),
                                              ),
                                              position: Type.Optional(
                                                Type.Object(
                                                  {
                                                    lat: Type.Number({
                                                      minimum: -90,
                                                      maximum: 90,
                                                      description:
                                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                    }),
                                                    lng: Type.Number({
                                                      minimum: -180,
                                                      maximum: 180,
                                                      description:
                                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'Coordinates for visualization purposes',
                                                  },
                                                ),
                                              ),
                                              room: Type.Optional(
                                                Type.String({
                                                  minLength: 1,
                                                  maxLength: 100,
                                                  description: 'The room ID',
                                                }),
                                              ),
                                            },
                                            { description: 'Details of the geofence location' },
                                          ),
                                        ),
                                      },
                                      {
                                        description:
                                          'An object that defines the area of a POI geofence.',
                                      },
                                    ),
                                  ),
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 1000,
                                      description:
                                        'A description of the area that the geofence encloses and the purpose of the geofence.',
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description: 'A human-readable name of the geofence.',
                                    }),
                                  ),
                                  trainingStatus: Type.Object({
                                    metadata: Type.Optional(
                                      Type.Object({
                                        coordinate: Type.Optional(
                                          Type.Object(
                                            {
                                              lat: Type.Number({
                                                minimum: -90,
                                                maximum: 90,
                                                description:
                                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                              }),
                                              lng: Type.Number({
                                                minimum: -180,
                                                maximum: 180,
                                                description:
                                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                              }),
                                            },
                                            { description: 'Training data position' },
                                          ),
                                        ),
                                        timestamp: Type.Optional(
                                          Type.Integer({
                                            minimum: 2,
                                            maximum: 4102448400000,
                                            description: 'Training data timestamp',
                                          }),
                                        ),
                                        trackingId: Type.Optional(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 50,
                                            description:
                                              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                          }),
                                        ),
                                        usedWlanApCount: Type.Number({
                                          description:
                                            'The number of WLAN access point used in training',
                                        }),
                                      }),
                                    ),
                                    trained: Type.Boolean({
                                      description: 'True if the POI geofence is trained',
                                    }),
                                  }),
                                  type: Type.Literal('poi', { description: 'The geofence type.' }),
                                }),
                              ]),
                              id: Type.String({ format: 'uuid', description: 'Geofence ID' }),
                            }),
                          ),
                        ),
                      }),
                    ],
                    {
                      description:
                        'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
                    },
                  ),
                ),
              ),
            },
            'application/octet-stream': {
              example: '34 56 18 93 45 29 54 62 77 28 23 79 22',
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Any(), {
                    description:
                      'Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\n',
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
                message: 'The trackingId was not found.',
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
          description: 'TrackingId not found.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets geofences associated with a device',
      tags: ['Device Associations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          trackingId: Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        }),
      ),
    ),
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
          appId: Type.Optional(Type.String({ minLength: 8 })),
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
