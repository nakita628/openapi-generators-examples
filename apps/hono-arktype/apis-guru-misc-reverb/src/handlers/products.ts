import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productsHandler = new Hono()
  .get('/products/reviews/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/products/reviews/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'body?': type('string').describe('Content of the review'),
        'rating?': type('number.integer').describe('Rating from 1 to 5'),
        'title?': type('string').describe('Title for the review'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/:slug/reviews', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/products/:slug/reviews', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
