import { t, type UnwrapSchema } from 'elysia'
import { ScopeDomainSchema, TokenAdminRelianceSchema } from '../../components/schemas'

export const TokensModel = {
  ListAvailableScopesResponse200: t.Array(ScopeDomainSchema),
  introspectTokenQuery: t.Object({
    workspace: t.Optional(t.String()),
    path: t.Optional(t.String()),
    method: t.Optional(t.String()),
  }),
  getTokenAdminRelianceBody: t.Object({
    workspace_ids: t.Optional(t.Array(t.String())),
    scopes: t.Optional(t.Array(t.String())),
    read_only: t.Optional(t.Boolean()),
  }),
  getTokenAdminRelianceResponse200: t.Array(TokenAdminRelianceSchema),
} as const

export type TokensModel = { [k in keyof typeof TokensModel]: UnwrapSchema<(typeof TokensModel)[k]> }
