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

export const shipmentsHandler = new Hono()
  .get(
    '/shipments/v4',
    describeRoute({
      description: 'Gets all shipments of the project.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      count: Type.Integer({
                        minimum: 0,
                        maximum: 100,
                        description: 'Number of items returned in the response',
                      }),
                      items: Type.Array(
                        Type.Object(
                          {
                            autoStart: Type.Boolean({
                              description:
                                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                            }),
                            calculatedEta: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Calculated  ETA for the shipment',
                              }),
                            ),
                            calculatedEtd: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Calculated ETD for the shipment',
                              }),
                            ),
                            createdAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'Timestamp indicating when the shipment has been created',
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                maxLength: 1000,
                                description: 'Description of the shipment',
                              }),
                            ),
                            endedAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when the shipment ended',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ maxLength: 50, description: 'Name of the shipment' }),
                            ),
                            providedEta: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'User provided ETA for the shipment',
                              }),
                            ),
                            providedEtd: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'User provided ETD for the shipment',
                              }),
                            ),
                            ruleIds: Type.Optional(
                              Type.Array(
                                Type.String({
                                  format: 'uuid',
                                  description: 'Must be a valid UUIDv4.\n',
                                }),
                                {
                                  maxItems: 10,
                                  description: 'Array of `ruleId`s to associate with the shipment',
                                },
                              ),
                            ),
                            segments: Type.Array(
                              Type.Object(
                                {
                                  calculatedEta: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'Calculated  ETA for the segment',
                                    }),
                                  ),
                                  calculatedEtd: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'Calculated ETD for the segment',
                                    }),
                                  ),
                                  createdAt: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'Timestamp indicating when this segment created',
                                    }),
                                  ),
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 1000,
                                      description: 'Description of the segment',
                                    }),
                                  ),
                                  destination: Type.Optional(
                                    Type.String({
                                      pattern:
                                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                      description: 'Destination location of this segment',
                                    }),
                                  ),
                                  endedAt: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'Timestamp indicating when this segment ended',
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description: 'Name of the segment',
                                    }),
                                  ),
                                  origin: Type.Optional(
                                    Type.String({
                                      pattern:
                                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                      description: 'Origin location of this segment',
                                    }),
                                  ),
                                  providedEta: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'User provided ETA for the segment',
                                    }),
                                  ),
                                  providedEtd: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'User provided ETD for the segment',
                                    }),
                                  ),
                                  segmentId: Type.Optional(
                                    Type.String({
                                      pattern:
                                        '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                      description: 'Segment ID',
                                    }),
                                  ),
                                  startedAt: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'Timestamp indicating when this segment started',
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('pending'),
                                        Type.Literal('ongoing'),
                                        Type.Literal('completed'),
                                        Type.Literal('cancelled'),
                                      ],
                                      { description: 'Status of the segment' },
                                    ),
                                  ),
                                  trackingId: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 50,
                                      description:
                                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                                    }),
                                  ),
                                  transportMode: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('car'),
                                        Type.Literal('truck'),
                                        Type.Literal('sea'),
                                        Type.Literal('air'),
                                        Type.Literal('undefined'),
                                      ],
                                      { description: 'Transport mode of the segment' },
                                    ),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description: 'Segment details',
                                  examples: [
                                    {
                                      description: 'From factory to port',
                                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                      endedAt: '2020-05-27T11:40:01Z',
                                      name: 'Truck transport',
                                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                      segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                      startedAt: '2020-05-27T11:40:01Z',
                                      status: 'pending',
                                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                      transportMode: 'truck',
                                    },
                                  ],
                                },
                              ),
                              { description: 'Array containing the segment details' },
                            ),
                            shipmentId: Type.String({
                              pattern:
                                '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                              description: 'Shipment ID',
                            }),
                            shipmentPlanId: Type.Optional(
                              Type.String({
                                pattern:
                                  '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description:
                                  "A shipment plan's id that the shipment was generated from.",
                              }),
                            ),
                            startedAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when the shipment started',
                              }),
                            ),
                            status: Type.Union(
                              [
                                Type.Literal('pending'),
                                Type.Literal('ongoing'),
                                Type.Literal('completed'),
                                Type.Literal('cancelled'),
                              ],
                              { description: 'Status of the shipment' },
                            ),
                            subShipment: Type.Optional(
                              Type.Boolean({
                                description: 'Flag telling if shipment is a subShipment.',
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Shipment details',
                            examples: [
                              {
                                autoStart: true,
                                description: 'A shipment consisting of one segment',
                                name: 'From Portugal to Panama',
                                ruleIds: [
                                  '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                                  '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                                ],
                                segments: [
                                  {
                                    description: 'From factory to port',
                                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                    endedAt: '2020-05-27T11:40:01Z',
                                    name: 'Truck transport',
                                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                    segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                    startedAt: '2020-05-27T11:40:01Z',
                                    status: 'pending',
                                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                    transportMode: 'truck',
                                  },
                                ],
                                shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                                shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
                                status: 'pending',
                                subShipment: false,
                              },
                            ],
                          },
                        ),
                      ),
                      limit: Type.Integer({
                        minimum: 1,
                        maximum: 100,
                        description: 'Maximum number of items as specified in request',
                      }),
                      nextPageToken: Type.Optional(
                        Type.String({ description: 'Token to fetch the next page (if exists)' }),
                      ),
                      total: Type.Optional(
                        Type.Integer({ description: 'Total number of shipments for query' }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      examples: [
                        {
                          count: 1,
                          items: [
                            {
                              autoStart: true,
                              description: 'A shipment consisting of one segment',
                              name: 'From Portugal to Panama',
                              segments: [
                                {
                                  description: 'From factory to port',
                                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                  endedAt: '2020-05-27T11:40:01Z',
                                  name: 'Truck transport',
                                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                  segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                  startedAt: '2020-05-27T11:40:01Z',
                                  status: 'pending',
                                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                  transportMode: 'truck',
                                },
                              ],
                              shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                              status: 'pending',
                              subShipment: false,
                            },
                          ],
                          limit: 100,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description:
            'Response body contains an array of shipment objects, `count` indicates the number of\nreturned items, `limit` indicates the requested maximum amount of records to be returned\nand `pageToken` is the next page token if available.\n',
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
      summary: 'Gets all shipments',
      tags: ['Shipments'],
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
          pageToken: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('ongoing'),
              Type.Literal('completed'),
              Type.Literal('cancelled'),
            ]),
          ),
          startedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          startedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          endedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          endedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          name: Type.Optional(Type.String()),
          shipmentPlanId: Type.Optional(
            Type.String({
              pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Shipment plan ID',
            }),
          ),
          shipmentId: Type.Optional(Type.String()),
          isSubShipment: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          sort: Type.Optional(
            Type.Union([
              Type.String({
                pattern:
                  '^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$',
              }),
              Type.Array(
                Type.String({
                  pattern:
                    '^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$',
                }),
              ),
            ]),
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
    '/shipments/v4',
    describeRoute({
      description:
        'Creates a new shipment. A shipment consists of segments each representing a part of the\nlogistics journey. A segment spans from a location to another and each segment may be\nassigned a different tracking device.\n\nThe segments of the shipment must form a continuous chain of locations, that is the origin of a\nsegment must match the destination of a previous segment.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      shipmentId: Type.String({
                        pattern:
                          '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                        description: 'Shipment ID',
                      }),
                    },
                    {
                      additionalProperties: false,
                      examples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Created.\n\nThe shipment has been successfully created.\n',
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
      summary: 'Creates a shipment',
      tags: ['Shipments'],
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
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              autoStart: Type.Optional(
                Type.Boolean({
                  description:
                    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                  default: true,
                }),
              ),
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
              ),
              name: Type.Optional(
                Type.String({ maxLength: 50, description: 'Name of the shipment' }),
              ),
              providedEta: Type.Optional(
                Type.String({ format: 'date-time', description: 'ETA for the shipment' }),
              ),
              providedEtd: Type.Optional(
                Type.String({ format: 'date-time', description: 'ETD for the shipment' }),
              ),
              ruleIds: Type.Optional(
                Type.Array(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                  {
                    maxItems: 10,
                    description: 'Array of `ruleId`s to associate with the shipment',
                  },
                ),
              ),
              segments: Type.Array(
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                    ),
                    destination: Type.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Destination location of this segment',
                    }),
                    name: Type.Optional(
                      Type.String({ maxLength: 50, description: 'Name of the segment' }),
                    ),
                    origin: Type.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Origin location of this segment',
                    }),
                    providedEta: Type.Optional(
                      Type.String({ format: 'date-time', description: 'ETA for the segment' }),
                    ),
                    providedEtd: Type.Optional(
                      Type.String({ format: 'date-time', description: 'ETD for the segment' }),
                    ),
                    trackingId: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 50,
                        description:
                          'ID of the tracking device that produces data for this segment',
                      }),
                    ),
                    transportMode: Type.Union(
                      [
                        Type.Literal('car'),
                        Type.Literal('truck'),
                        Type.Literal('sea'),
                        Type.Literal('air'),
                        Type.Literal('undefined'),
                      ],
                      { description: 'Transport mode of the segment' },
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'A segment of a shipment.',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  },
                ),
                {
                  minItems: 1,
                  maxItems: 20,
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                },
              ),
              subShipment: Type.Optional(
                Type.Boolean({
                  description: 'Flag telling if shipment is a subShipment.',
                  default: false,
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Body for creating a shipment',
              examples: [
                {
                  autoStart: true,
                  description: 'A shipment consisting of four segments',
                  name: 'From Portugal to Panama',
                  ruleIds: [
                    '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                    '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                  ],
                  segments: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                    {
                      description: 'From port to another port',
                      destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      name: 'Marine transport',
                      origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                      transportMode: 'sea',
                    },
                    {
                      description: 'From port to storage',
                      destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                      name: 'Truck transport',
                      origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                  subShipment: false,
                },
              ],
            },
          ),
          Type.Object(
            {
              shipmentDeparture: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
                }),
              ),
              shipmentPlanId: Type.String({
                pattern:
                  '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Shipment plan ID',
              }),
            },
            {
              additionalProperties: false,
              description: 'Create shipment from an existing shipment plan',
              examples: [
                {
                  shipmentDeparture: '2020-10-23T11:40:01Z',
                  shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
                },
              ],
            },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4',
    describeRoute({
      description:
        'Deletes all the shipments of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description: 'Successful (no content).\n\nAll shipments were successfully deleted.\n',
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
      summary: 'Deletes all shipments',
      tags: ['Shipments'],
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
    '/shipments/v4/health',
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
      tags: ['Shipments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans',
    describeRoute({
      description: 'Gets all shipment plans of the project.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      count: Type.Integer({
                        minimum: 0,
                        maximum: 100,
                        description: 'Number of items returned in the response',
                      }),
                      items: Type.Array(
                        Type.Object(
                          {
                            autoStart: Type.Optional(
                              Type.Boolean({
                                description:
                                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                                default: true,
                              }),
                            ),
                            createdAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'Timestamp indicating when the shipment plan has been created',
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                maxLength: 1000,
                                description: 'Description of the shipment',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ maxLength: 50, description: 'Name of the shipment' }),
                            ),
                            ruleIds: Type.Optional(
                              Type.Array(
                                Type.String({
                                  format: 'uuid',
                                  description: 'Must be a valid UUIDv4.\n',
                                }),
                                {
                                  maxItems: 10,
                                  description: 'Array of `ruleId`s to associate with the shipment',
                                },
                              ),
                            ),
                            segments: Type.Array(
                              Type.Object(
                                {
                                  description: Type.Optional(
                                    Type.String({
                                      maxLength: 1000,
                                      description: 'Description of the segment',
                                    }),
                                  ),
                                  destination: Type.Optional(
                                    Type.String({
                                      pattern:
                                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                      description: 'Destination location of this segment',
                                    }),
                                  ),
                                  durationS: Type.Optional(
                                    Type.Integer({
                                      minimum: 0,
                                      description: 'Segment duration in seconds.',
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description: 'Name of the segment',
                                    }),
                                  ),
                                  origin: Type.Optional(
                                    Type.String({
                                      pattern:
                                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                      description: 'Origin location of this segment',
                                    }),
                                  ),
                                  segmentPlanId: Type.Optional(
                                    Type.String({
                                      pattern:
                                        '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                      description: 'Segment plan ID',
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
                                  transportMode: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('car'),
                                        Type.Literal('truck'),
                                        Type.Literal('sea'),
                                        Type.Literal('air'),
                                        Type.Literal('undefined'),
                                      ],
                                      { description: 'Transport mode of the segment' },
                                    ),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description: 'Segment plan details',
                                  examples: [
                                    {
                                      description: 'From factory to port',
                                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                      durationS: 28800,
                                      name: 'Truck transport',
                                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                      segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                      transportMode: 'truck',
                                    },
                                  ],
                                },
                              ),
                              {
                                minItems: 1,
                                maxItems: 20,
                                description:
                                  'Array of objects each defining the origin and destination of the segment',
                              },
                            ),
                            shipmentPlanId: Type.String({
                              pattern:
                                '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                              description: 'Shipment plan ID',
                            }),
                            subShipment: Type.Optional(
                              Type.Boolean({
                                description: 'Flag telling if shipment is a subShipment.',
                                default: false,
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            examples: [
                              {
                                autoStart: true,
                                createdAt: '2020-05-27T11:40:01Z',
                                description: 'A shipment consisting of four segments',
                                name: 'From Portugal to Panama',
                                ruleIds: [
                                  '49716c18-9858-40bb-842a-15bf2ed02c64',
                                  'ccc540b3-b2c8-4914-b00f-de518cb56e75',
                                ],
                                segments: [
                                  {
                                    description: 'From factory to port',
                                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                    durationS: 10800,
                                    name: 'Truck transport',
                                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                    segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                    transportMode: 'truck',
                                  },
                                  {
                                    description: 'From port to another port',
                                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                                    durationS: 129600,
                                    name: 'Marine transport',
                                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                    segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                                    transportMode: 'sea',
                                  },
                                  {
                                    description: 'From port to storage',
                                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                                    durationS: 7200,
                                    name: 'Truck transport',
                                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                                    segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                    transportMode: 'truck',
                                  },
                                ],
                                shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
                                subShipment: false,
                              },
                            ],
                          },
                        ),
                      ),
                      limit: Type.Integer({
                        minimum: 1,
                        maximum: 100,
                        description: 'Maximum number of items as specified in request',
                      }),
                      nextPageToken: Type.Optional(
                        Type.String({ description: 'Token to fetch the next page (if exists)' }),
                      ),
                      total: Type.Integer({
                        minimum: 0,
                        description: 'Total count of matching results',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description:
            'Response body contains an array of shipment plan objects, `count` indicates the number of\nreturned items, `limit` indicates the requested maximum amount of records to be returned\nand `pageToken` is the next page token if available.\n',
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
      summary: 'Lists all shipment plans',
      tags: ['Shipments'],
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
          pageToken: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          name: Type.Optional(Type.String()),
          shipmentPlanId: Type.Optional(Type.String()),
          locationId: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          isSubShipment: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.String({ pattern: '^(shipmentPlanId|name|createdAt):(asc|desc)$' }),
              Type.Array(Type.String({ pattern: '^(shipmentPlanId|name|createdAt):(asc|desc)$' })),
            ]),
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
    '/shipments/v4/plans',
    describeRoute({
      description:
        'Creates a new shipment plan. A shipment plan is a structure that holds information about a\nrecurring shipment. Like a shipment, a shipment plan also consists of segments each\nrepresenting a part of the logistics journey. A segment spans from a location to another and\neach segment may be assigned a different tracking device. The segments of the shipment must form a\ncontinuous chain of locations, that is the origin of a segment must match the destination of a\nprevious segment.\n\nIn addition to shipments, a predefined duration can be assigned to each segment in the plan.\nThis information will be used to calculate the Estimated Time of Departure (ETD) and\nEstimated Time of Arrival (ETA) when instantiating a shipment from a shipment plan.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      shipmentPlanId: Type.String({
                        pattern:
                          '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                        description: 'Shipment plan ID',
                      }),
                    },
                    {
                      additionalProperties: false,
                      examples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Created.\n\nThe shipment plan has been successfully created.\n',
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
      summary: 'Creates a shipment plan',
      tags: ['Shipments'],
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
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              autoStart: Type.Optional(
                Type.Boolean({
                  description:
                    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                  default: true,
                }),
              ),
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
              ),
              name: Type.Optional(
                Type.String({ maxLength: 50, description: 'Name of the shipment' }),
              ),
              ruleIds: Type.Optional(
                Type.Array(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                  {
                    maxItems: 10,
                    description: 'Array of `ruleId`s to associate with the shipment',
                  },
                ),
              ),
              segments: Type.Array(
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                    ),
                    destination: Type.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Destination location of this segment',
                    }),
                    durationS: Type.Optional(
                      Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
                    ),
                    name: Type.Optional(
                      Type.String({ maxLength: 50, description: 'Name of the segment' }),
                    ),
                    origin: Type.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Origin location of this segment',
                    }),
                    trackingId: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 50,
                        description:
                          'ID of the tracking device that produces data for this segment',
                      }),
                    ),
                    transportMode: Type.Union(
                      [
                        Type.Literal('car'),
                        Type.Literal('truck'),
                        Type.Literal('sea'),
                        Type.Literal('air'),
                        Type.Literal('undefined'),
                      ],
                      { description: 'Transport mode of the segment' },
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'A segment of a shipment.',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        durationS: 28800,
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  },
                ),
                {
                  minItems: 1,
                  maxItems: 20,
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                },
              ),
              subShipment: Type.Optional(
                Type.Boolean({
                  description: 'Flag telling if shipment is a subShipment.',
                  default: false,
                }),
              ),
            },
            {
              additionalProperties: false,
              examples: [
                {
                  autoStart: true,
                  description: 'A shipment consisting of four segments',
                  name: 'From Portugal to Panama',
                  segments: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      durationS: 10800,
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                    {
                      description: 'From port to another port',
                      destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      durationS: 129600,
                      name: 'Marine transport',
                      origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                      transportMode: 'sea',
                    },
                    {
                      description: 'From port to storage',
                      destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                      durationS: 7200,
                      name: 'Truck transport',
                      origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                  subShipment: false,
                },
              ],
            },
          ),
          Type.Object(
            {
              options: Type.Optional(
                Type.Object(
                  {
                    calculateDurationsFrom: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('actuals'),
                          Type.Literal('providedEstimate'),
                          Type.Literal('calculatedEstimate'),
                        ],
                        {
                          description:
                            'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                        },
                      ),
                    ),
                    copyTrackingIds: Type.Optional(
                      Type.Boolean({
                        description:
                          'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                        default: false,
                      }),
                    ),
                  },
                  { description: 'Optional parameters for plan creation' },
                ),
              ),
              shipmentId: Type.String({
                pattern:
                  '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Shipment ID',
              }),
            },
            {
              additionalProperties: false,
              examples: [
                {
                  options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
                  shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                },
              ],
            },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans',
    describeRoute({
      description:
        'Deletes all shipment plans of the project. Any shipments instantiated from the plans will\npersist, but the references to the parent plans will be removed.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description:
            'Successful (no content).\n\nAll shipment plans were successfully deleted.\n',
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
      summary: 'Deletes all shipment plans',
      tags: ['Shipments'],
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
    '/shipments/v4/plans/:shipmentPlanId',
    describeRoute({
      description: 'Gets details of a shipment plan identified by the `shipmentPlanId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      autoStart: Type.Optional(
                        Type.Boolean({
                          description:
                            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                          default: true,
                        }),
                      ),
                      createdAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            'Timestamp indicating when the shipment plan has been created',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({
                          maxLength: 1000,
                          description: 'Description of the shipment',
                        }),
                      ),
                      name: Type.Optional(
                        Type.String({ maxLength: 50, description: 'Name of the shipment' }),
                      ),
                      ruleIds: Type.Optional(
                        Type.Array(
                          Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                          {
                            maxItems: 10,
                            description: 'Array of `ruleId`s to associate with the shipment',
                          },
                        ),
                      ),
                      segments: Type.Array(
                        Type.Object(
                          {
                            description: Type.Optional(
                              Type.String({
                                maxLength: 1000,
                                description: 'Description of the segment',
                              }),
                            ),
                            destination: Type.Optional(
                              Type.String({
                                pattern:
                                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Destination location of this segment',
                              }),
                            ),
                            durationS: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                description: 'Segment duration in seconds.',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ maxLength: 50, description: 'Name of the segment' }),
                            ),
                            origin: Type.Optional(
                              Type.String({
                                pattern:
                                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Origin location of this segment',
                              }),
                            ),
                            segmentPlanId: Type.Optional(
                              Type.String({
                                pattern:
                                  '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Segment plan ID',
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
                            transportMode: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('car'),
                                  Type.Literal('truck'),
                                  Type.Literal('sea'),
                                  Type.Literal('air'),
                                  Type.Literal('undefined'),
                                ],
                                { description: 'Transport mode of the segment' },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Segment plan details',
                            examples: [
                              {
                                description: 'From factory to port',
                                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                durationS: 28800,
                                name: 'Truck transport',
                                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                transportMode: 'truck',
                              },
                            ],
                          },
                        ),
                        {
                          minItems: 1,
                          maxItems: 20,
                          description:
                            'Array of objects each defining the origin and destination of the segment',
                        },
                      ),
                      shipmentPlanId: Type.String({
                        pattern:
                          '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                        description: 'Shipment plan ID',
                      }),
                      subShipment: Type.Optional(
                        Type.Boolean({
                          description: 'Flag telling if shipment is a subShipment.',
                          default: false,
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      examples: [
                        {
                          autoStart: true,
                          createdAt: '2020-05-27T11:40:01Z',
                          description: 'A shipment consisting of four segments',
                          name: 'From Portugal to Panama',
                          ruleIds: [
                            '49716c18-9858-40bb-842a-15bf2ed02c64',
                            'ccc540b3-b2c8-4914-b00f-de518cb56e75',
                          ],
                          segments: [
                            {
                              description: 'From factory to port',
                              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                              durationS: 10800,
                              name: 'Truck transport',
                              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                              segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                              transportMode: 'truck',
                            },
                            {
                              description: 'From port to another port',
                              destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                              durationS: 129600,
                              name: 'Marine transport',
                              origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                              segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                              trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                              transportMode: 'sea',
                            },
                            {
                              description: 'From port to storage',
                              destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                              durationS: 7200,
                              name: 'Truck transport',
                              origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                              segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                              transportMode: 'truck',
                            },
                          ],
                          shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
                          subShipment: false,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Success.\n\nThe shipment plan information was returned\n',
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
      summary: 'Gets a shipment plan details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentPlanId: Type.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans/:shipmentPlanId',
    describeRoute({
      description:
        'Deletes a shipment plan identified by the `shipmentPlanId`.\n\nAny shipment instantiated from the plan will persist, but the\nreference to the parent plan will be removed.\n',
      responses: {
        '204': {
          description: 'Successful (no content).\n\nThe shipment plan was successfully deleted.\n',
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
      summary: 'Deletes a shipment plan',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentPlanId: Type.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId',
    describeRoute({
      description:
        'Updates details of a shipment plan identified by the `shipmentPlanId`.\nThis is a partial update, meaning that only the provided\nfields will be updated. If `ruleIds` field is specified, it will replace\nthe existing rules currently associated with the shipment plan.\n\n***Note***:\n`segments` cannot be edited through this API. Changing the order of the segments in a plan\nwould cause shipments created from earlier versions of the plan diverge from a shipment\ninstantiated from the new plan with different segment structure. Individual segments can\nstill be updated via the `shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}` endpoint.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nThe shipment plan information was updated\n',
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
      summary: 'Updates a shipment plan details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentPlanId: Type.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            autoStart: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              }),
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
            ),
            name: Type.Optional(
              Type.String({ maxLength: 50, description: 'Name of the shipment' }),
            ),
            ruleIds: Type.Optional(
              Type.Array(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                { maxItems: 10, description: 'Array of `ruleId`s to associate with the shipment' },
              ),
            ),
            subShipment: Type.Optional(
              Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
            ),
          },
          { additionalProperties: false, description: 'Body for updating a shipment plan' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    describeRoute({
      description: 'Gets details of a segment plan identified by the `segmentPlanId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Optional(
                        Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                      ),
                      destination: Type.Optional(
                        Type.String({
                          pattern:
                            '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'Destination location of this segment',
                        }),
                      ),
                      durationS: Type.Optional(
                        Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
                      ),
                      name: Type.Optional(
                        Type.String({ maxLength: 50, description: 'Name of the segment' }),
                      ),
                      origin: Type.Optional(
                        Type.String({
                          pattern:
                            '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'Origin location of this segment',
                        }),
                      ),
                      segmentPlanId: Type.Optional(
                        Type.String({
                          pattern:
                            '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'Segment plan ID',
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
                      transportMode: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('car'),
                            Type.Literal('truck'),
                            Type.Literal('sea'),
                            Type.Literal('air'),
                            Type.Literal('undefined'),
                          ],
                          { description: 'Transport mode of the segment' },
                        ),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Segment plan details',
                      examples: [
                        {
                          description: 'From factory to port',
                          destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                          durationS: 28800,
                          name: 'Truck transport',
                          origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                          segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                          transportMode: 'truck',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Success.\n\nThe segment plan information was returned\n',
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
      summary: 'Gets a segment plan details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentPlanId: Type.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
          segmentPlanId: Type.String({
            pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Segment plan ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    describeRoute({
      description:
        'Updates details of a segment plan identified by the `segmentPlanId`.\n\nThis is a partial update, meaning that only the provided\nfields will be updated.\n\n***Note***: Updating `origin` and `destination` is prohibited to prevent breaking the chain\nof locations.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nThe segment plan information was updated\n',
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
      summary: 'Updates a segment plan details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentPlanId: Type.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
          segmentPlanId: Type.String({
            pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Segment plan ID',
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            durationS: Type.Optional(
              Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
            trackingId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Type.Optional(
              Type.Union(
                [
                  Type.Literal('car'),
                  Type.Literal('truck'),
                  Type.Literal('sea'),
                  Type.Literal('air'),
                  Type.Literal('undefined'),
                ],
                { description: 'Transport mode of the segment' },
              ),
            ),
          },
          {
            additionalProperties: false,
            description: 'A segment of a shipment plan.',
            examples: [
              {
                description: 'From factory to port',
                durationS: 3600,
                name: 'Truck transport',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/version',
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
      tags: ['Shipments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:shipmentId',
    describeRoute({
      description: 'Gets details of a specific shipment identified by the `shipmentId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      autoStart: Type.Boolean({
                        description:
                          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                      }),
                      calculatedEta: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Calculated  ETA for the shipment',
                        }),
                      ),
                      calculatedEtd: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Calculated ETD for the shipment',
                        }),
                      ),
                      createdAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp indicating when the shipment has been created',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({
                          maxLength: 1000,
                          description: 'Description of the shipment',
                        }),
                      ),
                      endedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp indicating when the shipment ended',
                        }),
                      ),
                      name: Type.Optional(
                        Type.String({ maxLength: 50, description: 'Name of the shipment' }),
                      ),
                      providedEta: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'User provided ETA for the shipment',
                        }),
                      ),
                      providedEtd: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'User provided ETD for the shipment',
                        }),
                      ),
                      ruleIds: Type.Optional(
                        Type.Array(
                          Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                          {
                            maxItems: 10,
                            description: 'Array of `ruleId`s to associate with the shipment',
                          },
                        ),
                      ),
                      segments: Type.Array(
                        Type.Object(
                          {
                            calculatedEta: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Calculated  ETA for the segment',
                              }),
                            ),
                            calculatedEtd: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Calculated ETD for the segment',
                              }),
                            ),
                            createdAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when this segment created',
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                maxLength: 1000,
                                description: 'Description of the segment',
                              }),
                            ),
                            destination: Type.Optional(
                              Type.String({
                                pattern:
                                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Destination location of this segment',
                              }),
                            ),
                            endedAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when this segment ended',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ maxLength: 50, description: 'Name of the segment' }),
                            ),
                            origin: Type.Optional(
                              Type.String({
                                pattern:
                                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Origin location of this segment',
                              }),
                            ),
                            providedEta: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'User provided ETA for the segment',
                              }),
                            ),
                            providedEtd: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'User provided ETD for the segment',
                              }),
                            ),
                            segmentId: Type.Optional(
                              Type.String({
                                pattern:
                                  '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Segment ID',
                              }),
                            ),
                            startedAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when this segment started',
                              }),
                            ),
                            status: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('pending'),
                                  Type.Literal('ongoing'),
                                  Type.Literal('completed'),
                                  Type.Literal('cancelled'),
                                ],
                                { description: 'Status of the segment' },
                              ),
                            ),
                            trackingId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                              }),
                            ),
                            transportMode: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('car'),
                                  Type.Literal('truck'),
                                  Type.Literal('sea'),
                                  Type.Literal('air'),
                                  Type.Literal('undefined'),
                                ],
                                { description: 'Transport mode of the segment' },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Segment details',
                            examples: [
                              {
                                description: 'From factory to port',
                                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                                endedAt: '2020-05-27T11:40:01Z',
                                name: 'Truck transport',
                                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                                segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                                startedAt: '2020-05-27T11:40:01Z',
                                status: 'pending',
                                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                                transportMode: 'truck',
                              },
                            ],
                          },
                        ),
                        { description: 'Array containing the segment details' },
                      ),
                      shipmentId: Type.String({
                        pattern:
                          '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                        description: 'Shipment ID',
                      }),
                      shipmentPlanId: Type.Optional(
                        Type.String({
                          pattern:
                            '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: "A shipment plan's id that the shipment was generated from.",
                        }),
                      ),
                      startedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp indicating when the shipment started',
                        }),
                      ),
                      status: Type.Union(
                        [
                          Type.Literal('pending'),
                          Type.Literal('ongoing'),
                          Type.Literal('completed'),
                          Type.Literal('cancelled'),
                        ],
                        { description: 'Status of the shipment' },
                      ),
                      subShipment: Type.Optional(
                        Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Shipment details',
                      examples: [
                        {
                          autoStart: true,
                          description: 'A shipment consisting of one segment',
                          name: 'From Portugal to Panama',
                          ruleIds: [
                            '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                            '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                          ],
                          segments: [
                            {
                              description: 'From factory to port',
                              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                              endedAt: '2020-05-27T11:40:01Z',
                              name: 'Truck transport',
                              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                              segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                              startedAt: '2020-05-27T11:40:01Z',
                              status: 'pending',
                              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                              transportMode: 'truck',
                            },
                          ],
                          shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                          shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
                          status: 'pending',
                          subShipment: false,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Success.\n\nThe shipment information was returned\n',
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
      summary: 'Gets a shipment details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentId: Type.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/:shipmentId',
    describeRoute({
      description:
        'Deletes a shipment identified by the `shipmentId`.\nAll the data related to the shipment (such as events, associations) will be removed.\n',
      responses: {
        '204': {
          description: 'Successful (no content).\n\nThe shipment was successfully deleted.\n',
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
      summary: 'Deletes a shipment',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentId: Type.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId',
    describeRoute({
      description:
        'Updates details of a shipment identified by the `shipmentId`.\nThis is a partial update, meaning that only the provided fields will be updated,\nexcept when updating segments, the whole segments will be replaced fully.\n\nChanging the status of the shipment affects the statuses of the segments. The following\nstatus changes are allowed:\n* `pending` → `ongoing`\n  * changes the status of the first segment to `ongoing`\n* `pending` → `cancelled`\n  * changes the status of all segments to `cancelled`\n* `ongoing` → `cancelled`\n  * cancels the current `ongoing` segment and all the succeeding segments\n* `ongoing` → `completed`\n  * completes the current `ongoing` segment and cancels all the succeeding segments\n\n***Note***:\n`segments` and `autoStart` can be updated via this API call only if the shipment is in\n`pending` state.\n',
      responses: {
        '204': { description: 'Successful (no content)\n\nThe shipment information was updated\n' },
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
      summary: 'Updates a shipment details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentId: Type.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            autoStart: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              }),
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
            ),
            name: Type.Optional(
              Type.String({ maxLength: 50, description: 'Name of the shipment' }),
            ),
            providedEta: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETA for the shipment' }),
            ),
            providedEtd: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETD for the shipment' }),
            ),
            ruleIds: Type.Optional(
              Type.Array(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                { maxItems: 10, description: 'Array of `ruleId`s to associate with the shipment' },
              ),
            ),
            segments: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    description: Type.Optional(
                      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                    ),
                    destination: Type.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Destination location of this segment',
                    }),
                    name: Type.Optional(
                      Type.String({ maxLength: 50, description: 'Name of the segment' }),
                    ),
                    origin: Type.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Origin location of this segment',
                    }),
                    providedEta: Type.Optional(
                      Type.String({ format: 'date-time', description: 'ETA for the segment' }),
                    ),
                    providedEtd: Type.Optional(
                      Type.String({ format: 'date-time', description: 'ETD for the segment' }),
                    ),
                    trackingId: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 50,
                        description:
                          'ID of the tracking device that produces data for this segment',
                      }),
                    ),
                    transportMode: Type.Union(
                      [
                        Type.Literal('car'),
                        Type.Literal('truck'),
                        Type.Literal('sea'),
                        Type.Literal('air'),
                        Type.Literal('undefined'),
                      ],
                      { description: 'Transport mode of the segment' },
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'A segment of a shipment.',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  },
                ),
                {
                  minItems: 1,
                  maxItems: 20,
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                },
              ),
            ),
            status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('pending'),
                  Type.Literal('ongoing'),
                  Type.Literal('completed'),
                  Type.Literal('cancelled'),
                ],
                { description: 'Status of the shipment' },
              ),
            ),
            subShipment: Type.Optional(
              Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
            ),
          },
          { additionalProperties: false, description: 'Body for updating a shipment' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:shipmentId/:segmentId',
    describeRoute({
      description: 'Gets details of a segment identified by the `segmentId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      calculatedEta: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Calculated  ETA for the segment',
                        }),
                      ),
                      calculatedEtd: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Calculated ETD for the segment',
                        }),
                      ),
                      createdAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp indicating when this segment created',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                      ),
                      destination: Type.Optional(
                        Type.String({
                          pattern:
                            '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'Destination location of this segment',
                        }),
                      ),
                      endedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp indicating when this segment ended',
                        }),
                      ),
                      name: Type.Optional(
                        Type.String({ maxLength: 50, description: 'Name of the segment' }),
                      ),
                      origin: Type.Optional(
                        Type.String({
                          pattern:
                            '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'Origin location of this segment',
                        }),
                      ),
                      providedEta: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'User provided ETA for the segment',
                        }),
                      ),
                      providedEtd: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'User provided ETD for the segment',
                        }),
                      ),
                      segmentId: Type.Optional(
                        Type.String({
                          pattern:
                            '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'Segment ID',
                        }),
                      ),
                      startedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp indicating when this segment started',
                        }),
                      ),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('pending'),
                            Type.Literal('ongoing'),
                            Type.Literal('completed'),
                            Type.Literal('cancelled'),
                          ],
                          { description: 'Status of the segment' },
                        ),
                      ),
                      trackingId: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 50,
                          description:
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                        }),
                      ),
                      transportMode: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('car'),
                            Type.Literal('truck'),
                            Type.Literal('sea'),
                            Type.Literal('air'),
                            Type.Literal('undefined'),
                          ],
                          { description: 'Transport mode of the segment' },
                        ),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Segment details',
                      examples: [
                        {
                          description: 'From factory to port',
                          destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                          endedAt: '2020-05-27T11:40:01Z',
                          name: 'Truck transport',
                          origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                          segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                          startedAt: '2020-05-27T11:40:01Z',
                          status: 'pending',
                          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                          transportMode: 'truck',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Success.\n\nThe segment information was returned\n',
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
      summary: 'Gets a segment details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentId: Type.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
          segmentId: Type.String({
            pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Segment ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId/:segmentId',
    describeRoute({
      description:
        'Updates details of a segment identified by the `segmentId`.\n\nThis is a partial update, meaning that only the provided fields\nwill be updated.\n\nChanging the status of a segment affects the statuses of other segments in the shipment. The\nfollowing status changes are allowed:\n* `pending` → `ongoing`\n  * changes previous `pending` segments to `cancelled`\n  * changes previous `ongoing` segment to `completed` (only for the immediate predecessor of\n    this segment)\n  * changes previous `ongoing` segment to `cancelled` (for segments that are not immediate\n    predecessors of this segment)\n  * previous segments in `cancelled` or `completed` states are not affected\n* `pending` || `ongoing` → `cancelled`\n  * no changes for other segments\n* `ongoing` → `completed`\n  * next segment with status `pending` is changed to `ongoing`\n\n***Note***:\n`trackingId` can be updated through this API call only if the segment is in `pending` state.\n',
      responses: {
        '204': { description: 'Successful (no content)\n\nThe segment information was updated\n' },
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
      summary: 'Updates a segment details',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shipmentId: Type.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
          segmentId: Type.String({
            pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Segment ID',
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
            providedEta: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETA for the segment' }),
            ),
            providedEtd: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETD for the segment' }),
            ),
            status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('pending'),
                  Type.Literal('ongoing'),
                  Type.Literal('completed'),
                  Type.Literal('cancelled'),
                ],
                { description: 'Status of the segment' },
              ),
            ),
            trackingId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for the segment',
              }),
            ),
            transportMode: Type.Optional(
              Type.Union(
                [
                  Type.Literal('car'),
                  Type.Literal('truck'),
                  Type.Literal('sea'),
                  Type.Literal('air'),
                  Type.Literal('undefined'),
                ],
                { description: 'Transport mode of the segment' },
              ),
            ),
          },
          {
            additionalProperties: false,
            description: 'A segment of a shipment.',
            examples: [
              {
                description: 'From factory to port',
                name: 'Truck transport',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:trackingId/segments',
    describeRoute({
      description:
        'Gets all segments that are assigned to the device with `trackingId` or `shipmentId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 100,
                        description: 'Number of items returned in the response',
                      }),
                    ),
                    items: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            calculatedEta: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Calculated  ETA for the segment',
                              }),
                            ),
                            calculatedEtd: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Calculated ETD for the segment',
                              }),
                            ),
                            createdAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when this segment created',
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                maxLength: 1000,
                                description: 'Description of the segment',
                              }),
                            ),
                            destination: Type.Optional(
                              Type.String({
                                pattern:
                                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Destination location of this segment',
                              }),
                            ),
                            endedAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when this segment ended',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ maxLength: 50, description: 'Name of the segment' }),
                            ),
                            origin: Type.Optional(
                              Type.String({
                                pattern:
                                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Origin location of this segment',
                              }),
                            ),
                            providedEta: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'User provided ETA for the segment',
                              }),
                            ),
                            providedEtd: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'User provided ETD for the segment',
                              }),
                            ),
                            segmentId: Type.Optional(
                              Type.String({
                                pattern:
                                  '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Segment ID',
                              }),
                            ),
                            shipmentId: Type.Optional(
                              Type.String({
                                pattern:
                                  '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                                description: 'Shipment ID',
                              }),
                            ),
                            startedAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp indicating when this segment started',
                              }),
                            ),
                            status: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('pending'),
                                  Type.Literal('ongoing'),
                                  Type.Literal('completed'),
                                  Type.Literal('cancelled'),
                                ],
                                { description: 'Status of the segment' },
                              ),
                            ),
                            trackingId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                              }),
                            ),
                            transportMode: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('car'),
                                  Type.Literal('truck'),
                                  Type.Literal('sea'),
                                  Type.Literal('air'),
                                  Type.Literal('undefined'),
                                ],
                                { description: 'Transport mode of the segment' },
                              ),
                            ),
                          },
                          { description: 'Segment details with shipmentId' },
                        ),
                      ),
                    ),
                    limit: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 100,
                        description: 'Maximum number of items as specified in request',
                      }),
                    ),
                    nextPageToken: Type.Optional(
                      Type.String({ description: 'Token to fetch the next page (if exists)' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success.\n\nThe segment information was returned\n',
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
      summary: 'Gets segments assigned to a device',
      tags: ['Shipments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          trackingId: Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageToken: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('ongoing'),
              Type.Literal('completed'),
              Type.Literal('cancelled'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
