import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:id',
    sValidator(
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
  .put(
    '/categories/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'colour?': type('string').describe('A new CSS-style hex colour for the category.'),
        'is_bill?': type('boolean').describe('Set the category as a bill category.'),
        'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
        'parent_id?': type('number.integer').describe(
          'The unique identifier of a parent category for the category, making this category a child of that category.',
        ),
        'refund_behaviour?': type(
          "'debits_are_deductions' | 'credits_are_refunds' | null",
        ).describe('Set the refund behaviour of the category.'),
        'roll_up?': type('boolean').describe(
          'Set the category to be rolled up into its parent category.',
        ),
        'title?': type('string').describe('A new title for the category.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:id',
    sValidator(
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
  .post(
    '/categories/:id/category_rules',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'apply_to_all?': type('boolean').describe(
          'Apply the created category rule to all transactions.',
        ),
        'apply_to_uncategorised?': type('boolean').describe(
          'Apply the created category rule to all uncategorised transactions.',
        ),
        payee_matches: type('string').describe('The keyword/s to match the transaction payees.'),
        category_id: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id/transactions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'updated_since?': 'string',
        'uncategorised?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': "'debit' | 'credit'",
        'needs_review?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
