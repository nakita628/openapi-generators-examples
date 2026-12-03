import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MemberFieldsSchema,
  MemberSchema,
  TokenFieldsSchema,
  TokenSchema,
  TrelloIDSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensToken: t.procedure
    .input(type({ token: 'string', 'fields?': TokenFieldsSchema, 'webhooks?': 'boolean' }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMember: t.procedure
    .input(type({ token: 'string', 'fields?': MemberFieldsSchema }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooks: t.procedure
    .input(type({ token: 'string' }))
    .output(type(WebhookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensTokenWebhooks: t.procedure
    .input(
      type({
        token: 'string',
        'description?': 'string',
        callbackURL: 'string.url',
        idModel: TrelloIDSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooksIdWebhook: t.procedure
    .input(type({ token: 'string', idWebhook: TrelloIDSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTokensTokenWebhooksIdWebhook: t.procedure
    .input(
      type({
        token: 'string',
        idWebhook: TrelloIDSchema,
        'description?': 'string',
        'callbackURL?': 'string.url',
        'idModel?': TrelloIDSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenWebhooksIdWebhook: t.procedure
    .input(type({ token: 'string', idWebhook: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
