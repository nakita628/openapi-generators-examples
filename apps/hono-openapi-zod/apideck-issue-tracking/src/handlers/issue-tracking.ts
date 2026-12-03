import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: CollectionsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
    validator('param', z.object({ collection_id: z.string().meta({ examples: ['apideck-io'] }) })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
    validator('param', z.object({ collection_id: z.string().meta({ examples: ['apideck-io'] }) })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
    validator('param', z.object({ collection_id: z.string().meta({ examples: ['apideck-io'] }) })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: TicketsSortSchema.exactOptional(),
        filter: z
          .strictObject({
            assignee_id: z
              .string()
              .meta({
                description: 'Only return tickets assigned to a specific user',
                examples: ['2332bd9c2eaaa5dcfa14721c'],
              })
              .exactOptional(),
            since: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'Only return tickets since a specific date',
                examples: ['2020-09-30T07:43:32.000Z'],
              })
              .exactOptional(),
            status: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()).refine((val) => new Set(val).size === val.length),
              )
              .default([])
              .meta({
                description:
                  'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
                examples: [['closed']],
              })
              .exactOptional(),
          })
          .meta({ examples: [{ status: ['open'] }] })
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
    validator('param', z.object({ collection_id: z.string().meta({ examples: ['apideck-io'] }) })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        ticket_id: z.string(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        ticket_id: z.string(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
      }),
    ),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        ticket_id: z.string(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
      }),
    ),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: CommentsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
      }),
    ),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        id: z.string(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        id: z.string(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
      }),
    ),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({
        id: z.string(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
      }),
    ),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
    validator('param', z.object({ collection_id: z.string().meta({ examples: ['apideck-io'] }) })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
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
      z.object({ collection_id: z.string().meta({ examples: ['apideck-io'] }), id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
