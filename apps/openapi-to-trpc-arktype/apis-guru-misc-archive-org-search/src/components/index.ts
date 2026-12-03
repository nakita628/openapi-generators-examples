import { type } from 'arktype'

export const CursorSchema = type('string').describe('A scroll handle')

export type CursorSchema = typeof CursorSchema.infer

export const ErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const FieldSchema = type('string').describe('The name of a field')

export type FieldSchema = typeof FieldSchema.infer

export const HitSchema = type({}).describe('One item returned (object of fields and values)')

export type HitSchema = typeof HitSchema.infer

export const OrganicResultSchema = type({
  'count?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'Number of results returned',
  ),
  'items?': type(HitSchema).array(),
  'total?': type('number.integer >= 0').describe('Approximate number of results meeting query'),
}).describe('The result of a organic search request')

export type OrganicResultSchema = typeof OrganicResultSchema.infer

export const ScrapeResultSchema = type({
  'count?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'Number of results returned',
  ),
  'cursor?': CursorSchema,
  'items?': type(HitSchema).array(),
  'previous?': CursorSchema,
  'total?': type('number.integer >= 0').describe('Total number of results from this cursor point'),
}).describe('The result of a scrape request')

export type ScrapeResultSchema = typeof ScrapeResultSchema.infer
