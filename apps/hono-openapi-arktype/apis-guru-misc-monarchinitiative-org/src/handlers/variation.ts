import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationSchema, PageOfVariantSetsSchema, VariantSetSchema } from '../components'

export const variationHandler = new Hono()
  .get(
    '/variation/set/',
    describeRoute({
      operationId: 'get_variant_sets_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageOfVariantSetsSchema) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of variant sets',
      tags: ['variation/set'],
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2 | 10 | 20 | 30 | 40 | 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variation/set/',
    describeRoute({
      operationId: 'post_variant_sets_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Creates a new variant set',
      tags: ['variation/set'],
    }),
    validator('json', VariantSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/analyze/:id',
    describeRoute({
      operationId: 'get_variant_analyze',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AssociationSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['variation/set'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/archive/:year/:month/:day',
    describeRoute({
      operationId: 'get_variant_sets_archive_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageOfVariantSetsSchema) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of variant sets from a specified time period',
      tags: ['variation/set'],
    }),
    validator(
      'param',
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        day: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2 | 10 | 20 | 30 | 40 | 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/:id',
    describeRoute({
      operationId: 'get_variant_set_item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariantSetSchema) } },
          description: 'Success',
        },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Returns a variant set',
      tags: ['variation/set'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variation/set/:id',
    describeRoute({
      operationId: 'put_variant_set_item',
      responses: {
        '204': { description: 'VariantSet successfully updated.' },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Updates a variant set',
      tags: ['variation/set'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', VariantSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variation/set/:id',
    describeRoute({
      operationId: 'delete_variant_set_item',
      responses: {
        '204': { description: 'VariantSet successfully deleted.' },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Deletes variant set',
      tags: ['variation/set'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
