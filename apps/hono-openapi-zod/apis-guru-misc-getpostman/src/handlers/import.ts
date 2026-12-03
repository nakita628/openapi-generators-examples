import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  collections: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['Swagger Petstore'] })
                          .exactOptional(),
                        uid: z
                          .string()
                          .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      details: z
                        .object({
                          param: z
                            .string()
                            .meta({ examples: ['type'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      message: z
                        .string()
                        .meta({
                          examples: [
                            'The request body is missing a value for the type parameter. Check your request and try again.',
                          ],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['paramMissingError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  collections: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['Swagger Petstore'] })
                          .exactOptional(),
                        uid: z
                          .string()
                          .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      details: z
                        .object({
                          param: z
                            .string()
                            .meta({ examples: ['type'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      message: z
                        .string()
                        .meta({
                          examples: [
                            'The request body is missing a value for the type parameter. Check your request and try again.',
                          ],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['paramMissingError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
      z.object({
        input: z
          .object({
            info: z
              .object({
                license: z
                  .object({
                    name: z
                      .string()
                      .meta({ examples: ['MIT'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ examples: ['Swagger Petstore'] })
                  .exactOptional(),
                version: z
                  .string()
                  .meta({ examples: ['1.0.0'] })
                  .exactOptional(),
              })
              .exactOptional(),
            openapi: z
              .string()
              .meta({ examples: ['3.0.0'] })
              .exactOptional(),
            paths: z
              .object({
                '/pets': z
                  .object({
                    get: z
                      .object({
                        operationId: z
                          .string()
                          .meta({ examples: ['listPets'] })
                          .exactOptional(),
                        parameters: z
                          .array(
                            z.object({
                              description: z
                                .string()
                                .meta({ examples: ['limit'] })
                                .exactOptional(),
                              in: z
                                .string()
                                .meta({ examples: ['query'] })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ examples: ['limit'] })
                                .exactOptional(),
                              required: z
                                .boolean()
                                .meta({ examples: [false] })
                                .exactOptional(),
                              schema: z
                                .object({
                                  format: z
                                    .string()
                                    .meta({ examples: ['int32'] })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({ examples: ['integer'] })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        responses: z
                          .object({
                            default: z
                              .object({
                                content: z
                                  .object({
                                    'application/json': z
                                      .object({
                                        schema: z
                                          .object({
                                            properties: z
                                              .object({
                                                code: z
                                                  .object({
                                                    format: z
                                                      .string()
                                                      .meta({ examples: ['int32'] })
                                                      .exactOptional(),
                                                    type: z
                                                      .string()
                                                      .meta({ examples: ['integer'] })
                                                      .exactOptional(),
                                                  })
                                                  .exactOptional(),
                                                message: z
                                                  .object({
                                                    type: z
                                                      .string()
                                                      .meta({ examples: ['string'] })
                                                      .exactOptional(),
                                                  })
                                                  .exactOptional(),
                                              })
                                              .exactOptional(),
                                            required: z
                                              .array(z.string().meta({ examples: ['code'] }))
                                              .exactOptional(),
                                          })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                description: z
                                  .string()
                                  .meta({ examples: ['unexpected error'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        summary: z
                          .string()
                          .meta({ examples: ['List all pets'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            servers: z
              .array(
                z.object({
                  url: z
                    .string()
                    .meta({ examples: ['http://petstore.swagger.io/v1'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['json'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
