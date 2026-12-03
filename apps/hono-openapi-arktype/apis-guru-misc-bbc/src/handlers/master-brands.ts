import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorModelSchema, NitroSchema } from '../components'

export const masterBrandsHandler = new Hono().get(
  '/master_brands',
  describeRoute({
    description: 'List all Master Brands',
    operationId: 'listMasterbrands',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(NitroSchema) },
          'application/xml': { schema: resolver(NitroSchema) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(ErrorModelSchema) },
          'application/xml': { schema: resolver(ErrorModelSchema) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'List all Master Brands',
    tags: ['feeds'],
  }),
  validator(
    'query',
    type({
      'sort?': "'mid'",
      'sort_direction?': "'ascending'",
      'mixin?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'images'[]"),
      'mid?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
