import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateBatchRequestSchema } from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .meta({
            description:
              'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          })
          .exactOptional(),
        status: z
          .literal('completed')
          .meta({
            description:
              'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'exa-beta': z
          .literal('batches-2026-06-06')
          .meta({ description: 'Required beta token for the Batch API.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches',
    sValidator(
      'header',
      z.object({
        'exa-beta': z
          .literal('batches-2026-06-06')
          .meta({ description: 'Required beta token for the Batch API.' }),
      }),
    ),
    sValidator('json', CreateBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:id',
    sValidator('param', z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) })),
    sValidator(
      'header',
      z.object({
        'exa-beta': z
          .literal('batches-2026-06-06')
          .meta({ description: 'Required beta token for the Batch API.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batches/:id',
    sValidator('param', z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) })),
    sValidator(
      'header',
      z.object({
        'exa-beta': z
          .literal('batches-2026-06-06')
          .meta({ description: 'Required beta token for the Batch API.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches/:id/cancel',
    sValidator('param', z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) })),
    sValidator(
      'header',
      z.object({
        'exa-beta': z
          .literal('batches-2026-06-06')
          .meta({ description: 'Required beta token for the Batch API.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
