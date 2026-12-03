import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EndpointFeedbackRequestSchema } from '../components'

export const feedbackHandler = new Hono().post(
  '/feedback',
  sValidator('json', Schema.toStandardSchemaV1(EndpointFeedbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
