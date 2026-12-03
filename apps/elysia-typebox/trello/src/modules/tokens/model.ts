import { t, type UnwrapSchema } from 'elysia'
import { WebhookSchema } from '../../components/schemas'

export const TokensModel = {
  getTokensTokenParams: t.Object({ token: t.String() }),
  getTokensTokenQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(['identifier', 'idMember', 'dateCreated', 'dateExpires', 'permissions'], {
        default: 'all',
      }),
    ),
    webhooks: t.Optional(t.Boolean({ default: false })),
  }),
  getTokensTokenMemberParams: t.Object({ token: t.String() }),
  getTokensTokenMemberQuery: t.Object({ fields: t.Optional(t.Literal('id', { default: 'all' })) }),
  getTokensTokenWebhooksParams: t.Object({ token: t.String() }),
  getTokensTokenWebhooksResponse200: t.Array(WebhookSchema),
  postTokensTokenWebhooksParams: t.Object({ token: t.String() }),
  postTokensTokenWebhooksQuery: t.Object({
    description: t.Optional(t.String()),
    callbackURL: t.String({ format: 'url' }),
    idModel: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getTokensTokenWebhooksIdwebhookParams: t.Object({
    token: t.String(),
    idWebhook: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  tokenstokenwebhooks1Params: t.Object({
    token: t.String(),
    idWebhook: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  tokenstokenwebhooks1Query: t.Object({
    description: t.Optional(t.String()),
    callbackURL: t.Optional(t.String({ format: 'url' })),
    idModel: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  deleteTokensTokenWebhooksIdwebhookParams: t.Object({
    token: t.String(),
    idWebhook: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteTokenParams: t.Object({ token: t.String() }),
} as const

export type TokensModel = { [k in keyof typeof TokensModel]: UnwrapSchema<(typeof TokensModel)[k]> }
