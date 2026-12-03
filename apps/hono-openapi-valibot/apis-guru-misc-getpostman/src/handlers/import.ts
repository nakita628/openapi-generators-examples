import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    collections: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                          ),
                          name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                          uid: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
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
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        details: v.partial(
                          v.object({
                            param: v.pipe(v.string(), v.metadata({ examples: ['type'] })),
                          }),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'The request body is missing a value for the type parameter. Check your request and try again.',
                            ],
                          }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['paramMissingError'] })),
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
                v.partial(
                  v.object({
                    collections: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                          ),
                          name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                          uid: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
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
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        details: v.partial(
                          v.object({
                            param: v.pipe(v.string(), v.metadata({ examples: ['type'] })),
                          }),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'The request body is missing a value for the type parameter. Check your request and try again.',
                            ],
                          }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['paramMissingError'] })),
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
      v.partial(
        v.object({
          input: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  license: v.partial(
                    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['MIT'] })) }),
                  ),
                  title: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                  version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
                }),
              ),
              openapi: v.pipe(v.string(), v.metadata({ examples: ['3.0.0'] })),
              paths: v.partial(
                v.object({
                  '/pets': v.partial(
                    v.object({
                      get: v.partial(
                        v.object({
                          operationId: v.pipe(v.string(), v.metadata({ examples: ['listPets'] })),
                          parameters: v.array(
                            v.partial(
                              v.object({
                                description: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['limit'] }),
                                ),
                                in: v.pipe(v.string(), v.metadata({ examples: ['query'] })),
                                name: v.pipe(v.string(), v.metadata({ examples: ['limit'] })),
                                required: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                schema: v.partial(
                                  v.object({
                                    format: v.pipe(v.string(), v.metadata({ examples: ['int32'] })),
                                    type: v.pipe(v.string(), v.metadata({ examples: ['integer'] })),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          responses: v.partial(
                            v.object({
                              default: v.partial(
                                v.object({
                                  content: v.partial(
                                    v.object({
                                      'application/json': v.partial(
                                        v.object({
                                          schema: v.partial(
                                            v.object({
                                              properties: v.partial(
                                                v.object({
                                                  code: v.partial(
                                                    v.object({
                                                      format: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['int32'] }),
                                                      ),
                                                      type: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['integer'] }),
                                                      ),
                                                    }),
                                                  ),
                                                  message: v.partial(
                                                    v.object({
                                                      type: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['string'] }),
                                                      ),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                              required: v.array(
                                                v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: ['code'] }),
                                                ),
                                              ),
                                            }),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['unexpected error'] }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          summary: v.pipe(v.string(), v.metadata({ examples: ['List all pets'] })),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              servers: v.array(
                v.partial(
                  v.object({
                    url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['http://petstore.swagger.io/v1'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['json'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
