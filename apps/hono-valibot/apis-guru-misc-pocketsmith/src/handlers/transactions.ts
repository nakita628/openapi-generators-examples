import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const transactionsHandler = new Hono()
  .get(
    '/transactions/:id',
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
    '/transactions/:id',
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
          amount: v.pipe(
            v.number(),
            v.description('A new amount for the transaction.'),
            v.metadata({ examples: [225] }),
          ),
          category_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a new category for the transaction.'),
            v.metadata({ examples: [42] }),
          ),
          cheque_number: v.pipe(
            v.string(),
            v.description('A new cheque number for the transaction.'),
            v.metadata({ examples: ['503113643691'] }),
          ),
          date: v.pipe(
            v.string(),
            v.description('A new date for the transaction.'),
            v.metadata({ examples: ['2018-02-27'] }),
          ),
          is_transfer: v.pipe(
            v.boolean(),
            v.description('Whether the transaction is a transfer or not.'),
            v.metadata({ examples: [false] }),
          ),
          labels: v.pipe(
            v.string(),
            v.description('A new comma-separated set of labels for the transaction.'),
            v.metadata({ examples: ['foo,bar,baz'] }),
          ),
          memo: v.pipe(
            v.string(),
            v.description('A new memo for the transaction.'),
            v.metadata({ examples: ['Rent'] }),
          ),
          needs_review: v.pipe(
            v.boolean(),
            v.description('Whether the transaction needs to be reviewed or not.'),
            v.metadata({ examples: [false] }),
          ),
          note: v.pipe(v.string(), v.description('A new note for the transaction.')),
          payee: v.pipe(
            v.string(),
            v.description('A new payee for the transaction.'),
            v.metadata({ examples: ['Bill'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:id',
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
  .get(
    '/transactions/:id/attachments',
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
    '/transactions/:id/attachments',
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
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of the attachment.'),
            v.metadata({ examples: [1438154] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transaction_id/attachments/:attachment_id',
    sValidator(
      'param',
      v.object({
        transaction_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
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
