import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CollectionTicketCommentSchema,
  CollectionsSortSchema,
  CommentsSortSchema,
  TicketSchema,
  TicketsSortSchema,
  BadRequestResponseResponse,
  CreateCommentResponseResponse,
  CreateTicketResponseResponse,
  DeleteCommentResponseResponse,
  DeleteTicketResponseResponse,
  GetCollectionResponseResponse,
  GetCollectionTagsResponseResponse,
  GetCollectionUserResponseResponse,
  GetCollectionUsersResponseResponse,
  GetCollectionsResponseResponse,
  GetCommentResponseResponse,
  GetCommentsResponseResponse,
  GetTicketResponseResponse,
  GetTicketsResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateCommentResponseResponse,
  UpdateTicketResponseResponse,
} from '../components'

export const issueTrackingHandler = new Hono()
  .get(
    '/issue-tracking/collections',
    describeRoute({
      description: 'List Collections',
      operationId: 'collectionsAll',
      responses: {
        '200': GetCollectionsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Collections',
      tags: ['Collections'],
    }),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(CollectionsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id',
    describeRoute({
      description: 'Get Collection',
      operationId: 'collectionsOne',
      responses: {
        '200': GetCollectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Collection',
      tags: ['Collections'],
    }),
    validator(
      'param',
      v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tags',
    describeRoute({
      description: 'List Tags',
      operationId: 'collectionTagsAll',
      responses: {
        '200': GetCollectionTagsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Tags',
      tags: ['Tags'],
    }),
    validator(
      'param',
      v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets',
    describeRoute({
      description: 'List Tickets',
      operationId: 'collectionTicketsAll',
      responses: {
        '200': GetTicketsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Tickets',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(TicketsSortSchema),
        filter: v.optional(
          v.pipe(
            v.strictObject({
              assignee_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Only return tickets assigned to a specific user'),
                  v.metadata({ examples: ['2332bd9c2eaaa5dcfa14721c'] }),
                ),
              ),
              since: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Only return tickets since a specific date'),
                  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
                ),
              ),
              status: v.pipe(
                v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  [],
                ),
                v.description(
                  'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
                ),
                v.metadata({ examples: [['closed']] }),
              ),
            }),
            v.metadata({ examples: [{ status: ['open'] }] }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-tracking/collections/:collection_id/tickets',
    describeRoute({
      description: 'Create Ticket',
      operationId: 'collectionTicketsAdd',
      responses: {
        '201': CreateTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    validator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    describeRoute({
      description: 'Get Ticket',
      operationId: 'collectionTicketsOne',
      responses: {
        '200': GetTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      v.object({
        ticket_id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    describeRoute({
      description: 'Delete Ticket',
      operationId: 'collectionTicketsDelete',
      responses: {
        '200': DeleteTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      v.object({
        ticket_id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    describeRoute({
      description: 'Update Ticket',
      operationId: 'collectionTicketsUpdate',
      responses: {
        '200': UpdateTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      v.object({
        ticket_id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    validator('json', TicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments',
    describeRoute({
      description: 'List Comments',
      operationId: 'collectionTicketCommentsAll',
      responses: {
        '200': GetCommentsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Comments',
      tags: ['Comments'],
    }),
    validator(
      'param',
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(CommentsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments',
    describeRoute({
      description: 'Create Comment',
      operationId: 'collectionTicketCommentsAdd',
      responses: {
        '201': CreateCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    validator('json', CollectionTicketCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    describeRoute({
      description: 'Get Comment',
      operationId: 'collectionTicketCommentsOne',
      responses: {
        '200': GetCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    describeRoute({
      description: 'Delete Comment',
      operationId: 'collectionTicketCommentsDelete',
      responses: {
        '200': DeleteCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    describeRoute({
      description: 'Update Comment',
      operationId: 'collectionTicketCommentsUpdate',
      responses: {
        '200': UpdateCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    validator('json', CollectionTicketCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/users',
    describeRoute({
      description: 'List Users',
      operationId: 'collectionUsersAll',
      responses: {
        '200': GetCollectionUsersResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Users',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/users/:id',
    describeRoute({
      description: 'Get user',
      operationId: 'collectionUsersOne',
      responses: {
        '200': GetCollectionUserResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get user',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
