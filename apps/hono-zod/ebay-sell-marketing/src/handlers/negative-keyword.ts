import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateNegativeKeywordRequestSchema,
  UpdateNegativeKeywordRequestSchema,
} from '../components'

export const negativeKeywordHandler = new Hono()
  .get(
    '/negative_keyword',
    sValidator(
      'query',
      z.object({
        ad_group_ids: z.string().exactOptional(),
        campaign_ids: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        negative_keyword_status: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/negative_keyword',
    sValidator(
      'json',
      CreateNegativeKeywordRequestSchema.meta({
        description: 'A type that defines the fields for the request to create a negative keyword.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/negative_keyword/:negative_keyword_id',
    sValidator('param', z.object({ negative_keyword_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/negative_keyword/:negative_keyword_id',
    sValidator('param', z.object({ negative_keyword_id: z.string() })),
    sValidator(
      'json',
      UpdateNegativeKeywordRequestSchema.meta({
        description: 'A type that defines the fields for the request to update a negative keyword.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
