import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OffsetSchema, SalesLineSchema } from '../components'

export const anythingHandler = new Hono()
  .get('/anything', (c) => { throw new Error('Not implemented') })
  .put(
    '/anything',
    sValidator(
      'header',
      type({
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'stock?': type({
                'test_param?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SalesLineSchema).array(),
                ),
              }),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything', sValidator('json', type({ 'circular?': OffsetSchema })), (c) => { throw new Error('Not implemented') })
