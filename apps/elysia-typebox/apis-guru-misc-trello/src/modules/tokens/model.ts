import { t, type UnwrapSchema } from 'elysia'

export const TokensModel = {
  getTokensByTokenParams: t.Object({ token: t.String() }),
  getTokensByTokenQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    webhooks: t.Optional(t.String()),
    key: t.String(),
    token: t.String(),
  }),
  deleteTokensByTokenParams: t.Object({ token: t.String() }),
  deleteTokensByTokenQuery: t.Object({ key: t.String(), token: t.String() }),
  getTokensMemberByTokenParams: t.Object({ token: t.String() }),
  getTokensMemberByTokenQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getTokensMemberByTokenByFieldParams: t.Object({ token: t.String(), field: t.String() }),
  getTokensMemberByTokenByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  getTokensWebhooksByTokenParams: t.Object({ token: t.String() }),
  getTokensWebhooksByTokenQuery: t.Object({ key: t.String(), token: t.String() }),
  updateTokensWebhooksByTokenParams: t.Object({ token: t.String() }),
  updateTokensWebhooksByTokenQuery: t.Object({ key: t.String(), token: t.String() }),
  addTokensWebhooksByTokenParams: t.Object({ token: t.String() }),
  addTokensWebhooksByTokenQuery: t.Object({ key: t.String(), token: t.String() }),
  getTokensWebhooksByTokenByIdWebhookParams: t.Object({ token: t.String(), idWebhook: t.String() }),
  getTokensWebhooksByTokenByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  deleteTokensWebhooksByTokenByIdWebhookParams: t.Object({
    token: t.String(),
    idWebhook: t.String(),
  }),
  deleteTokensWebhooksByTokenByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  getTokensByTokenByFieldParams: t.Object({ token: t.String(), field: t.String() }),
  getTokensByTokenByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type TokensModel = { [k in keyof typeof TokensModel]: UnwrapSchema<(typeof TokensModel)[k]> }
