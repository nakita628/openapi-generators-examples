import { Elysia, t } from 'elysia'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    BatchedBehavioralEventHttpCompletionRequest: BatchedBehavioralEventHttpCompletionRequestSchema,
    BehavioralEventHttpCompletionRequest: BehavioralEventHttpCompletionRequestSchema,
  })
  .post('/events/2026-09/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BehavioralEventHttpCompletionRequest',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Send a custom event occurrence',
      description: 'Send data for a single custom event occurrence.',
      operationId: 'post-/events/2026-09/send_send',
      security: [{ oauth2: ['analytics.behavioral_events.send'] }],
    },
  })
  .post('/events/2026-09/send/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchedBehavioralEventHttpCompletionRequest',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Send a batch of event occurrences',
      description: 'Send multiple event occurrences at once.',
      operationId: 'post-/events/2026-09/send/batch_send',
      security: [{ oauth2: ['analytics.behavioral_events.send'] }],
    },
  })
