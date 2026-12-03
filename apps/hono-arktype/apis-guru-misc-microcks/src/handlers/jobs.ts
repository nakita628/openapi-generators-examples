import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImportJobSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/jobs', sValidator('json', ImportJobSchema), (c) => { throw new Error('Not implemented') })
  .get('/jobs/count', (c) => { throw new Error('Not implemented') })
  .get('/jobs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/jobs/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ImportJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/jobs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/activate', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/start', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/stop', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
