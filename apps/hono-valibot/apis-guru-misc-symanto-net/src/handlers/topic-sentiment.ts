import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PostRequestSchema } from '../components'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  sValidator(
    'query',
    v.partial(v.object({ domain: v.picklist(['Ecom', 'Employee', 'Hotel', 'Restaurant']) })),
  ),
  sValidator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
