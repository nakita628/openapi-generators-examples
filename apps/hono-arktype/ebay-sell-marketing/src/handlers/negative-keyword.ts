import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateNegativeKeywordRequestSchema,
  UpdateNegativeKeywordRequestSchema,
} from '../components'

export const negativeKeywordHandler = new Hono()
  .get(
    '/negative_keyword',
    sValidator(
      'query',
      type({
        'ad_group_ids?': 'string',
        'campaign_ids?': 'string',
        'limit?': 'string',
        'negative_keyword_status?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/negative_keyword',
    sValidator(
      'json',
      CreateNegativeKeywordRequestSchema.describe(
        'A type that defines the fields for the request to create a negative keyword.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/negative_keyword/:negative_keyword_id',
    sValidator('param', type({ negative_keyword_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/negative_keyword/:negative_keyword_id',
    sValidator('param', type({ negative_keyword_id: 'string' })),
    sValidator(
      'json',
      UpdateNegativeKeywordRequestSchema.describe(
        'A type that defines the fields for the request to update a negative keyword.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
