import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../components'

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
              schema: resolver(v.array(SuppressionGroupSchema)),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.description('A brief description of the suppression group.'),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The ID of the suppression group.'),
                  ),
                  is_default: v.pipe(
                    v.boolean(),
                    v.description('Indicates if this is the default suppression group.'),
                  ),
                  name: v.pipe(v.string(), v.description('The name of the suppression group.')),
                }),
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
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator('json', SuppressionGroupRequestBaseSchema),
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
                v.intersect([
                  SuppressionGroupRequestBaseSchema,
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The ID of the suppression group.'),
                    ),
                    last_email_sent_at: v.optional(v.nullable(v.string())),
                    unsubscribes: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The number of unsubscribes, or suppressions, in this group.',
                        ),
                      ),
                    ),
                  }),
                ]),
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
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Suppression Group',
      tags: ['Suppressions - Unsubscribe Groups'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
              schema: resolver(SuppressionGroupSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a suppression group.',
      tags: ['Suppressions - Unsubscribe Groups'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        SuppressionGroupRequestBaseSchema,
        v.metadata({
          examples: [
            {
              description: 'Suggestions for items our users might like.',
              id: 103,
              name: 'Item Suggestions',
            },
          ],
        }),
      ),
    ),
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
                v.pipe(
                  v.array(v.pipe(v.string(), v.email())),
                  v.description(
                    'The list of email addresses belonging to the given suppression group.',
                  ),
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
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.partial(
                  v.object({
                    recipient_emails: v.pipe(
                      v.array(v.pipe(v.string(), v.email())),
                      v.description('The email addresses you added to the unsubscribe group'),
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
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator('json', SuppressionsRequestSchema),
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
                v.pipe(
                  v.array(v.pipe(v.string(), v.email())),
                  v.description(
                    'The email address from your search that do exist in the suppression group.',
                  ),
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
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator('json', SuppressionsRequestSchema),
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
    validator('param', v.object({ group_id: v.string(), email: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.array(
                  v.object({
                    created_at: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'A UNIX timestamp indicating when the suppression was created.',
                      ),
                    ),
                    email: v.pipe(
                      v.string(),
                      v.description('The email address that was suppressed.'),
                    ),
                    group_id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The id of the suppression group that this email address belongs to.',
                      ),
                    ),
                    group_name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the suppression group that this email address belongs to.',
                      ),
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
      summary: 'Retrieve all suppressions',
      tags: ['Suppressions - Suppressions'],
    }),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.object({
                  recipient_emails: v.pipe(
                    v.array(v.pipe(v.string(), v.email())),
                    v.description('The email addresses that are globally suppressed'),
                  ),
                }),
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
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator('json', SuppressionsRequestSchema),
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
                v.object({
                  recipient_email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description(
                      'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
                    ),
                  ),
                }),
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
    validator('param', v.object({ email: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Global Suppression',
      tags: ['Suppressions - Global Suppressions'],
    }),
    validator('param', v.object({ email: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.object({
                  suppressions: v.pipe(
                    v.array(
                      v.object({
                        description: v.pipe(
                          v.string(),
                          v.description('The description of the suppression group.'),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The id of the suppression group.'),
                        ),
                        is_default: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates if the suppression group  is set as the default.',
                          ),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('The name of the suppression group.'),
                        ),
                        suppressed: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates if the given email address is suppressed for this group.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The array of suppression groups.'),
                  ),
                }),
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
    validator('param', v.object({ email: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
