import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    sValidator(
      'query',
      v.object({
        search_term: v.pipe(v.string(), v.metadata({ examples: ['search_term'] })),
        from: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
        order_by: v.pipe(v.string(), v.metadata({ examples: [':asc'] })),
        status: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
        product_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', v.pipe(v.array(SaveMultipleReviewsRequestSchema), v.description(''))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.optional(v.array(v.pipe(v.string(), v.description('Review ID.'))), [
          '1',
          '2',
          'c66d8bc0-787c-11ec-82ac-028dd4526e77',
        ]),
        v.description('Array of reviews IDs.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
