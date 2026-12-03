import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z
                    .object({
                      results: z.array(ListSchema).exactOptional(),
                      total: z.int().exactOptional(),
                      per_page: z.int().exactOptional(),
                      page: z.int().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        minimal: z.stringbool().exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
            'application/json': {
              schema: resolver(z.object({ data: ListSchema.exactOptional() })),
            },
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
            'application/json': {
              schema: resolver(z.object({ data: ListSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ data: ListSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
