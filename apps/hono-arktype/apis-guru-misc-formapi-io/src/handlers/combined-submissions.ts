import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const combinedSubmissionsHandler = new Hono()
  .get(
    '/combined_submissions',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/combined_submissions',
    sValidator(
      'json',
      type({
        'expires_in?': 'number.integer',
        'metadata?': type({}),
        'password?': 'string',
        submission_ids: 'string[]',
        'test?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/combined_submissions/:combined_submission_id',
    sValidator('param', type({ combined_submission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/combined_submissions/:combined_submission_id',
    sValidator('param', type({ combined_submission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
