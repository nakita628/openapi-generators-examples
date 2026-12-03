import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateBatchRequestSchema } from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.description(
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          ),
          v.metadata({ default: 100 }),
        ),
        status: v.optional(
          v.pipe(
            v.literal('completed'),
            v.description(
              'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches',
    sValidator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    sValidator('json', CreateBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    ),
    sValidator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batches/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    ),
    sValidator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches/:id/cancel',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
    ),
    sValidator(
      'header',
      v.object({
        'exa-beta': v.pipe(
          v.literal('batches-2026-06-06'),
          v.description('Required beta token for the Batch API.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
