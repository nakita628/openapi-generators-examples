import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const importHandler = new Hono()
  .post(
    '/import/exported',
    describeRoute({
      description:
        'This endpoint allows you to import your exported Postman data.\nFor more information about how you can export your data, refer <a href="https://go.postman.co/me/export">Export your Postman data.</a>\n\nOn successful imports, the response will be an array with Each element contaning `id`, `name` and `uid` of entities created.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
      operationId: 'importExportedData',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Success: Import to a specific workspace with workspace ID passed as a query parameter':
                  {
                    value: {
                      collections: [
                        {
                          id: 'b31be584-1b1e-4444-b581-761edf88fe77',
                          name: 'Swagger Petstore',
                          uid: '2282-b31be584-1b1e-4444-b581-761edf88fe77',
                        },
                      ],
                    },
                  },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    collections: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                          ),
                          name: Type.Optional(Type.String({ examples: ['Swagger Petstore'] })),
                          uid: Type.Optional(
                            Type.String({
                              examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Success: Import to a specific workspace with workspace ID passed as a query parameter',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Error: Param Missing': {
                  value: {
                    error: {
                      details: { param: 'type' },
                      message:
                        'The request body is missing a value for the type parameter. Check your request and try again.',
                      name: 'paramMissingError',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        details: Type.Optional(
                          Type.Object({
                            param: Type.Optional(Type.String({ examples: ['type'] })),
                          }),
                        ),
                        message: Type.Optional(
                          Type.String({
                            examples: [
                              'The request body is missing a value for the type parameter. Check your request and try again.',
                            ],
                          }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['paramMissingError'] })),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Error: Param Missing',
        },
      },
      summary: 'Import exported data',
      tags: ['Import'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/import/openapi',
    describeRoute({
      description:
        'This endpoint allows you to import external API specifications into Postman.\n\nCurrently, this endpoint only supports the <a href="https://github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.2.md">OpenAPI</a> specification, for which the `importType` will be `openapi`.\n\nOn a successful import, the response will be an array with each element contaning `id`, `name` and `uid` of entities created.\n\nSupported `type`s:\n\n- string\n- json\n- file\n\nThe `input` parameter should be defined based on the `type`.\n\n> To import a file, request body must be form-data with `type` param set to `file`.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
      operationId: 'importExternalApiSpecification',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Success: Import to a specific workspace with workspace ID passed as a query parameter':
                  {
                    value: {
                      collections: [
                        {
                          id: 'b31be584-1b1e-4444-b581-761edf88fe77',
                          name: 'Swagger Petstore',
                          uid: '2282-b31be584-1b1e-4444-b581-761edf88fe77',
                        },
                      ],
                    },
                  },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    collections: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                          ),
                          name: Type.Optional(Type.String({ examples: ['Swagger Petstore'] })),
                          uid: Type.Optional(
                            Type.String({
                              examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Success: Import to a specific workspace with workspace ID passed as a query parameter',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Error: Param Missing': {
                  value: {
                    error: {
                      details: { param: 'type' },
                      message:
                        'The request body is missing a value for the type parameter. Check your request and try again.',
                      name: 'paramMissingError',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        details: Type.Optional(
                          Type.Object({
                            param: Type.Optional(Type.String({ examples: ['type'] })),
                          }),
                        ),
                        message: Type.Optional(
                          Type.String({
                            examples: [
                              'The request body is missing a value for the type parameter. Check your request and try again.',
                            ],
                          }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['paramMissingError'] })),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Error: Param Missing',
        },
      },
      summary: 'Import external API specification',
      tags: ['Import'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          input: Type.Optional(
            Type.Object({
              info: Type.Optional(
                Type.Object({
                  license: Type.Optional(
                    Type.Object({ name: Type.Optional(Type.String({ examples: ['MIT'] })) }),
                  ),
                  title: Type.Optional(Type.String({ examples: ['Swagger Petstore'] })),
                  version: Type.Optional(Type.String({ examples: ['1.0.0'] })),
                }),
              ),
              openapi: Type.Optional(Type.String({ examples: ['3.0.0'] })),
              paths: Type.Optional(
                Type.Object({
                  '/pets': Type.Optional(
                    Type.Object({
                      get: Type.Optional(
                        Type.Object({
                          operationId: Type.Optional(Type.String({ examples: ['listPets'] })),
                          parameters: Type.Optional(
                            Type.Array(
                              Type.Object({
                                description: Type.Optional(Type.String({ examples: ['limit'] })),
                                in: Type.Optional(Type.String({ examples: ['query'] })),
                                name: Type.Optional(Type.String({ examples: ['limit'] })),
                                required: Type.Optional(Type.Boolean({ examples: [false] })),
                                schema: Type.Optional(
                                  Type.Object({
                                    format: Type.Optional(Type.String({ examples: ['int32'] })),
                                    type: Type.Optional(Type.String({ examples: ['integer'] })),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          responses: Type.Optional(
                            Type.Object({
                              default: Type.Optional(
                                Type.Object({
                                  content: Type.Optional(
                                    Type.Object({
                                      'application/json': Type.Optional(
                                        Type.Object({
                                          schema: Type.Optional(
                                            Type.Object({
                                              properties: Type.Optional(
                                                Type.Object({
                                                  code: Type.Optional(
                                                    Type.Object({
                                                      format: Type.Optional(
                                                        Type.String({ examples: ['int32'] }),
                                                      ),
                                                      type: Type.Optional(
                                                        Type.String({ examples: ['integer'] }),
                                                      ),
                                                    }),
                                                  ),
                                                  message: Type.Optional(
                                                    Type.Object({
                                                      type: Type.Optional(
                                                        Type.String({ examples: ['string'] }),
                                                      ),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                              required: Type.Optional(
                                                Type.Array(Type.String({ examples: ['code'] })),
                                              ),
                                            }),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  description: Type.Optional(
                                    Type.String({ examples: ['unexpected error'] }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          summary: Type.Optional(Type.String({ examples: ['List all pets'] })),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              servers: Type.Optional(
                Type.Array(
                  Type.Object({
                    url: Type.Optional(
                      Type.String({ examples: ['http://petstore.swagger.io/v1'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          type: Type.Optional(Type.String({ examples: ['json'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
