import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAgentRunRequestSchema, AgentRunIdSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent/runs',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(AgentRunIdSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('text/event-stream')], {
            description: 'Set to `text/event-stream` to receive server-sent events.',
          }),
        ),
        'exa-beta': Type.Optional(
          Type.String({
            description:
              'Comma-separated beta feature tokens for opting into experimental features.',
          }),
        ),
      }),
    ),
    tbValidator('json', CreateAgentRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agent/runs/:id', tbValidator('param', Type.Object({ id: AgentRunIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/agent/runs/:id', tbValidator('param', Type.Object({ id: AgentRunIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/agent/runs/:id/cancel',
    tbValidator('param', Type.Object({ id: AgentRunIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/stop',
    tbValidator('param', Type.Object({ id: AgentRunIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id/events',
    tbValidator('param', Type.Object({ id: AgentRunIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.String({
            description:
              'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('text/event-stream')], {
            description: 'Set to `text/event-stream` to receive server-sent events.',
          }),
        ),
        'last-event-id': Type.Optional(
          Type.String({ description: 'For SSE replay, return only events after this event ID.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
