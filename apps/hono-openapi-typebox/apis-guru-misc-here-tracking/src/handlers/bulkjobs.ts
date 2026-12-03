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

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
    describeRoute({
      description:
        'Gets the bulk upload job IDs for a project. The jobs and their results are available for one week.\n',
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
                            jobId: Type.String({
                              pattern:
                                '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                              description: 'Bulk upload job ID',
                            }),
                            status: Type.Union(
                              [
                                Type.Literal('pending'),
                                Type.Literal('ongoing'),
                                Type.Literal('completed'),
                                Type.Literal('failed'),
                                Type.Literal('cancelled'),
                                Type.Literal('acknowledged'),
                              ],
                              { description: 'Status of the bulk upload.' },
                            ),
                            type: Type.Optional(
                              Type.Union([Type.Literal('create'), Type.Literal('delete')], {
                                description: 'Type of bulk job (either `create` or `delete`)',
                              }),
                            ),
                          },
                          { additionalProperties: false },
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
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Success\n',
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
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets the bulk upload job IDs for a project',
      tags: ['Bulk jobs'],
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
          type: Type.Optional(
            Type.Union([Type.Literal('create'), Type.Literal('delete')], {
              description: 'Type of bulk job (either `create` or `delete`)',
            }),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('pending'),
                  Type.Literal('ongoing'),
                  Type.Literal('completed'),
                  Type.Literal('failed'),
                  Type.Literal('cancelled'),
                  Type.Literal('acknowledged'),
                ],
                { description: 'Status of the bulk upload.' },
              ),
              Type.Array(
                Type.Union(
                  [
                    Type.Literal('pending'),
                    Type.Literal('ongoing'),
                    Type.Literal('completed'),
                    Type.Literal('failed'),
                    Type.Literal('cancelled'),
                    Type.Literal('acknowledged'),
                  ],
                  { description: 'Status of the bulk upload.' },
                ),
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
    '/bulkjobs/v4/deviceUploads',
    describeRoute({
      description: 'Starts bulk upload process\n',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      jobId: Type.String({
                        pattern:
                          '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                        description: 'Bulk upload job ID',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Accepted\n\nThe bulk upload job has been started successfully.\n',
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
        '412': {
          content: {
            'application/json': {
              example: {
                code: 412,
                details: { hereErrorCode: 412306 },
                error: 'Precondition Failed',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The server does not meet one of the preconditions that the requester put on the request.',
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
            'Precondition Failed\n\nThe server does not meet one of the preconditions that the requester put on the request.\n',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Starts bulk upload',
      tags: ['Bulk jobs'],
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
          fileName: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'The name of the upload file.',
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
          Type.Array(
            Type.Union([
              Type.Object(
                {
                  areaBased: Type.Optional(
                    Type.Boolean({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                      default: false,
                    }),
                  ),
                  distanceM: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  geofences: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                      maxItems: 10,
                      description: 'Geofence IDs to be associated with the device',
                    }),
                  ),
                  name: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Type.Optional(
                    Type.Array(
                      Type.String({
                        format: 'uuid',
                        description: 'An ID of a rule or a sensor rule',
                      }),
                      {
                        maxItems: 10,
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      },
                    ),
                  ),
                  sampleMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Type.Optional(
                    Type.Array(
                      Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                      { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                    ),
                  ),
                  type: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 50,
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  areaBased: Type.Optional(
                    Type.Boolean({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                      default: false,
                    }),
                  ),
                  deviceId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Device ID of a provisioned device',
                  }),
                  distanceM: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  geofences: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                      maxItems: 10,
                      description: 'Geofence IDs to be associated with the device',
                    }),
                  ),
                  name: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Type.Optional(
                    Type.Array(
                      Type.String({
                        format: 'uuid',
                        description: 'An ID of a rule or a sensor rule',
                      }),
                      {
                        maxItems: 10,
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      },
                    ),
                  ),
                  sampleMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Type.Optional(
                    Type.Array(
                      Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                      { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                    ),
                  ),
                  type: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 50,
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  areaBased: Type.Optional(
                    Type.Boolean({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                      default: false,
                    }),
                  ),
                  distanceM: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  externalId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                  geofences: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                      maxItems: 10,
                      description: 'Geofence IDs to be associated with the device',
                    }),
                  ),
                  name: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Type.Optional(
                    Type.Array(
                      Type.String({
                        format: 'uuid',
                        description: 'An ID of a rule or a sensor rule',
                      }),
                      {
                        maxItems: 10,
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      },
                    ),
                  ),
                  sampleMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Type.Optional(
                    Type.Array(
                      Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                      { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                    ),
                  ),
                  type: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 50,
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  areaBased: Type.Optional(
                    Type.Boolean({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                      default: false,
                    }),
                  ),
                  connectorId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Identifier of the connector.',
                  }),
                  distanceM: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  externalDeviceId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Identifier of the device on the external cloud.',
                  }),
                  geofences: Type.Optional(
                    Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
                      maxItems: 10,
                      description: 'Geofence IDs to be associated with the device',
                    }),
                  ),
                  name: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Type.Optional(
                    Type.Array(
                      Type.String({
                        format: 'uuid',
                        description: 'An ID of a rule or a sensor rule',
                      }),
                      {
                        maxItems: 10,
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      },
                    ),
                  ),
                  sampleMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Type.Optional(
                    Type.Number({
                      minimum: 0,
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Type.Optional(
                    Type.Array(
                      Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
                      { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
                    ),
                  ),
                  type: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 50,
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          Type.Array(
            Type.Union([
              Type.Object(
                {
                  trackingId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking.',
                  }),
                  unclaimOnly: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                      default: false,
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  externalId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                  unclaimOnly: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                      default: false,
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  connectorId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Identifier of the connector.',
                  }),
                  externalDeviceId: Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Identifier of the device on the external cloud.',
                  }),
                  removeFromConnectorOnly: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                      default: false,
                    }),
                  ),
                  unclaimOnly: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                      default: false,
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    describeRoute({
      description:
        'Updates bulk upload status. In case current status is pending or ongoing, user can perform action `cancel`,\nwhich cancels the bulk upload processes of the job that are still in the pending state.\nIn case current status is completed, failed or cancelled, user can perform action `acknowledged`\nwhich can be used to mark the job acknowledged.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('pending'),
                            Type.Literal('ongoing'),
                            Type.Literal('completed'),
                            Type.Literal('failed'),
                            Type.Literal('cancelled'),
                            Type.Literal('acknowledged'),
                          ],
                          { description: 'Status of the bulk upload.' },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Successful\n',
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
        '412': {
          content: {
            'application/json': {
              example: {
                code: 412,
                details: { hereErrorCode: 412306 },
                error: 'Precondition Failed',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The server does not meet one of the preconditions that the requester put on the request.',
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
            'Precondition Failed\n\nThe server does not meet one of the preconditions that the requester put on the request.\n',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates bulk upload job status',
      tags: ['Bulk jobs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobId: Type.String({
            pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Bulk upload job ID',
          }),
        }),
      ),
    ),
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
        Type.Object(
          { action: Type.Union([Type.Literal('cancel'), Type.Literal('acknowledge')]) },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    describeRoute({
      description: 'Gets bulk upload results\n',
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
                            connectorId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Identifier of the connector.',
                              }),
                            ),
                            deviceId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Device ID of a provisioned device',
                              }),
                            ),
                            deviceSecret: Type.Optional(
                              Type.String({
                                description:
                                  'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                              }),
                            ),
                            errors: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    code: Type.Optional(
                                      Type.Integer({ description: 'Error code' }),
                                    ),
                                    details: Type.Optional(
                                      Type.String({ description: 'Error details' }),
                                    ),
                                    message: Type.Optional(
                                      Type.String({ description: 'Error description' }),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            ),
                            externalDeviceId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Identifier of the device on the external cloud.',
                              }),
                            ),
                            externalId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'Virtual device external ID, only present when the device is virtual',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'The name of the device. Must be unique within a project.',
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
                          },
                          { additionalProperties: false },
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
                      status: Type.Union(
                        [
                          Type.Literal('pending'),
                          Type.Literal('ongoing'),
                          Type.Literal('completed'),
                          Type.Literal('failed'),
                          Type.Literal('cancelled'),
                          Type.Literal('acknowledged'),
                        ],
                        { description: 'Status of the bulk upload.' },
                      ),
                      type: Type.Optional(
                        Type.Union([Type.Literal('create'), Type.Literal('delete')], {
                          description: 'Type of bulk job (either `create` or `delete`)',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Successful\n',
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
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets bulk upload results',
      tags: ['Bulk jobs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobId: Type.String({
            pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Bulk upload job ID',
          }),
        }),
      ),
    ),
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
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    describeRoute({
      description: 'Gets bulk upload status and progress\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      failed: Type.Integer({
                        description:
                          'The number of devices for which all planned upload operations failed.',
                      }),
                      fileName: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 50,
                          description: 'The name of the upload file.',
                        }),
                      ),
                      partiallySucceeded: Type.Integer({
                        description:
                          'The number of devices for which some upload operations succeeded.',
                      }),
                      pending: Type.Integer({
                        description:
                          'The number of devices that are still waiting upload operations to be done.',
                      }),
                      progress: Type.Number({
                        minimum: 0,
                        maximum: 100,
                        description:
                          'The percentage of the job that was completed at the time of the request.',
                      }),
                      status: Type.Union(
                        [
                          Type.Literal('pending'),
                          Type.Literal('ongoing'),
                          Type.Literal('completed'),
                          Type.Literal('failed'),
                          Type.Literal('cancelled'),
                          Type.Literal('acknowledged'),
                        ],
                        { description: 'Status of the bulk upload.' },
                      ),
                      succeeded: Type.Integer({
                        description:
                          'The number of devices for which all planned upload operations succeeded.',
                      }),
                      total: Type.Integer({
                        description: 'The total number of devices to be uploaded in this job.',
                      }),
                      type: Type.Optional(
                        Type.Union([Type.Literal('create'), Type.Literal('delete')], {
                          description: 'Type of bulk job (either `create` or `delete`)',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Successful\n',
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
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets bulk upload status',
      tags: ['Bulk jobs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobId: Type.String({
            pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Bulk upload job ID',
          }),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/health',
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
      tags: ['Bulk jobs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/version',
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
      tags: ['Bulk jobs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
