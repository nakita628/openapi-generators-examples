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

export const c2cHandler = new Hono()
  .post(
    '/c2c/v4/callback',
    describeRoute({
      description:
        'External clouds can call this endpoint through their callback mechanism\nto report device updates. The format of the payload is driver specific.\n',
      responses: {
        '204': { description: 'Successful' },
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
        '501': {
          content: {
            'application/json': {
              example: {
                code: 501,
                details: { hereErrorCode: 501306 },
                error: 'Not Implemented',
                id: '78fa16ca-6702-4cc7-90dd-29f60a6528d6',
                message: 'This feature is not yet available.',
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
          description: 'Not Implemented\n\nThis feature is not yet available.\n',
        },
      },
      summary: 'Receives external device update reports',
      tags: ['C2C'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ apiKey: Type.String({ minLength: 1, maxLength: 100 }) })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors',
    describeRoute({
      description: 'Gets a list of cloud-to-cloud connectors for the project `projectId`.\n',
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
                        Type.Intersect([
                          Type.Object({
                            connectorId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Identifier of the connector.',
                              }),
                            ),
                            projectId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                              }),
                            ),
                          }),
                          Type.Object(
                            {
                              description: Type.Optional(
                                Type.String({
                                  maxLength: 200,
                                  description: 'Brief description of the connector.',
                                }),
                              ),
                              driverId: Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'Identifier of the driver to be used with this connector.',
                              }),
                              enabled: Type.Boolean({
                                description:
                                  'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                              }),
                              externalCloudInfo: Type.Object(
                                {},
                                {
                                  description:
                                    "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                                },
                              ),
                              name: Type.String({
                                minLength: 1,
                                maxLength: 100,
                                description: 'Name of the connector.',
                              }),
                              refreshIntervalS: Type.Optional(
                                Type.Integer({
                                  minimum: 60,
                                  description:
                                    "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                                }),
                              ),
                            },
                            {
                              examples: [
                                {
                                  driverId: 'my-driver-1-id',
                                  enabled: true,
                                  externalCloudInfo: {
                                    extAppId: 'ext-app-id',
                                    extUserId: 'ext-user-id',
                                    extUserPassword: 'ext-user-password',
                                  },
                                  name: 'driver-name',
                                  refreshIntervalS: 3600,
                                },
                              ],
                            },
                          ),
                          Type.Object({
                            lastExecTs: Type.Optional(
                              Type.String({
                                maxLength: 50,
                                description: 'Timestamp of the last connection execution.',
                              }),
                            ),
                          }),
                          Type.Object({
                            totalAddedDevices: Type.Integer({
                              minimum: 0,
                              description: 'Number of external devices added to the connector.',
                            }),
                          }),
                          Type.Object({
                            createdAt: Type.String({
                              format: 'date-time',
                              description: 'Timestamp of the connector creation.',
                            }),
                          }),
                        ]),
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
          description: 'Successful',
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
      summary: 'Gets a list of connectors',
      tags: ['C2C'],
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
    '/c2c/v4/connectors',
    describeRoute({
      description:
        'Registers a cloud-to-cloud connector between the HERE Tracking project `projectId`\nand an external cloud using the cloud-to-cloud driver `driverId`\nand the external cloud access credentials.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Identifier of the connector.' }),
                ),
              ),
            },
          },
          description: 'Successful',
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
      summary: 'Creates a connector',
      tags: ['C2C'],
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
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 200, description: 'Brief description of the connector.' }),
            ),
            driverId: Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the driver to be used with this connector.',
            }),
            enabled: Type.Boolean({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
            externalCloudInfo: Type.Object(
              {},
              {
                description:
                  "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
              },
            ),
            name: Type.String({
              minLength: 1,
              maxLength: 100,
              description: 'Name of the connector.',
            }),
            refreshIntervalS: Type.Optional(
              Type.Integer({
                minimum: 60,
                description:
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              }),
            ),
          },
          {
            additionalProperties: false,
            examples: [
              {
                driverId: 'my-driver-1-id',
                enabled: true,
                externalCloudInfo: {
                  extAppId: 'ext-app-id',
                  extUserId: 'ext-user-id',
                  extUserPassword: 'ext-user-password',
                },
                name: 'driver-name',
                refreshIntervalS: 3600,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/ext-devices/:externalDeviceId',
    describeRoute({
      description: 'Gets identifiers for connectors to which an external device belongs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      items: Type.Array(
                        Type.Object(
                          {
                            connectorId: Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Identifier of the connector.',
                            }),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Successful',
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
      summary: 'Gets connector identifiers for an external device',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }) }),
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
    '/c2c/v4/connectors/:connectorId',
    describeRoute({
      description: 'Gets connector info for the connector `connectorId`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      connectorId: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 50,
                          description: 'Identifier of the connector.',
                        }),
                      ),
                      projectId: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 50,
                          description:
                            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                        }),
                      ),
                    }),
                    Type.Object(
                      {
                        description: Type.Optional(
                          Type.String({
                            maxLength: 200,
                            description: 'Brief description of the connector.',
                          }),
                        ),
                        driverId: Type.String({
                          minLength: 1,
                          maxLength: 50,
                          description: 'Identifier of the driver to be used with this connector.',
                        }),
                        enabled: Type.Boolean({
                          description:
                            'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                        }),
                        externalCloudInfo: Type.Object(
                          {},
                          {
                            description:
                              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                          },
                        ),
                        name: Type.String({
                          minLength: 1,
                          maxLength: 100,
                          description: 'Name of the connector.',
                        }),
                        refreshIntervalS: Type.Optional(
                          Type.Integer({
                            minimum: 60,
                            description:
                              "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                          }),
                        ),
                      },
                      {
                        examples: [
                          {
                            driverId: 'my-driver-1-id',
                            enabled: true,
                            externalCloudInfo: {
                              extAppId: 'ext-app-id',
                              extUserId: 'ext-user-id',
                              extUserPassword: 'ext-user-password',
                            },
                            name: 'driver-name',
                            refreshIntervalS: 3600,
                          },
                        ],
                      },
                    ),
                    Type.Object({
                      lastExecTs: Type.Optional(
                        Type.String({
                          maxLength: 50,
                          description: 'Timestamp of the last connection execution.',
                        }),
                      ),
                    }),
                    Type.Object({
                      totalAddedDevices: Type.Integer({
                        minimum: 0,
                        description: 'Number of external devices added to the connector.',
                      }),
                    }),
                    Type.Object({
                      createdAt: Type.String({
                        format: 'date-time',
                        description: 'Timestamp of the connector creation.',
                      }),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Successful',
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
      summary: 'Gets a connector info',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/c2c/v4/connectors/:connectorId',
    describeRoute({
      description: 'Updates the connector `connectorId` info.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({}, { description: 'Identifier of the connector.' }),
                ),
              ),
            },
          },
          description: 'Successful',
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
      summary: 'Updates a connector info',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 200, description: 'Brief description of the connector.' }),
            ),
            driverId: Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the driver to be used with this connector.',
            }),
            enabled: Type.Boolean({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
            externalCloudInfo: Type.Object(
              {},
              {
                description:
                  "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
              },
            ),
            name: Type.String({
              minLength: 1,
              maxLength: 100,
              description: 'Name of the connector.',
            }),
            refreshIntervalS: Type.Optional(
              Type.Integer({
                minimum: 60,
                description:
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              }),
            ),
          },
          {
            additionalProperties: false,
            examples: [
              {
                driverId: 'my-driver-1-id',
                enabled: true,
                externalCloudInfo: {
                  extAppId: 'ext-app-id',
                  extUserId: 'ext-user-id',
                  extUserPassword: 'ext-user-password',
                },
                name: 'driver-name',
                refreshIntervalS: 3600,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId',
    describeRoute({
      description: 'Deletes the connector `connectorId`.',
      responses: {
        '204': { description: 'Successful' },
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
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes a connector',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deleteDevices: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/:connectorId/ext-devices',
    describeRoute({
      description: 'Gets all external devices under the connector `connectorId`.',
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
                            enabled: Type.Boolean({
                              description:
                                'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
                            }),
                            externalDeviceId: Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Identifier of the device on the external cloud.',
                            }),
                            externalDeviceInfo: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Other extra information related to the external device or shipment ID.',
                                },
                              ),
                            ),
                            info: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
                                },
                              ),
                            ),
                            localDeviceId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Device id in TC. Either trackingId or shipmentId.',
                              }),
                            ),
                            provisioning: Type.Union(
                              [
                                Type.Literal('provisioning'),
                                Type.Literal('provisioned'),
                                Type.Literal('failed'),
                              ],
                              {
                                description:
                                  'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
                              },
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
          description: 'Successful',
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
      summary: 'Gets all external devices under a connector',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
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
    '/c2c/v4/connectors/:connectorId/ext-devices',
    describeRoute({
      description: 'Adds external devices to the connector `connectorId`.',
      responses: {
        '204': { description: 'Successful' },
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
      summary: 'Adds external devices to a connector',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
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
        Type.Array(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
                }),
              ),
              externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }),
              externalDeviceInfo: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'Other extra information related to the external device or shipment ID.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
          { minItems: 1, maxItems: 100 },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices-batch',
    describeRoute({
      description: 'Removes a batch of external devices from the connector `connectorId`.',
      responses: {
        '204': { description: 'Successful' },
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
      summary: 'Removes a batch of external devices from a connector',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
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
        Type.Object({
          externalDeviceIds: Type.Optional(
            Type.Array(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'Identifier of the device on the external cloud.',
              }),
              { minItems: 1, maxItems: 100 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices/:externalDeviceId',
    describeRoute({
      description:
        'Removes the external device `externalDeviceId` from the connector `connectorId`.',
      responses: {
        '204': { description: 'Successful' },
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
      summary: 'Removes an external device from a connector',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          connectorId: Type.String({ minLength: 1, maxLength: 50 }),
          externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }),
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
    '/c2c/v4/drivers',
    describeRoute({
      description: 'Gets all cloud-to-cloud drivers that a user is authorized to use.',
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
                            autoProvisionCallbackDevices: Type.Optional(
                              Type.Boolean({
                                description:
                                  'If true, it indicates that this one is a self-provisioning callback driver.',
                              }),
                            ),
                            driverId: Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Identifier of the driver.',
                            }),
                            driverSyncMethod: Type.Union(
                              [Type.Literal('push'), Type.Literal('pull'), Type.Literal('none')],
                              { description: 'Driver synchronization method' },
                            ),
                            driverType: Type.Union(
                              [
                                Type.Literal('tracker-device'),
                                Type.Literal('transporter'),
                                Type.Literal('internal'),
                              ],
                              { description: 'Driver type.' },
                            ),
                            externalCloudInfoSchema: Type.Array(
                              Type.Object({
                                hidden: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether cloud info parameter is hidden.',
                                  }),
                                ),
                                key: Type.String({
                                  maxLength: 100,
                                  description: 'Key of external cloud info parameter.',
                                }),
                                label: Type.String({
                                  description: 'Label of external cloud info parameter.',
                                }),
                              }),
                            ),
                            provider: Type.String({
                              description:
                                'Name/description of the external cloud that the driver represents.\n',
                            }),
                            strategy: Type.Object({
                              managerId: Type.Optional(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description: 'Identifier of the manager.',
                                }),
                              ),
                              name: Type.Optional(Type.String({ description: 'A strategy name' })),
                            }),
                            version: Type.Integer({ description: 'Version number of the driver.' }),
                          },
                          {
                            additionalProperties: false,
                            examples: [
                              {
                                autoProvisionCallbackDevices: true,
                                driverId: 'my-driver-1-id',
                                driverSyncMethod: 'pull',
                                driverType: 'internal',
                                externalCloudInfoSchema: [{}],
                                provider: 'External Cloud 1',
                                strategy: { managerId: 'my-manager-1-id', name: 'my-manager-1' },
                                version: 0,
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
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Successful',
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
      summary: 'Gets a list of drivers',
      tags: ['C2C'],
    }),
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
    '/c2c/v4/drivers/:driverId/verify',
    describeRoute({
      description:
        'External cloud credentials to be validated for structure and fields provided.\nVerify external cloud authentication status.\n',
      responses: {
        '200': { description: 'Successful' },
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
        '501': {
          content: {
            'application/json': {
              example: {
                code: 501,
                details: { hereErrorCode: 501306 },
                error: 'Not Implemented',
                id: '78fa16ca-6702-4cc7-90dd-29f60a6528d6',
                message: 'This feature is not yet available.',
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
          description: 'Not Implemented\n\nThis feature is not yet available.\n',
        },
      },
      summary: 'Validate and verify external cloud credentials for driver',
      tags: ['C2C'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          driverId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the driver.',
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          {
            description:
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/health',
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
      tags: ['C2C'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/version',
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
      tags: ['C2C'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
