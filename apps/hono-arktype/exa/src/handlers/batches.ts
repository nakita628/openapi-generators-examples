import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateBatchRequestSchema } from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1')
          .describe(
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          ),
        'status?': type("'completed'").describe(
          'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches',
    sValidator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
      }),
    ),
    sValidator('json', CreateBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batches/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches/:id/cancel',
    sValidator(
      'param',
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
