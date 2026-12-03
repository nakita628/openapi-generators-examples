import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SchemasVersionPredictionRequestSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      z.object({
        created_after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-01-01T00:00:00Z'] })
          .exactOptional(),
        created_before: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-02-01T00:00:00Z'] })
          .exactOptional(),
        source: z.literal('web').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator(
      'header',
      z.object({
        prefer: z
          .string()
          .regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)
          .meta({ examples: ['wait=5'] })
          .exactOptional(),
        'cancel-after': z
          .string()
          .meta({ examples: ['5m'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SchemasVersionPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictions/:prediction_id',
    sValidator('param', z.object({ prediction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions/:prediction_id/cancel',
    sValidator('param', z.object({ prediction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
