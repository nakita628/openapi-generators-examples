import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
} from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/2026-09/send',
    sValidator('json', BehavioralEventHttpCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/send/batch',
    sValidator('json', BatchedBehavioralEventHttpCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
