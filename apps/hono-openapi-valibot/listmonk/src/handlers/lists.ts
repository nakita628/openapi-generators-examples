import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListSchema, NewListSchema } from '../components'

export const listsHandler = new Hono()
  .get(
    '/lists',
    describeRoute({
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      operationId: 'getLists',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'list of metadata',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        results: v.array(ListSchema),
                        total: v.pipe(v.number(), v.integer()),
                        per_page: v.pipe(v.number(), v.integer()),
                        page: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
          query: v.string(),
          order_by: v.picklist(['name', 'status', 'created_at', 'updated_at']),
          order: v.picklist(['ASC', 'DESC']),
          minimal: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          tag: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    describeRoute({
      description: 'handles list creation',
      operationId: 'createList',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'updated list object',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: ListSchema }))) },
          },
        },
      },
    }),
    validator('json', NewListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    describeRoute({
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      operationId: 'getListById',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'list object',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: ListSchema }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    describeRoute({
      description: 'handles list modification',
      operationId: 'updateListById',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'updated list object',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: ListSchema }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    describeRoute({
      description: 'handles list deletion, either a single one (ID in the URI), or a list.',
      operationId: 'deleteListById',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
