import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateTopicOptionsSchema, UpdateTopicOptionsSchema } from '../components'

export const topicsHandler = new Hono()
  .get(
    '/topics',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/topics', sValidator('json', CreateTopicOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/topics/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/topics/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/topics/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
