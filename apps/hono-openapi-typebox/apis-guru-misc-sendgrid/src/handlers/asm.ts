import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../components'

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

export const asmHandler = new Hono()
  .get(
    '/asm/groups',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all suppression groups created by this user.**\n\nThis endpoint can also return information for multiple group IDs that you include in your request. To add a group ID to your request, simply append `?id=123456&id=123456`, with the appropriate group IDs.',
      operationId: 'GET_asm-groups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      description: 'An Unsubscribe Group',
                      id: 1234,
                      is_default: true,
                      last_email_sent_at: null,
                      name: 'Unsubscribe Group',
                      unsubscribes: 1234,
                    },
                    {
                      description: 'An Unsubscribe Group',
                      id: 1234,
                      is_default: true,
                      last_email_sent_at: null,
                      name: 'Unsubscribe Group',
                      unsubscribes: 1234,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(SuppressionGroupSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all suppression groups associated with the user.',
      tags: ['Suppressions - Unsubscribe Groups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups',
    describeRoute({
      description:
        '**This endpoint allows you to create a new suppression group.**\n\nTo add an email address to the suppression group, [create a Suppression](https://sendgrid.api-docs.io/v3.0/suppressions-suppressions/add-suppressions-to-a-suppression-group).',
      operationId: 'POST_asm-groups',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    description: 'Suggestions for products our users might like.',
                    id: 103,
                    is_default: false,
                    name: 'Product Suggestions',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.String({
                      description: 'A brief description of the suppression group.',
                    }),
                    id: Type.Integer({ description: 'The ID of the suppression group.' }),
                    is_default: Type.Boolean({
                      description: 'Indicates if this is the default suppression group.',
                    }),
                    name: Type.String({ description: 'The name of the suppression group.' }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a new suppression group',
      tags: ['Suppressions - Unsubscribe Groups'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SuppressionGroupRequestBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/groups/:group_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a single suppression group.**',
      operationId: 'GET_asm-groups-group_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    description: 'Our monthly newsletter.',
                    id: 100,
                    is_default: true,
                    last_email_sent_at: null,
                    name: 'Newsletters',
                    unsubscribes: 400,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    SuppressionGroupRequestBaseSchema,
                    Type.Object({
                      id: Type.Integer({ description: 'The ID of the suppression group.' }),
                      last_email_sent_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      unsubscribes: Type.Optional(
                        Type.Integer({
                          description:
                            'The number of unsubscribes, or suppressions, in this group.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get information on a single suppression group.',
      tags: ['Suppressions - Unsubscribe Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/groups/:group_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a suppression group.**\n\nIf a recipient uses the "one-click unsubscribe" option on an email associated with a deleted group, that recipient will be added to the global suppression list.\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_asm-groups-group_id',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Suppression Group',
      tags: ['Suppressions - Unsubscribe Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/asm/groups/:group_id',
    describeRoute({
      description: '**This endpoint allows you to update or change a suppression group.**',
      operationId: 'PATCH_asm-groups-group_id',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    description: 'Suggestions for items our users might like.',
                    id: 103,
                    name: 'Item Suggestions',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SuppressionGroupSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a suppression group.',
      tags: ['Suppressions - Unsubscribe Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SuppressionGroupRequestBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/groups/:group_id/suppressions',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all suppressed email addresses belonging to the given group.**',
      operationId: 'GET_asm-groups-group_id-suppressions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ['example@example.com', 'example2@example.com'] } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.String({ format: 'email' }), {
                    description:
                      'The list of email addresses belonging to the given suppression group.',
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all suppressions for a suppression group',
      tags: ['Suppressions - Suppressions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups/:group_id/suppressions',
    describeRoute({
      description:
        '**This endpoint allows you to add email addresses to an unsubscribe group.**\n\nIf you attempt to add suppressions to a group that has been deleted or does not exist, the suppressions will be added to the global suppressions list.',
      operationId: 'POST_asm-groups-group_id-suppressions',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { recipient_emails: ['test1@example.com', 'test2@example.com'] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    recipient_emails: Type.Optional(
                      Type.Array(Type.String({ format: 'email' }), {
                        description: 'The email addresses you added to the unsubscribe group',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add suppressions to a suppression group',
      tags: ['Suppressions - Suppressions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SuppressionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups/:group_id/suppressions/search',
    describeRoute({
      description:
        '**This endpoint allows you to search a suppression group for multiple suppressions.**\n\nWhen given a list of email addresses and a group ID, this endpoint will only return the email addresses that have been unsubscribed from the given group.',
      operationId: 'POST_asm-groups-group_id-suppressions-search',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ['exists1@example.com', 'exists2@example.com'] } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.String({ format: 'email' }), {
                    description:
                      'The email address from your search that do exist in the suppression group.',
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Search for suppressions within a group',
      tags: ['Suppressions - Suppressions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SuppressionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/groups/:group_id/suppressions/:email',
    describeRoute({
      description:
        '**This endpoint allows you to remove a suppressed email address from the given suppression group.**\n\nRemoving an address will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_asm-groups-group_id-suppressions-email',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a suppression from a suppression group',
      tags: ['Suppressions - Suppressions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_id: Type.String(), email: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions',
    describeRoute({
      description: '**This endpoint allows you to retrieve a list of all suppressions.**',
      operationId: 'GET_asm-suppressions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created_at: 1410986704,
                      email: 'test1@example.com',
                      group_id: 1,
                      group_name: 'Weekly News',
                    },
                    {
                      created_at: 1411493671,
                      email: 'test1@example.com',
                      group_id: 2,
                      group_name: 'Daily News',
                    },
                    {
                      created_at: 1411493671,
                      email: 'test2@example.com',
                      group_id: 2,
                      group_name: 'Daily News',
                    },
                  ],
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      created_at: Type.Integer({
                        description:
                          'A UNIX timestamp indicating when the suppression was created.',
                      }),
                      email: Type.String({ description: 'The email address that was suppressed.' }),
                      group_id: Type.Integer({
                        description:
                          'The id of the suppression group that this email address belongs to.',
                      }),
                      group_name: Type.String({
                        description:
                          'The name of the suppression group that this email address belongs to.',
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all suppressions',
      tags: ['Suppressions - Suppressions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/suppressions/global',
    describeRoute({
      description:
        '**This endpoint allows you to add one or more email addresses to the global suppressions group.**',
      operationId: 'POST_asm-suppressions-global',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { recipient_emails: ['test1@example.com', 'test2@example.com'] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    recipient_emails: Type.Array(Type.String({ format: 'email' }), {
                      description: 'The email addresses that are globally suppressed',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add recipient addresses to the global suppression group.',
      tags: ['Suppressions - Global Suppressions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SuppressionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions/global/:email',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a global suppression. You can also use this endpoint to confirm if an email address is already globally suppresed.**\n\nIf the email address you include in the URL path parameter `{email}` is already globally suppressed, the response will include that email address. If the address you enter for `{email}` is not globally suppressed, an empty JSON object `{}` will be returned.',
      operationId: 'GET_asm-suppressions-global-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { recipient_email: 'test@example.com' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    recipient_email: Type.String({
                      format: 'email',
                      description:
                        'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a Global Suppression',
      tags: ['Suppressions - Global Suppressions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/suppressions/global/:email',
    describeRoute({
      description:
        '**This endpoint allows you to remove an email address from the global suppressions group.**\n\nDeleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_asm-suppressions-global-email',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Global Suppression',
      tags: ['Suppressions - Global Suppressions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions/:email',
    describeRoute({
      description:
        '**This endpoint returns a list of all groups from which the given email address has been unsubscribed.**',
      operationId: 'GET_asm-suppressions-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    suppressions: [
                      {
                        description: 'Optional description.',
                        id: 1,
                        is_default: true,
                        name: 'Weekly News',
                        suppressed: true,
                      },
                      {
                        description: 'Some daily news.',
                        id: 2,
                        is_default: true,
                        name: 'Daily News',
                        suppressed: true,
                      },
                      {
                        description: 'An old group.',
                        id: 2,
                        is_default: false,
                        name: 'Old News',
                        suppressed: false,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    suppressions: Type.Array(
                      Type.Object({
                        description: Type.String({
                          description: 'The description of the suppression group.',
                        }),
                        id: Type.Integer({ description: 'The id of the suppression group.' }),
                        is_default: Type.Boolean({
                          description: 'Indicates if the suppression group  is set as the default.',
                        }),
                        name: Type.String({ description: 'The name of the suppression group.' }),
                        suppressed: Type.Boolean({
                          description:
                            'Indicates if the given email address is suppressed for this group.',
                        }),
                      }),
                      { description: 'The array of suppression groups.' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all suppression groups for an email address',
      tags: ['Suppressions - Suppressions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
