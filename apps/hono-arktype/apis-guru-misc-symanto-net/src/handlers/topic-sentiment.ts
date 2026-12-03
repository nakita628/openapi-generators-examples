import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PostRequestSchema } from '../components'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  sValidator('query', type({ 'domain?': "'Ecom' | 'Employee' | 'Hotel' | 'Restaurant'" })),
  sValidator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
