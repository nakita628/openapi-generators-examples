import { t, type UnwrapSchema } from 'elysia'

export const AiAgentsModel = {
  get_ai_agentsQuery: t.Object({
    mode: t.Optional(t.Array(t.String())),
    fields: t.Optional(t.Array(t.String())),
    agent_state: t.Optional(t.Array(t.String())),
    include_box_default: t.Optional(t.Boolean({ default: false })),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_ai_agents_idParams: t.Object({ agent_id: t.String() }),
  get_ai_agents_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_ai_agents_idParams: t.Object({ agent_id: t.String() }),
  delete_ai_agents_idParams: t.Object({ agent_id: t.String() }),
} as const

export type AiAgentsModel = {
  [k in keyof typeof AiAgentsModel]: UnwrapSchema<(typeof AiAgentsModel)[k]>
}
