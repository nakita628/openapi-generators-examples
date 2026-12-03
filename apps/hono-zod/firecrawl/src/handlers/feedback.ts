import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EndpointFeedbackRequestSchema } from '../components'

export const feedbackHandler = new Hono().post(
  '/feedback',
  sValidator('json', EndpointFeedbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
