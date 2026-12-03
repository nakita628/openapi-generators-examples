import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      count: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'Number of items returned in the response' }),
                      items: Schema.Array(
                        Schema.Struct({
                          ...Schema.Struct({
                            connectorId: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Identifier of the connector.' }),
                            ),
                            projectId: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description:
                                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                              }),
                            ),
                          }).fields,
                          ...Schema.Struct({
                            description: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 200, {
                                  expected: 'a string of at most 200 characters',
                                }),
                              ).annotate({ description: 'Brief description of the connector.' }),
                            ),
                            driverId: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({
                              description:
                                'Identifier of the driver to be used with this connector.',
                            }),
                            enabled: Schema.Boolean.annotate({
                              description:
                                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                            }),
                            externalCloudInfo: Schema.Struct({}).annotate({
                              description:
                                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                            }),
                            name: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 100, {
                                expected: 'a string of at most 100 characters',
                              }),
                            ).annotate({ description: 'Name of the connector.' }),
                            refreshIntervalS: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(60),
                              ).annotate({
                                description:
                                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                              }),
                            ),
                          }).annotate({
                            jsonSchemaExamples: [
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
                          }).fields,
                          ...Schema.Struct({
                            lastExecTs: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description: 'Timestamp of the last connection execution.',
                              }),
                            ),
                          }).fields,
                          ...Schema.Struct({
                            totalAddedDevices: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                            ).annotate({
                              description: 'Number of external devices added to the connector.',
                            }),
                          }).fields,
                          ...Schema.Struct({
                            createdAt: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'Timestamp of the connector creation.' }),
                          }).fields,
                        }),
                      ),
                      limit: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({
                        description: 'Maximum number of items as specified in request',
                      }),
                      nextPageToken: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Token to fetch the next page (if exists)',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['count', 'items', 'limit', 'nextPageToken'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({ description: 'Identifier of the connector.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Brief description of the connector.' }),
            ),
            driverId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Identifier of the driver to be used with this connector.' }),
            enabled: Schema.Boolean.annotate({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
            externalCloudInfo: Schema.Struct({}).annotate({
              description:
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
            }),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'Name of the connector.' }),
            refreshIntervalS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60)).annotate({
                description:
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'driverId',
                  'enabled',
                  'externalCloudInfo',
                  'name',
                  'refreshIntervalS',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            jsonSchemaExamples: [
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
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      items: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            connectorId: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Identifier of the connector.' }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['connectorId'].includes(key)),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['items'].includes(key)),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalDeviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      connectorId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Identifier of the connector.' }),
                      ),
                      projectId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description:
                            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 200, {
                            expected: 'a string of at most 200 characters',
                          }),
                        ).annotate({ description: 'Brief description of the connector.' }),
                      ),
                      driverId: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description: 'Identifier of the driver to be used with this connector.',
                      }),
                      enabled: Schema.Boolean.annotate({
                        description:
                          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                      }),
                      externalCloudInfo: Schema.Struct({}).annotate({
                        description:
                          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                      }),
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ description: 'Name of the connector.' }),
                      refreshIntervalS: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(60),
                        ).annotate({
                          description:
                            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                        }),
                      ),
                    }).annotate({
                      jsonSchemaExamples: [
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
                    }).fields,
                    ...Schema.Struct({
                      lastExecTs: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Timestamp of the last connection execution.' }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      totalAddedDevices: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({
                        description: 'Number of external devices added to the connector.',
                      }),
                    }).fields,
                    ...Schema.Struct({
                      createdAt: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp of the connector creation.' }),
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({ description: 'Identifier of the connector.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Brief description of the connector.' }),
            ),
            driverId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Identifier of the driver to be used with this connector.' }),
            enabled: Schema.Boolean.annotate({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
            externalCloudInfo: Schema.Struct({}).annotate({
              description:
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
            }),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'Name of the connector.' }),
            refreshIntervalS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60)).annotate({
                description:
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'driverId',
                  'enabled',
                  'externalCloudInfo',
                  'name',
                  'refreshIntervalS',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            jsonSchemaExamples: [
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
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleteDevices: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      count: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'Number of items returned in the response' }),
                      items: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            enabled: Schema.Boolean.annotate({
                              description:
                                'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
                            }),
                            externalDeviceId: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({
                              description: 'Identifier of the device on the external cloud.',
                            }),
                            externalDeviceInfo: Schema.optionalKey(
                              Schema.Struct({}).annotate({
                                description:
                                  'Other extra information related to the external device or shipment ID.',
                              }),
                            ),
                            info: Schema.optionalKey(
                              Schema.Struct({}).annotate({
                                description:
                                  "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
                              }),
                            ),
                            localDeviceId: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description: 'Device id in TC. Either trackingId or shipmentId.',
                              }),
                            ),
                            provisioning: Schema.Literals([
                              'provisioning',
                              'provisioned',
                              'failed',
                            ]).annotate({
                              description:
                                'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
                            }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'enabled',
                                'externalDeviceId',
                                'externalDeviceInfo',
                                'info',
                                'localDeviceId',
                                'provisioning',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      limit: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({
                        description: 'Maximum number of items as specified in request',
                      }),
                      nextPageToken: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Token to fetch the next page (if exists)',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['count', 'items', 'limit', 'nextPageToken'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
                }),
              ),
              externalDeviceId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
              externalDeviceInfo: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Other extra information related to the external device or shipment ID.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['enabled', 'externalDeviceId', 'externalDeviceInfo'].includes(key),
              ),
            ),
          ),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalDeviceIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Identifier of the device on the external cloud.' }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          externalDeviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      count: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'Number of items returned in the response' }),
                      items: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            autoProvisionCallbackDevices: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If true, it indicates that this one is a self-provisioning callback driver.',
                              }),
                            ),
                            driverId: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Identifier of the driver.' }),
                            driverSyncMethod: Schema.Literals(['push', 'pull', 'none']).annotate({
                              description: 'Driver synchronization method',
                            }),
                            driverType: Schema.Literals([
                              'tracker-device',
                              'transporter',
                              'internal',
                            ]).annotate({ description: 'Driver type.' }),
                            externalCloudInfoSchema: Schema.Array(
                              Schema.Struct({
                                hidden: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Indicates whether cloud info parameter is hidden.',
                                  }),
                                ),
                                key: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ).annotate({
                                  description: 'Key of external cloud info parameter.',
                                }),
                                label: Schema.String.annotate({
                                  description: 'Label of external cloud info parameter.',
                                }),
                              }),
                            ),
                            provider: Schema.String.annotate({
                              description:
                                'Name/description of the external cloud that the driver represents.\n',
                            }),
                            strategy: Schema.Struct({
                              managerId: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 50, {
                                    expected: 'a string of at most 50 characters',
                                  }),
                                ).annotate({ description: 'Identifier of the manager.' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'A strategy name' }),
                              ),
                            }),
                            version: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Version number of the driver.',
                            }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        )
                          .check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'autoProvisionCallbackDevices',
                                  'driverId',
                                  'driverSyncMethod',
                                  'driverType',
                                  'externalCloudInfoSchema',
                                  'provider',
                                  'strategy',
                                  'version',
                                ].includes(key),
                              ),
                            ),
                          )
                          .annotate({
                            jsonSchemaExamples: [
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
                          }),
                      ),
                      limit: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({
                        description: 'Maximum number of items as specified in request',
                      }),
                      nextPageToken: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Token to fetch the next page (if exists)',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['count', 'items', 'limit', 'nextPageToken'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          driverId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Identifier of the driver.' }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          description:
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Health status' }),
                    ),
                  }).annotate({ jsonSchemaExamples: [{ message: 'healthy' }] }),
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
