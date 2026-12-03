import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateNegativeKeywordRequestSchema,
  UpdateNegativeKeywordRequestSchema,
} from '../components'

export const negativeKeywordHandler = new Hono()
  .get(
    '/negative_keyword',
    sValidator(
      'query',
      v.partial(
        v.object({
          ad_group_ids: v.string(),
          campaign_ids: v.string(),
          limit: v.string(),
          negative_keyword_status: v.string(),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/negative_keyword',
    sValidator(
      'json',
      v.pipe(
        CreateNegativeKeywordRequestSchema,
        v.description(
          'A type that defines the fields for the request to create a negative keyword.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/negative_keyword/:negative_keyword_id',
    sValidator('param', v.object({ negative_keyword_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/negative_keyword/:negative_keyword_id',
    sValidator('param', v.object({ negative_keyword_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateNegativeKeywordRequestSchema,
        v.description(
          'A type that defines the fields for the request to update a negative keyword.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
