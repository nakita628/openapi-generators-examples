import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StoreSchema, StoreSingleSchema } from '../components'

export const storesHandler = new Hono()
  .get(
    '/stores',
    describeRoute({
      description: '',
      operationId: 'stores_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(StoreSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of video game storefronts.',
      tags: ['stores'],
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:id',
    describeRoute({
      description: '',
      operationId: 'stores_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoreSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the store.',
      tags: ['stores'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
