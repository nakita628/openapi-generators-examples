import { t, type UnwrapSchema } from 'elysia'

export const OperatorModel = {
  GetOperatorAutopilotConfigurationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetOperatorAutopilotConfigurationHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PutOperatorAutopilotConfigurationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PutOperatorAutopilotConfigurationHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PutOperatorAutopilotConfigurationResponse200: t.Boolean(),
  GetOperatorAutopilotHealthQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetOperatorAutopilotHealthHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetOperatorRaftConfigurationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetOperatorRaftConfigurationHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  DeleteOperatorRaftPeerQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  DeleteOperatorRaftPeerHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetOperatorSchedulerConfigurationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetOperatorSchedulerConfigurationHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostOperatorSchedulerConfigurationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostOperatorSchedulerConfigurationHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type OperatorModel = {
  [k in keyof typeof OperatorModel]: UnwrapSchema<(typeof OperatorModel)[k]>
}
