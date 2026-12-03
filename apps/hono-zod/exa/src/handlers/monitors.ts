import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateSearchMonitorParametersSchema,
  BatchMonitorsRequestSchema,
  UpdateSearchMonitorParametersSchema,
} from '../components'

export const monitorsHandler = new Hono()
  .get(
    '/monitors',
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['active', 'paused', 'disabled'])
          .meta({ description: 'Filter monitors by status' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        name: z
          .string()
          .max(250)
          .meta({ description: 'Filter monitors by name (case-insensitive substring match)' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/monitors', sValidator('json', CreateSearchMonitorParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/monitors/batch', sValidator('json', BatchMonitorsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/monitors/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitors/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    sValidator('json', UpdateSearchMonitorParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:id/trigger',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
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
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs/:runId',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        runId: z.string().meta({ description: 'The run ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
