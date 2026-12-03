import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PostRequestSchema } from '../components'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  sValidator(
    'query',
    z.object({ domain: z.enum(['Ecom', 'Employee', 'Hotel', 'Restaurant']).exactOptional() }),
  ),
  sValidator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
