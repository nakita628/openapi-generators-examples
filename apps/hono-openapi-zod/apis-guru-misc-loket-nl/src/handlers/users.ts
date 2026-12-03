import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const usersHandler = new Hono()
  .put(
    '/users/applicationsets/:applicationSetId',
    describeRoute({
      description:
        '__Activity name:__ PutUserApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
      operationId: 'PutUserApplicationSetByApplicationSetId',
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
                        applicationSetType: z
                          .enum(['Products', 'ExportDataTemplate', 'Rights'])
                          .meta({ description: 'The type of the set \n', readOnly: false })
                          .exactOptional(),
                        data: z
                          .string()
                          .meta({
                            description: 'Contains an array of objects in json structure.\n',
                            examples: ['json object'],
                            readOnly: false,
                          })
                          .exactOptional(),
                        id: z
                          .uuid()
                          .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .meta({
                            description: 'The unique identifier of an object (GUID/UUID)',
                            examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                            readOnly: true,
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description: 'Name of the exportset\n',
                            examples: ['Exportset Dienstverband'],
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .nullable()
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
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  content: z.object({}).exactOptional(),
                  messages: z
                    .array(
                      z.object({
                        code: z
                          .int32()
                          .meta({ description: 'Identifying code for the message', examples: [12] })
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
                          .meta({ description: 'An array that can contain additional information' })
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
                }),
              ),
            },
          },
          description: 'Conflict',
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Edit the details of an applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator('param', z.object({ applicationSetId: z.uuid() })),
    validator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/applicationsets/:applicationSetId',
    describeRoute({
      description:
        '__Activity name:__ DeleteUserApplicationSetByApplicationSetId\n\nDelete an applicationset for the user\n',
      operationId: 'DeleteUserApplicationSetByApplicationSetId',
      responses: {
        '200': {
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
          description: 'OK',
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
      summary: 'Delete a specific applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator('param', z.object({ applicationSetId: z.uuid() })),
    validator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/initiatedworkflows',
    describeRoute({
      description:
        '__Activity name:__ GetInitiatedWorkflowsByBearerToken\n    \n\nGet the workflows that are initiated by the user.\n',
      operationId: 'GetInitiatedWorkflowsByBearerToken',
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
                        z
                          .object({
                            allowedTransitions: z
                              .array(
                                z.object({
                                  description: z
                                    .string()
                                    .max(256)
                                    .nullable()
                                    .meta({
                                      description: 'The description of the transition (task)',
                                      examples: ['Controleer de vergoedingen'],
                                      readOnly: true,
                                    })
                                    .exactOptional(),
                                  href: z
                                    .string()
                                    .meta({
                                      examples: [
                                        'https://api.loket.nl/v2/providers/employers/workflows/{workflowId}/transition',
                                      ],
                                      readOnly: true,
                                    })
                                    .exactOptional(),
                                  httpVerb: z
                                    .enum(['POST', 'PATCH', 'PUT'])
                                    .meta({ readOnly: true })
                                    .exactOptional(),
                                  transitions: z
                                    .array(
                                      z.object({
                                        action: z
                                          .uuid()
                                          .regex(
                                            /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                          )
                                          .meta({
                                            description:
                                              'The unique identifier for the action to be taken',
                                            examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        description: z
                                          .string()
                                          .meta({
                                            description: 'Description of the action',
                                            examples: ['Approve'],
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .meta({
                                      examples: [
                                        [
                                          {
                                            action: 'fabf3b25-abf9-4e8c-a8f7-81400d1b0e96',
                                            description: 'Approve',
                                          },
                                          {
                                            action: 'abc31d45-f593-4d73-8078-6caba9cebdcc',
                                            description: 'Reject',
                                          },
                                        ],
                                      ],
                                      readOnly: true,
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .nullable()
                              .meta({
                                description:
                                  'In this object the posible transitions are returned.\nBy sending a request to the `href` with the given `httpVerb` and one of the options given in `transitions` in the body. The workflow is transitioned to the given state.',
                                readOnly: true,
                              })
                              .exactOptional(),
                            assignee: z
                              .object({
                                role: z
                                  .object({
                                    description: z
                                      .string()
                                      .meta({
                                        description: 'A description of the role.',
                                        examples: ['Employer'],
                                        readOnly: true,
                                      })
                                      .exactOptional(),
                                    id: z
                                      .uuid()
                                      .regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      )
                                      .meta({
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      })
                                      .exactOptional(),
                                  })
                                  .nullable()
                                  .exactOptional(),
                                user: z
                                  .object({
                                    formattedName: z
                                      .string()
                                      .meta({
                                        description:
                                          'preformatted user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                        examples: ['Jong, I'],
                                        readOnly: true,
                                      })
                                      .exactOptional(),
                                    id: z
                                      .uuid()
                                      .regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      )
                                      .meta({
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      })
                                      .exactOptional(),
                                    initials: z
                                      .string()
                                      .max(6)
                                      .meta({
                                        description: 'The initials of the user',
                                        examples: ['I'],
                                        readOnly: true,
                                      })
                                      .exactOptional(),
                                    lastName: z
                                      .string()
                                      .max(25)
                                      .meta({
                                        description: 'The last name of the user',
                                        examples: ['Jong'],
                                        readOnly: true,
                                      })
                                      .exactOptional(),
                                    prefix: z
                                      .string()
                                      .max(10)
                                      .nullable()
                                      .meta({
                                        description: 'The prefix of the user',
                                        examples: ['de'],
                                        readOnly: true,
                                      })
                                      .exactOptional(),
                                  })
                                  .nullable()
                                  .exactOptional(),
                              })
                              .nullable()
                              .meta({
                                description:
                                  'A workflow is either assigned to a user or a role. A role can be filled by multiple users.',
                              })
                              .exactOptional(),
                            data: z
                              .string()
                              .meta({
                                description:
                                  'A JSON representation of the mutation/data regarding this workflow',
                                examples: [
                                  {
                                    address: {
                                      city: 'Leiden',
                                      country: { key: 1 },
                                      houseNumber: 12,
                                      houseNumberAddition: 'D',
                                      postalCode: '1234 AA',
                                      street: 'Voordijk',
                                    },
                                  },
                                ],
                                readOnly: true,
                              })
                              .exactOptional(),
                            id: z
                              .uuid()
                              .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                              .meta({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              })
                              .exactOptional(),
                            initiatedBy: z
                              .object({
                                formattedName: z
                                  .string()
                                  .meta({
                                    description:
                                      'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                    examples: ['Jong, I'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                id: z
                                  .uuid()
                                  .regex(
                                    /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                  )
                                  .meta({
                                    description: 'The unique identifier of an object (GUID/UUID)',
                                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                initials: z
                                  .string()
                                  .max(6)
                                  .meta({
                                    description: 'The initials of the user',
                                    examples: ['I'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                lastName: z
                                  .string()
                                  .max(25)
                                  .meta({
                                    description: 'The last name of the user',
                                    examples: ['Jong'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                prefix: z
                                  .string()
                                  .max(10)
                                  .nullable()
                                  .meta({
                                    description: 'The prefix of the user',
                                    examples: ['de'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                              })
                              .meta({ readOnly: true })
                              .exactOptional(),
                            initiatedOn: z.iso
                              .datetime({ offset: true })
                              .meta({ examples: ['2019-11-23T11:14:06Z'], readOnly: true })
                              .exactOptional(),
                            lastModifiedBy: z
                              .object({
                                formattedName: z
                                  .string()
                                  .meta({
                                    description:
                                      'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                    examples: ['Jong, I'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                id: z
                                  .uuid()
                                  .regex(
                                    /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                  )
                                  .meta({
                                    description: 'The unique identifier of an object (GUID/UUID)',
                                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                initials: z
                                  .string()
                                  .max(6)
                                  .meta({
                                    description: 'The initials of the user',
                                    examples: ['I'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                lastName: z
                                  .string()
                                  .max(25)
                                  .meta({
                                    description: 'The last name of the user',
                                    examples: ['Jong'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                prefix: z
                                  .string()
                                  .max(10)
                                  .nullable()
                                  .meta({
                                    description: 'The prefix of the user',
                                    examples: ['de'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                              })
                              .meta({ readOnly: true })
                              .exactOptional(),
                            lastModifiedOn: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'date and time on which the last modification on the workflow was performed. This can be either by the system or a user.',
                                examples: ['2019-11-23T11:14:06Z'],
                                readOnly: true,
                              })
                              .exactOptional(),
                            status: z
                              .object({
                                key: z
                                  .int32()
                                  .meta({
                                    description: 'The unique identifier',
                                    examples: [1],
                                    readOnly: false,
                                  })
                                  .exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['In progress'], readOnly: true })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Indicates the status of the workflow as a whole.',
                                readOnly: false,
                              })
                              .exactOptional(),
                            trigger: z
                              .object({
                                description: z
                                  .string()
                                  .meta({
                                    examples: ['Address change for employee'],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                                id: z
                                  .uuid()
                                  .regex(
                                    /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                  )
                                  .meta({
                                    description: 'The unique identifier of an object (GUID/UUID)',
                                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                    readOnly: false,
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Indicates the trigger that started the workflow.\n\n`trigger` is a metadata field within the employer context. Possible values can be managed by the user. ',
                                readOnly: true,
                              })
                              .exactOptional(),
                            workflowTemplate: z
                              .object({
                                description: z
                                  .string()
                                  .max(256)
                                  .meta({ examples: ['Approval by employer'], readOnly: true })
                                  .exactOptional(),
                                id: z
                                  .uuid()
                                  .regex(
                                    /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                  )
                                  .meta({
                                    description: 'The unique identifier of an object (GUID/UUID)',
                                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                    readOnly: false,
                                  })
                                  .exactOptional(),
                                version: z
                                  .int32()
                                  .meta({
                                    description:
                                      'The version of the workflow template this workflow was based on. Changes to a workflow template do not affect existing workflows.',
                                    examples: [2],
                                    readOnly: true,
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Indicates what workflow template was used to initiate the workflow.\n\n`workflowTemplate` is a metadata field within the employer context. Possible values can be managed by the user. ',
                                readOnly: true,
                              })
                              .exactOptional(),
                          })
                          .nullable(),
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
      summary: 'Workflows initiated by the user',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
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
    '/users/integrations',
    describeRoute({
      description:
        '__Activity name:__ GetIntegrationsByBearerToken\n    \n\nList of all the integrations for the logon user\n',
      operationId: 'GetIntegrationsByBearerToken',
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
                    _embedded: z
                      .object({
                        application: z
                          .object({
                            id: z
                              .uuid()
                              .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                              .meta({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              })
                              .exactOptional(),
                            isBlocked: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether the application as a whole is blocked (for all users)',
                                examples: [true],
                                readOnly: true,
                              })
                              .exactOptional(),
                            logo: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'An URI to the logo of the client',
                                examples: [
                                  'https://api.loket.nl/v2/application/{applicationId}/logo/{version}',
                                ],
                                readOnly: true,
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .max(100)
                              .nullable()
                              .meta({ examples: ['ABC international'], readOnly: true })
                              .exactOptional(),
                          })
                          .meta({ readOnly: true })
                          .exactOptional(),
                        createdOn: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'The time the integration was succesfully initiated',
                            examples: ['2018-05-08T15:16:49+02:00'],
                            readOnly: true,
                          })
                          .exactOptional(),
                        isBlocked: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the application user combination is blocked (for this single user)',
                            examples: [true],
                            readOnly: false,
                          })
                          .exactOptional(),
                        lastLogin: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({
                            description: 'The time the integration was last active',
                            examples: ['2018-05-08T15:16:49+02:00'],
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
      summary: 'List of all the integrations for the logon user',
      tags: ['User'],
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
    '/users/:userId/applicationsets',
    describeRoute({
      description:
        '__Activity name:__ GetApplicationsetsByUserId\n    \n\nGet the list of Applicationsets for a user. \n',
      operationId: 'GetApplicationsetsByUserId',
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
                        z
                          .object({
                            applicationSetType: z
                              .enum(['Products', 'ExportDataTemplate', 'Rights'])
                              .meta({ description: 'The type of the set \n', readOnly: false })
                              .exactOptional(),
                            data: z
                              .string()
                              .meta({
                                description: 'Contains an array of objects in json structure.\n',
                                examples: ['json object'],
                                readOnly: false,
                              })
                              .exactOptional(),
                            id: z
                              .uuid()
                              .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                              .meta({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({
                                description: 'Name of the exportset\n',
                                examples: ['Exportset Dienstverband'],
                                readOnly: false,
                              })
                              .exactOptional(),
                          })
                          .nullable(),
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
      summary: 'List of applicationsets for a user',
      tags: ['Applicationsets'],
    }),
    validator('param', z.object({ userId: z.uuid() })),
    validator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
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
  .post(
    '/users/:userId/applicationsets',
    describeRoute({
      description:
        '__Activity name:__ PostApplicationSetByUserId\n    \n\nCreate an applicationset for a user.\n',
      operationId: 'PostApplicationSetByUserId',
      responses: {
        '201': {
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
                        applicationSetType: z
                          .enum(['Products', 'ExportDataTemplate', 'Rights'])
                          .meta({ description: 'The type of the set \n', readOnly: false })
                          .exactOptional(),
                        data: z
                          .string()
                          .meta({
                            description: 'Contains an array of objects in json structure.\n',
                            examples: ['json object'],
                            readOnly: false,
                          })
                          .exactOptional(),
                        id: z
                          .uuid()
                          .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .meta({
                            description: 'The unique identifier of an object (GUID/UUID)',
                            examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                            readOnly: true,
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description: 'Name of the exportset\n',
                            examples: ['Exportset Dienstverband'],
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .nullable()
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'Created',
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
      summary: 'Create an applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator('param', z.object({ userId: z.uuid() })),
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
    '/users/:userId/yourcampusurl',
    describeRoute({
      description:
        '__Activity name :__ GetYourcampusUrlByUserId\n\nGet a URL to access the Yourcampus portal for a user\n',
      operationId: 'GetYourcampusUrlByUserId',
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
                        url: z
                          .url()
                          .meta({
                            description: 'The URL to access the Benify portal',
                            examples: ['https://www.yourcampus.nl'],
                            readOnly: true,
                          })
                          .exactOptional(),
                        validUntilDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'The time at which the validity of the url ends',
                            examples: ['2022-05-08T15:16:49+02:00'],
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
      summary: 'Get Yourcampus URL for a user',
      tags: ['Employee benefits'],
    }),
    validator('param', z.object({ userId: z.uuid() })),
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
