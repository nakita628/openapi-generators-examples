import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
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
    '/categories/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          colour: v.pipe(
            v.string(),
            v.description('A new CSS-style hex colour for the category.'),
            v.metadata({ examples: ['#e0e7ff'] }),
          ),
          is_bill: v.pipe(
            v.boolean(),
            v.description('Set the category as a bill category.'),
            v.metadata({ examples: [true] }),
          ),
          is_transfer: v.pipe(
            v.boolean(),
            v.description('Set the category as a transfer category.'),
            v.metadata({ examples: [false] }),
          ),
          parent_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unique identifier of a parent category for the category, making this category a child of that category.',
            ),
            v.metadata({ examples: [42] }),
          ),
          refund_behaviour: v.pipe(
            v.nullable(v.picklist(['debits_are_deductions', 'credits_are_refunds'])),
            v.description('Set the refund behaviour of the category.'),
            v.metadata({ examples: ['credits_are_refunds'] }),
          ),
          roll_up: v.pipe(
            v.boolean(),
            v.description('Set the category to be rolled up into its parent category.'),
            v.metadata({ examples: [false] }),
          ),
          title: v.pipe(
            v.string(),
            v.description('A new title for the category.'),
            v.metadata({ examples: ['Food'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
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
  .post(
    '/categories/:id/category_rules',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.looseObject({
          apply_to_all: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Apply the created category rule to all transactions.'),
              v.metadata({ examples: [false] }),
            ),
          ),
          apply_to_uncategorised: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Apply the created category rule to all uncategorised transactions.'),
              v.metadata({ examples: [true] }),
            ),
          ),
          payee_matches: v.pipe(
            v.string(),
            v.description('The keyword/s to match the transaction payees.'),
            v.metadata({ examples: ['Countdown'] }),
          ),
        }),
        v.check((input) => ['category_id'].every((key) => key in input)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id/transactions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          start_date: v.string(),
          end_date: v.string(),
          updated_since: v.string(),
          uncategorised: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist(['debit', 'credit']),
          needs_review: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
