import { type } from 'arktype'

export const EventSchema = type({
  topic: type('string').describe('The topic that the event is published on'),
  payload: type('unknown').describe('The event payload'),
})

export type EventSchema = typeof EventSchema.infer

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
})

export type ErrorSchema = typeof ErrorSchema.infer
