import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CursorSchema = type('string').describe('A scroll handle')

export type Cursor = typeof CursorSchema.infer

export const ErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const FieldSchema = type('string').describe('The name of a field')

export type Field = typeof FieldSchema.infer

export const HitSchema = type({}).describe('One item returned (object of fields and values)')

export type Hit = typeof HitSchema.infer

export const OrganicResultSchema = type({
  'count?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'Number of results returned',
  ),
  'items?': type(HitSchema).array(),
  'total?': type('number.integer >= 0').describe('Approximate number of results meeting query'),
}).describe('The result of a organic search request')

export type OrganicResult = typeof OrganicResultSchema.infer

export const ScrapeResultSchema = type({
  'count?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'Number of results returned',
  ),
  'cursor?': CursorSchema,
  'items?': type(HitSchema).array(),
  'previous?': CursorSchema,
  'total?': type('number.integer >= 0').describe('Total number of results from this cursor point'),
}).describe('The result of a scrape request')

export type ScrapeResult = typeof ScrapeResultSchema.infer

export const CallbackParamsSchema = type('string')
export const CursorParamsSchema = type('string')
export const FieldParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
export const QueryParamsSchema = type('string')
export const SizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 10 & number.integer <= 10000')
export const SortParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
export const TotalOnlyParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

export const getSearchV1FieldsHandler = defineHandler({
  query: { '~standard': type({ 'callback?': 'string' })['~standard'] },
  response: { '~standard': type(FieldSchema).array()['~standard'] },
})

export const getSearchV1OrganicHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 10 & number.integer <= 10000'),
      'total_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'callback?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrganicResultSchema['~standard'] },
})

export const getSearchV1ScrapeHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'sort?': type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 10 & number.integer <= 10000'),
      'cursor?': 'string',
      'total_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'callback?': 'string',
    })['~standard'],
  },
  response: { '~standard': ScrapeResultSchema['~standard'] },
})
