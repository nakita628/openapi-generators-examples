import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(StoreSchema).array(),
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
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
