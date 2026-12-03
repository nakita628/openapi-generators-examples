import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'status?': type("'active' | 'paused' | 'disabled'").describe('Filter monitors by status'),
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Filter monitors by name (case-insensitive substring match)'),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/monitors', sValidator('json', CreateSearchMonitorParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/monitors/batch', sValidator('json', BatchMonitorsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/monitors/:id',
    sValidator('param', type({ id: type('string').describe('The monitor ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:id',
    sValidator('param', type({ id: type('string').describe('The monitor ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitors/:id',
    sValidator('param', type({ id: type('string').describe('The monitor ID') })),
    sValidator('json', UpdateSearchMonitorParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:id/trigger',
    sValidator('param', type({ id: type('string').describe('The monitor ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs',
    sValidator('param', type({ id: type('string').describe('The monitor ID') })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs/:runId',
    sValidator(
      'param',
      type({
        id: type('string').describe('The monitor ID'),
        runId: type('string').describe('The run ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
