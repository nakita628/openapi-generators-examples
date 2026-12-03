import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ data: v.array(CommentsSchema), meta: MetadataSchema })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: CommentsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        collection: v.pipe(
          v.string(),
          v.description('Which collection this collection comment is for.'),
          v.metadata({ examples: ['projects'] }),
        ),
        item: v.pipe(
          v.string(),
          v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
        ),
        comment: v.pipe(v.string(), v.metadata({ examples: ['A new comment'] })),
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
              schema: resolver(v.partial(v.object({ data: v.array(CommentsSchema) }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          keys: v.array(v.string()),
          data: v.object({
            collection: v.pipe(
              v.string(),
              v.description('Which collection this collection comment is for.'),
              v.metadata({ examples: ['projects'] }),
            ),
            item: v.optional(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
              ),
            ),
            comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A new comment'] }))),
          }),
        }),
      ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: CommentsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: CommentsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        collection: v.pipe(
          v.string(),
          v.description('Which collection this comment is for.'),
          v.metadata({ examples: ['projects'] }),
        ),
        item: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })),
        ),
        comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['An updated comment'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
