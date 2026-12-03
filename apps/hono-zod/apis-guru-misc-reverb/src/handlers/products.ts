import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productsHandler = new Hono()
  .get('/products/reviews/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/products/reviews/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        body: z.string().meta({ description: 'Content of the review' }).exactOptional(),
        rating: z.int().meta({ description: 'Rating from 1 to 5' }).exactOptional(),
        title: z.string().meta({ description: 'Title for the review' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/:slug/reviews', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/products/:slug/reviews', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
