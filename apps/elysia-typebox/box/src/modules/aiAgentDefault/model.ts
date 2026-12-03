import { t, type UnwrapSchema } from 'elysia'

export const AiAgentDefaultModel = {
  get_ai_agent_defaultQuery: t.Object({
    mode: t.UnionEnum(['ask', 'text_gen', 'extract', 'extract_structured'], { default: undefined }),
    language: t.Optional(t.String()),
    model: t.Optional(t.String()),
  }),
} as const

export type AiAgentDefaultModel = {
  [k in keyof typeof AiAgentDefaultModel]: UnwrapSchema<(typeof AiAgentDefaultModel)[k]>
}
