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

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
    describeRoute({
      description: 'Gets all sensor rules definitions.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                data: [
                  {
                    id: 'f4c26630-5d26-4cd1-a57e-g7834e72cb99',
                    range: { begin: -20, end: 30 },
                    type: 'temperature',
                  },
                  {
                    id: 'j7c24430-5f26-4kd1-c58e-g7126e72ab33',
                    range: { begin: 30, end: 80 },
                    type: 'pressure',
                  },
                ],
                pageToken: '024ggjjea253d79fc',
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
                            Type.Object(
                              {
                                description: Type.Optional(Type.String()),
                                id: Type.String({
                                  format: 'uuid',
                                  description: 'Must be a valid UUIDv4.\n',
                                }),
                                name: Type.Optional(Type.String()),
                                range: Type.Optional(
                                  Type.Object({
                                    begin: Type.Number({
                                      description: 'The lower threshold value.',
                                    }),
                                    end: Type.Number({ description: 'The upper threshold value.' }),
                                  }),
                                ),
                                threshold: Type.Optional(
                                  Type.Object({
                                    value: Type.Number({ description: 'Threshold value' }),
                                  }),
                                ),
                                type: Type.Union(
                                  [
                                    Type.Literal('attach'),
                                    Type.Literal('battery'),
                                    Type.Literal('humidity'),
                                    Type.Literal('pressure'),
                                    Type.Literal('tamper'),
                                    Type.Literal('temperature'),
                                    Type.Literal('acceleration'),
                                  ],
                                  { description: 'The sensor type.' },
                                ),
                              },
                              { description: 'Response body contains a single sensor rule object' },
                            ),
                          ),
                        ),
                      }),
                    ],
                    {
                      description:
                        'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
                    },
                  ),
                ),
              ),
            },
          },
          description:
            'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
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
      summary: 'Gets all sensor rules',
      tags: ['Sensors'],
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
  .post(
    '/sensors/v3',
    describeRoute({
      description:
        'Creates a sensor rule of the specified rule type.\nAfter the sensor rule has been created, it needs to be associated to a device to get activated.\n\nFor a sensor rule of the battery, humidity, pressure and temperature type, a `range` parameter needs \nto be specified, defining both upper and lower thresholds for the sensor readings. \nWhen the device ingests data, the reported sensor reading is compared to the defined range \nand in case in or out of range transition has taken place, an event gets triggered.\n\nFor a sensor rule of the acceleration type, a `threshold` parameter needs \nto be specified, defining the acceleration threshold value.\nEvery time the device reports its accelerometer sensor reading being above the threshold, \nan event gets triggered.\n\nFor a sensor rule of the attach and tamper types, no additional parameters\nneed to be specified.\nThe attach sensor detects whether the device is attached to some object (for example to an \nasset).\nThe tamper sensor detects whether the device cover is open or closed. When the cover is open,\nthe device is considered to be tampered with.\nEvery time the device reports getting attached, detached, tampered with or left with the \ncover closed (that is, not tampered with), an event gets triggered.\n\nWhen a sensor rule has been successfully created, the response body will contain the created rule ID.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                    message: Type.Optional(
                      Type.String({
                        description: 'Set to `created` if the sensor rule creation was successful.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Created\n\nThe sensor rule was successfully created.\n',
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
      summary: 'Creates a sensor rule',
      tags: ['Sensors'],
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
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A minimum battery sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('battery', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A minimum humidity sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('humidity', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: 300,
                    maximum: 1500,
                    description:
                      'A minimum pressure sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: 300,
                    maximum: 1500,
                    description:
                      'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('pressure', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: -70,
                    maximum: 100,
                    description:
                      'A minimum temperature sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: -70,
                    maximum: 100,
                    description:
                      'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('temperature', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              type: Type.Union([Type.Literal('attach'), Type.Literal('tamper')], {
                description: 'The sensor type.',
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              threshold: Type.Object(
                {
                  value: Type.Number({
                    minimum: 2,
                    maximum: 100,
                    description: 'An acceleration sensor alarm threshold value.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('acceleration', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3',
    describeRoute({
      description:
        'Deletes all sensor rules of a project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nAll sensor rules were successfully deleted.\n',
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
      summary: 'Deletes all sensor rules',
      tags: ['Sensors'],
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
    '/sensors/v3/health',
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
      tags: ['Sensors'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sensors/v3/version',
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
      tags: ['Sensors'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sensors/v3/:sensorRuleId',
    describeRoute({
      description: 'Gets details of a single sensor rule identified by the `sensorRuleId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                id: 'f4c26630-5d26-4cd1-a57e-g7834e72cb99',
                range: { begin: -20, end: 30 },
                type: 'temperature',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Optional(Type.String()),
                      id: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                      name: Type.Optional(Type.String()),
                      range: Type.Optional(
                        Type.Object({
                          begin: Type.Number({ description: 'The lower threshold value.' }),
                          end: Type.Number({ description: 'The upper threshold value.' }),
                        }),
                      ),
                      threshold: Type.Optional(
                        Type.Object({ value: Type.Number({ description: 'Threshold value' }) }),
                      ),
                      type: Type.Union(
                        [
                          Type.Literal('attach'),
                          Type.Literal('battery'),
                          Type.Literal('humidity'),
                          Type.Literal('pressure'),
                          Type.Literal('tamper'),
                          Type.Literal('temperature'),
                          Type.Literal('acceleration'),
                        ],
                        { description: 'The sensor type.' },
                      ),
                    },
                    { description: 'Response body contains a single sensor rule object' },
                  ),
                ),
              ),
            },
          },
          description: 'Response body contains a single sensor rule object.\n',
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
                message: 'The sensor rule ID was not found.',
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
          description: 'The sensor rule ID was not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a single sensor rule',
      tags: ['Sensors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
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
    '/sensors/v3/:sensorRuleId',
    describeRoute({
      description:
        'Updates the sensor rule `sensorRuleId` name, description and range or threshold.\nThe sensor rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\nIf the sensor rule has been updated successfully, the response will contain the updated rule details.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      message: Type.Optional(
                        Type.String({
                          description:
                            'The message text is "updated" if the sensor rule update was successful.',
                        }),
                      ),
                    }),
                    Type.Object(
                      {
                        description: Type.Optional(Type.String()),
                        id: Type.String({
                          format: 'uuid',
                          description: 'Must be a valid UUIDv4.\n',
                        }),
                        name: Type.Optional(Type.String()),
                        range: Type.Optional(
                          Type.Object({
                            begin: Type.Number({ description: 'The lower threshold value.' }),
                            end: Type.Number({ description: 'The upper threshold value.' }),
                          }),
                        ),
                        threshold: Type.Optional(
                          Type.Object({ value: Type.Number({ description: 'Threshold value' }) }),
                        ),
                        type: Type.Union(
                          [
                            Type.Literal('attach'),
                            Type.Literal('battery'),
                            Type.Literal('humidity'),
                            Type.Literal('pressure'),
                            Type.Literal('tamper'),
                            Type.Literal('temperature'),
                            Type.Literal('acceleration'),
                          ],
                          { description: 'The sensor type.' },
                        ),
                      },
                      { description: 'Response body contains a single sensor rule object' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'Successful\n\nThe sensor rule was updated.\n',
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
                message: 'The sensor rule ID was not found.',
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
          description: 'The sensor rule ID was not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a single sensor rule',
      tags: ['Sensors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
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
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A minimum battery sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('battery', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A minimum humidity sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description:
                      'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('humidity', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: 300,
                    maximum: 1500,
                    description:
                      'A minimum pressure sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: 300,
                    maximum: 1500,
                    description:
                      'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('pressure', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              range: Type.Object(
                {
                  begin: Type.Number({
                    minimum: -70,
                    maximum: 100,
                    description:
                      'A minimum temperature sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Type.Number({
                    minimum: -70,
                    maximum: 100,
                    description:
                      'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('temperature', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              type: Type.Union([Type.Literal('attach'), Type.Literal('tamper')], {
                description: 'The sensor type.',
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
              threshold: Type.Object(
                {
                  value: Type.Number({
                    minimum: 2,
                    maximum: 100,
                    description: 'An acceleration sensor alarm threshold value.',
                  }),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('acceleration', { description: 'The sensor type.' }),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    describeRoute({
      description: 'Deletes a sensor rule identified by the `sensorRuleId`.\n',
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
                message: 'The sensor rule ID was not found.',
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
          description: 'The sensor rule ID was not found',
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
      summary: 'Deletes a sensor rule',
      tags: ['Sensors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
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
