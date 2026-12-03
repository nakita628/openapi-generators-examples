import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AddonSchema, PaginatedAddonListSchema } from '../components'

export const addonsHandler = new Hono()
  .get(
    '/addons/',
    describeRoute({
      operationId: 'addons_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedAddonListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedAddonListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['addons'],
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'json' | 'xlsx'",
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addons/:id/',
    describeRoute({
      operationId: 'addons_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(AddonSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(AddonSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['addons'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
