import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    collections: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['b31be584-1b1e-4444-b581-761edf88fe77'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
                          ),
                          uid: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        details: Schema.optionalKey(
                          Schema.Struct({
                            param: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['type'] }),
                            ),
                          }),
                        ),
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'The request body is missing a value for the type parameter. Check your request and try again.',
                            ],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['paramMissingError'] }),
                        ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    collections: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['b31be584-1b1e-4444-b581-761edf88fe77'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
                          ),
                          uid: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        details: Schema.optionalKey(
                          Schema.Struct({
                            param: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['type'] }),
                            ),
                          }),
                        ),
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'The request body is missing a value for the type parameter. Check your request and try again.',
                            ],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['paramMissingError'] }),
                        ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          input: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  license: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['MIT'] }),
                      ),
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] }),
                  ),
                }),
              ),
              openapi: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['3.0.0'] }),
              ),
              paths: Schema.optionalKey(
                Schema.Struct({
                  '/pets': Schema.optionalKey(
                    Schema.Struct({
                      get: Schema.optionalKey(
                        Schema.Struct({
                          operationId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['listPets'] }),
                          ),
                          parameters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                description: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['limit'] }),
                                ),
                                in: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['query'] }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['limit'] }),
                                ),
                                required: Schema.optionalKey(
                                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                                ),
                                schema: Schema.optionalKey(
                                  Schema.Struct({
                                    format: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['int32'] }),
                                    ),
                                    type: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['integer'] }),
                                    ),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          responses: Schema.optionalKey(
                            Schema.Struct({
                              default: Schema.optionalKey(
                                Schema.Struct({
                                  content: Schema.optionalKey(
                                    Schema.Struct({
                                      'application/json': Schema.optionalKey(
                                        Schema.Struct({
                                          schema: Schema.optionalKey(
                                            Schema.Struct({
                                              properties: Schema.optionalKey(
                                                Schema.Struct({
                                                  code: Schema.optionalKey(
                                                    Schema.Struct({
                                                      format: Schema.optionalKey(
                                                        Schema.String.annotate({
                                                          jsonSchemaExamples: ['int32'],
                                                        }),
                                                      ),
                                                      type: Schema.optionalKey(
                                                        Schema.String.annotate({
                                                          jsonSchemaExamples: ['integer'],
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                  message: Schema.optionalKey(
                                                    Schema.Struct({
                                                      type: Schema.optionalKey(
                                                        Schema.String.annotate({
                                                          jsonSchemaExamples: ['string'],
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                              required: Schema.optionalKey(
                                                Schema.Array(
                                                  Schema.String.annotate({
                                                    jsonSchemaExamples: ['code'],
                                                  }),
                                                ),
                                              ),
                                            }),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  description: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['unexpected error'],
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          summary: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['List all pets'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              servers: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['http://petstore.swagger.io/v1'],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['json'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
