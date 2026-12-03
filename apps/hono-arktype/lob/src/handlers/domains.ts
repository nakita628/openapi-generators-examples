import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DomainsSchema } from '../components'

export const domainsHandler = new Hono()
  .get('/domains/:domain_id', sValidator('param', type({ domain_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/domains/:domain_id', sValidator('param', type({ domain_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'status?': "'configured' | 'not_configured'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains', sValidator('json', DomainsSchema), sValidator('form', DomainsSchema), (c) => { throw new Error('Not implemented') })
