import { t, type UnwrapSchema } from 'elysia'

export const AgentsModel = {
  legacyServerAgentChatParams: t.Object({ session_id: t.String({ title: 'Session Id' }) }),
  legacyServerAgentChatResponse200: t.Unknown(),
} as const

export type AgentsModel = { [k in keyof typeof AgentsModel]: UnwrapSchema<(typeof AgentsModel)[k]> }
