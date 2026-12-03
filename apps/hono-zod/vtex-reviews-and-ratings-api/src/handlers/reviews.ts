import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    sValidator(
      'query',
      z.object({
        search_term: z.string().meta({ examples: ['search_term'] }),
        from: z.string().meta({ examples: ['0'] }),
        to: z.string().meta({ examples: ['3'] }),
        order_by: z.string().meta({ examples: [':asc'] }),
        status: z.stringbool().meta({ examples: [true] }),
        product_id: z.string().meta({ examples: ['1'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', z.array(SaveMultipleReviewsRequestSchema).meta({ description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .array(z.string().meta({ description: 'Review ID.' }))
        .default(['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77'])
        .meta({ description: 'Array of reviews IDs.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
