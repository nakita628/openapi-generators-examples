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
                            Type.Object(
                              {
                                geofence: Type.Optional(
                                  Type.Union([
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
                                      type: Type.Literal('poi', {
                                        description: 'The geofence type.',
                                      }),
                                    }),
                                  ]),
                                ),
                                geofenceId: Type.String({
                                  format: 'uuid',
                                  description: 'Must be a valid UUIDv4.\n',
                                }),
                                inOut: Type.Union([
                                  Type.Literal('PING_OUTSIDE_FENCE'),
                                  Type.Literal('PING_IN_FENCE'),
                                ]),
                                notificationStatus: Type.Union([
                                  Type.Literal('SENT'),
                                  Type.Literal('NOT_SENT'),
                                ]),
                                timestamp: Type.Integer({
                                  minimum: 2,
                                  maximum: 4102448400000,
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                }),
                                trackingId: Type.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description:
                                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                }),
                              },
                              {
                                additionalProperties: false,
                                description:
                                  '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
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
                              },
                            ),
                          ),
                        ),
                      }),
                    ],
                    {
                      description:
                        'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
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
                    },
                  ),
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
      summary: 'Gets transitions for a device',
      tags: ['Transitions'],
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
          appId: Type.Optional(Type.String({ minLength: 8 })),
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
    '/transitions/v2/health',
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
