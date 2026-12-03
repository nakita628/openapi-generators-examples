import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EndpointFeedbackRequestSchema } from '../components'

export const feedbackHandler = new Hono().post(
  '/feedback',
  tbValidator('json', EndpointFeedbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
