import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productsHandler = new Hono()
  .get('/products/reviews/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/products/reviews/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          body: v.pipe(v.string(), v.description('Content of the review')),
          rating: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rating from 1 to 5')),
          title: v.pipe(v.string(), v.description('Title for the review')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/:slug/reviews', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/products/:slug/reviews', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
