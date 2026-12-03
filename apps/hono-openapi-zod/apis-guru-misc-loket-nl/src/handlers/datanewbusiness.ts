import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const datanewbusinessHandler = new Hono()
  .get(
    '/datanewbusiness/functions',
    describeRoute({
      description:
        '__Activity name :__  GetDataNewBusinessFunctions <br/> Get a list of functions known by Data New Business. <br/>\n',
      operationId: 'GetDataNewBusinessFunctions',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
                      z
                        .object({
                          version: z
                            .object({
                              obsoleteDate: z.iso
                                .date()
                                .nullable()
                                .meta({
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                })
                                .exactOptional(),
                              resourceVersion: z.iso
                                .date()
                                .meta({
                                  description: 'The resource version of the object in the response',
                                  examples: ['2018-12-31'],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The version of the resource' }),
                    ),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      }),
                  ),
                  z.object({
                    _embedded: z
                      .array(
                        z.object({
                          functionName: z
                            .string()
                            .meta({
                              description: 'A function name in Dutch\n',
                              examples: ['architect'],
                              readOnly: true,
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
                      z
                        .object({
                          version: z
                            .object({
                              obsoleteDate: z.iso
                                .date()
                                .nullable()
                                .meta({
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                })
                                .exactOptional(),
                              resourceVersion: z.iso
                                .date()
                                .meta({
                                  description: 'The resource version of the object in the response',
                                  examples: ['2018-12-31'],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The version of the resource' }),
                    ),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ _embedded: z.array(z.object({})).exactOptional() }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a list of functions',
      tags: ['Data New Business'],
    }),
    validator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datanewbusiness/token',
    describeRoute({
      description:
        '__Activity name :__ GetDataNewBusinessToken\n\nGet a token for calling the Data New Business (DNB) API.  DNB is a part of Van Spaendonck and with its API, DNB provides users data-based insights such as the salary checker. \n',
      operationId: 'GetDataNewBusinessToken',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      }),
                  ),
                  z.object({
                    content: z
                      .object({
                        dataNewBusinessToken: z
                          .url()
                          .meta({
                            description:
                              'The access token for calling the Data New Business (DNB) API.',
                            examples: [
                              'tKcYuqJtbo7Q0wBzRzDFN6mnDghfJfvMOLMj0mOj9W1EW0wk9k8bWmRLug-AprELWHqHIc9f7Q6rNQQ6U6MNDGvVkxcnZH62FCebdqPhquBUEI1q24eCiqsT3Vn8eC27sX5phOhgHK9_bP2lLnDbqZoo5Li7bKmpS75S0_U7SO_BLyl6p-5jJHV2ZS0XFzjEkwIYkW3rPq41nDmbpuh1kNOyxa1fRbfmGhVJnGmWsQBxPwwypC30wFPUcNHHIBXlrryAXESR5Kal8gOolC5n09FlBFKW2EnCDyC-Wl2I0j95MZTUXwr-5JqiOQNWsILLE0GVW5EPmfvXo7hIRhpi1nl-XyWgHEl6wah9mW0G2sVXnbD0oBfMbFSBXTTcZpsVo3yTJB',
                            ],
                            readOnly: true,
                          })
                          .exactOptional(),
                        expiresIn: z
                          .int32()
                          .meta({
                            description: 'The number of seconds until the token expires.',
                            examples: [3600],
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            ETag: {
              description:
                'The etag for concurrency control. If a PUT is performed this value has to be supplied in the if-match header of the request.\n',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z
                      .object({
                        version: z
                          .object({
                            obsoleteDate: z.iso
                              .date()
                              .nullable()
                              .meta({
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              })
                              .exactOptional(),
                            resourceVersion: z.iso
                              .date()
                              .meta({
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The version of the resource' }),
                    z
                      .object({
                        messages: z
                          .array(
                            z.object({
                              code: z
                                .int32()
                                .meta({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                })
                                .exactOptional(),
                              id: z
                                .uuid()
                                .nullable()
                                .meta({
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                })
                                .exactOptional(),
                              properties: z
                                .array(z.string())
                                .meta({
                                  description: 'An array that can contain additional information',
                                })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      }),
                  ),
                  z.object({ content: z.object({}).exactOptional() }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Authorization has been denied for this request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Data New Business token',
      tags: ['Data New Business'],
    }),
    validator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
