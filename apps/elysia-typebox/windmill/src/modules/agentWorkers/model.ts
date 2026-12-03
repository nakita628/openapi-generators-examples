import { t, type UnwrapSchema } from 'elysia'

export const AgentWorkersModel = {
  createAgentTokenBody: t.Object({
    worker_group: t.String(),
    tags: t.Array(t.String()),
    exp: t.Integer({ maximum: 9007199254740991 }),
  }),
  createAgentTokenResponse200: t.String(),
  blacklistAgentTokenBody: t.Object({
    token: t.String({ description: 'The agent token to blacklist' }),
    expires_at: t.Optional(
      t.Date({ description: 'Optional expiration date for the blacklist entry' }),
    ),
  }),
  removeBlacklistAgentTokenBody: t.Object({
    token: t.String({ description: 'The agent token to remove from blacklist' }),
  }),
  listBlacklistedAgentTokensQuery: t.Object({
    include_expired: t.Optional(t.Boolean({ default: false })),
  }),
  listBlacklistedAgentTokensResponse200: t.Array(
    t.Object({
      token: t.String({ description: 'The blacklisted token (without prefix)' }),
      expires_at: t.Date({ description: 'When the blacklist entry expires' }),
      blacklisted_at: t.Date({ description: 'When the token was blacklisted' }),
      blacklisted_by: t.String({ description: 'Email of the user who blacklisted the token' }),
    }),
  ),
  getMinVersionResponse200: t.String({
    description: 'Minimum semantic version across all workers (e.g. "1.583.0")',
  }),
} as const

export type AgentWorkersModel = {
  [k in keyof typeof AgentWorkersModel]: UnwrapSchema<(typeof AgentWorkersModel)[k]>
}
