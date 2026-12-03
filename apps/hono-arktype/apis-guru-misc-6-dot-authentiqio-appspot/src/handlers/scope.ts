import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scopeHandler = new Hono()
  .post(
    '/scope',
    sValidator(
      'query',
      type({
        'test?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scope/:job', sValidator('param', type({ job: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/scope/:job', sValidator('param', type({ job: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/scope/:job', sValidator('param', type({ job: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/scope/:job', sValidator('param', type({ job: 'string' })), (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/scope/:job', sValidator('param', type({ job: 'string' })), (c) => { throw new Error('Not implemented') })
