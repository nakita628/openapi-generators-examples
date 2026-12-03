import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommentsSchema,
  MetadataSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    describeRoute({
      tags: ['Comments'],
      operationId: 'getComments',
      summary: 'List Comments',
      description: 'List the comments.',
      security: [{ Auth: [] }],
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(CommentsSchema).exactOptional(),
                  meta: MetadataSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments',
    describeRoute({
      tags: ['Comments'],
      operationId: 'createComment',
      summary: 'Create a Comment',
      description: 'Create a new comment.',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CommentsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        collection: z
          .string()
          .meta({
            description: 'Which collection this collection comment is for.',
            examples: ['projects'],
          }),
        item: z.string().meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
        comment: z.string().meta({ examples: ['A new comment'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments',
    describeRoute({
      summary: 'Delete Multiple Comments',
      description: 'Delete multiple existing comments.',
      tags: ['Comments'],
      operationId: 'deleteComments',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/comments',
    describeRoute({
      summary: 'Update Multiple Comments',
      description: 'Update multiple comments at the same time.',
      tags: ['Comments'],
      operationId: 'updateComments',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(CommentsSchema).exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            collection: z
              .string()
              .meta({
                description: 'Which collection this collection comment is for.',
                examples: ['projects'],
              }),
            item: z
              .string()
              .meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })
              .exactOptional(),
            comment: z
              .string()
              .meta({ examples: ['A new comment'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    describeRoute({
      tags: ['Comments'],
      operationId: 'getComment',
      summary: 'Retrieve a Comment',
      description: 'Retrieve a single comment by unique identifier.',
      security: [{ Auth: [] }],
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CommentsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
    describeRoute({
      tags: ['Comments'],
      operationId: 'deleteComment',
      summary: 'Delete a Comment',
      description: 'Delete an existing comment.',
      security: [{ Auth: [] }],
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/comments/:id',
    describeRoute({
      tags: ['Comments'],
      operationId: 'updateComment',
      summary: 'Update a Comment',
      description: 'Update an existing comment.',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CommentsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        collection: z
          .string()
          .meta({ description: 'Which collection this comment is for.', examples: ['projects'] }),
        item: z
          .string()
          .meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })
          .exactOptional(),
        comment: z
          .string()
          .meta({ examples: ['An updated comment'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
