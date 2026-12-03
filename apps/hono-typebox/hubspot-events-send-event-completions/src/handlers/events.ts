import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
} from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/2026-09/send',
    tbValidator('json', BehavioralEventHttpCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/send/batch',
    tbValidator('json', BatchedBehavioralEventHttpCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
