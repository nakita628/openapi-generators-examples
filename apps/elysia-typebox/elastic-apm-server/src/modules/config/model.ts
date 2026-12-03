import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  getAgentConfigQuery: t.Object({
    'service.name': t.String(),
    'service.environment': t.Optional(t.String()),
  }),
  getAgentConfigResponse200: t.Object({}),
  postAgentConfigBody: t.Object({
    CAPTURE_BODY: t.Optional(t.String({ example: 'off' })),
    service: t.Object({
      environment: t.Optional(t.String({ example: 'all' })),
      name: t.String({ example: 'test-service' }),
    }),
  }),
  postAgentConfigResponse200: t.Object({
    capture_body: t.Optional(
      t.UnionEnum(['off', 'errors', 'transactions', 'all'], {
        example: 'off',
        description:
          'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
        default: undefined,
      }),
    ),
    transaction_max_spans: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 500,
        description: 'The maximum number of spans that are recorded per transaction.',
      }),
    ),
    transaction_sample_rate: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        example: 0.3,
        description: 'The agent samples transactions at this rate.',
      }),
    ),
  }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
