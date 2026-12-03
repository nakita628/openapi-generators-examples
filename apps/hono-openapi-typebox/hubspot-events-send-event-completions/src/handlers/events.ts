import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('json', toStandardSchemaV1(BehavioralEventHttpCompletionRequestSchema)),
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
    validator('json', toStandardSchemaV1(BatchedBehavioralEventHttpCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
