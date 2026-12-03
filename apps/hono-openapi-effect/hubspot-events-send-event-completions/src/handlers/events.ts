import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
  ErrorResponse,
} from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/2026-09/send',
    describeRoute({
      tags: ['Basic'],
      summary: 'Send a custom event occurrence',
      description: 'Send data for a single custom event occurrence.',
      operationId: 'post-/events/2026-09/send_send',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['analytics.behavioral_events.send'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BehavioralEventHttpCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/send/batch',
    describeRoute({
      tags: ['Batch'],
      summary: 'Send a batch of event occurrences',
      description: 'Send multiple event occurrences at once.',
      operationId: 'post-/events/2026-09/send/batch_send',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['analytics.behavioral_events.send'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchedBehavioralEventHttpCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
