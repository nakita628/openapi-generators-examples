import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    sValidator(
      'query',
      type({
        search_term: 'string',
        from: 'string',
        to: 'string',
        order_by: 'string',
        status: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        product_id: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type(SaveMultipleReviewsRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type(type('string').describe('Review ID.')).array().describe('Array of reviews IDs.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
