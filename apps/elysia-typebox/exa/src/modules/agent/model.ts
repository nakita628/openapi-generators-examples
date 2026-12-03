import { t, type UnwrapSchema } from 'elysia'

export const AgentModel = {
  listAgentRunsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Number of results per page',
        default: 20,
      }),
    ),
    cursor: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9_.:-]+$',
        minLength: 1,
        maxLength: 200,
        description:
          'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
      }),
    ),
  }),
  createAgentRunHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'text/event-stream'], {
        description: 'Set to `text/event-stream` to receive server-sent events.',
        default: undefined,
      }),
    ),
    'exa-beta': t.Optional(
      t.String({
        description: 'Comma-separated beta feature tokens for opting into experimental features.',
      }),
    ),
  }),
  getAgentRunParams: t.Object({
    id: t.String({
      pattern: '^[A-Za-z0-9_.:-]+$',
      minLength: 1,
      maxLength: 200,
      description: 'Agent run ID.',
    }),
  }),
  deleteAgentRunParams: t.Object({
    id: t.String({
      pattern: '^[A-Za-z0-9_.:-]+$',
      minLength: 1,
      maxLength: 200,
      description: 'Agent run ID.',
    }),
  }),
  cancelAgentRunParams: t.Object({
    id: t.String({
      pattern: '^[A-Za-z0-9_.:-]+$',
      minLength: 1,
      maxLength: 200,
      description: 'Agent run ID.',
    }),
  }),
  stopAgentRunParams: t.Object({
    id: t.String({
      pattern: '^[A-Za-z0-9_.:-]+$',
      minLength: 1,
      maxLength: 200,
      description: 'Agent run ID.',
    }),
  }),
  listAgentRunEventsParams: t.Object({
    id: t.String({
      pattern: '^[A-Za-z0-9_.:-]+$',
      minLength: 1,
      maxLength: 200,
      description: 'Agent run ID.',
    }),
  }),
  listAgentRunEventsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Number of results per page',
        default: 20,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
      }),
    ),
  }),
  listAgentRunEventsHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'text/event-stream'], {
        description: 'Set to `text/event-stream` to receive server-sent events.',
        default: undefined,
      }),
    ),
    'last-event-id': t.Optional(
      t.String({ description: 'For SSE replay, return only events after this event ID.' }),
    ),
  }),
} as const

export type AgentModel = { [k in keyof typeof AgentModel]: UnwrapSchema<(typeof AgentModel)[k]> }
