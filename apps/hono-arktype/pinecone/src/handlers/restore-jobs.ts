import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restoreJobsHandler = new Hono()
  .get(
    '/restore-jobs',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'paginationToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/restore-jobs/:job_id', sValidator('param', type({ job_id: 'string' })), (c) => { throw new Error('Not implemented') })
