import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jobsHandler = new Hono()
  .get('/jobs/db_clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/completed/count_by_tag',
    sValidator(
      'query',
      type({
        'horizon_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'workspace_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
