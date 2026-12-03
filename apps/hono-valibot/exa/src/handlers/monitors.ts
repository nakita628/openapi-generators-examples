import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'paused', 'disabled']),
            v.description('Filter monitors by status'),
          ),
        ),
        cursor: v.optional(
          v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description('Number of results per page'),
          v.metadata({ default: 50 }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description('Filter monitors by name (case-insensitive substring match)'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/monitors', sValidator('json', CreateSearchMonitorParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/monitors/batch', sValidator('json', BatchMonitorsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/monitors/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitors/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) })),
    sValidator('json', UpdateSearchMonitorParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:id/trigger',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) })),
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description('Number of results per page'),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs/:runId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.description('The monitor ID')),
        runId: v.pipe(v.string(), v.description('The run ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
