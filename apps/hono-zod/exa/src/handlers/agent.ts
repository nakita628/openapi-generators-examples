import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAgentRunRequestSchema, AgentRunIdSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent/runs',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        cursor: AgentRunIdSchema.meta({
          description:
            'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs',
    sValidator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'text/event-stream'])
          .meta({ description: 'Set to `text/event-stream` to receive server-sent events.' })
          .exactOptional(),
        'exa-beta': z
          .string()
          .meta({
            description:
              'Comma-separated beta feature tokens for opting into experimental features.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateAgentRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id',
    sValidator('param', z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/runs/:id',
    sValidator('param', z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/cancel',
    sValidator('param', z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/stop',
    sValidator('param', z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id/events',
    sValidator('param', z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'text/event-stream'])
          .meta({ description: 'Set to `text/event-stream` to receive server-sent events.' })
          .exactOptional(),
        'last-event-id': z
          .string()
          .meta({ description: 'For SSE replay, return only events after this event ID.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
