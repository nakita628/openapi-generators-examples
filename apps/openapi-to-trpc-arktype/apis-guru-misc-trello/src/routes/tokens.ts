import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensToken: t.procedure
    .input(type({ token: 'string', 'fields?': 'string', 'webhooks?': 'string', key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensToken: t.procedure.input(type({ token: 'string', key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokensTokenMember: t.procedure
    .input(type({ token: 'string', 'fields?': 'string', key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMemberField: t.procedure
    .input(type({ token: 'string', field: 'string', key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooks: t.procedure.input(type({ token: 'string', key: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTokensTokenWebhooks: t.procedure
    .input(
      type({
        token: 'string',
        key: 'string',
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model to be monitored'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensTokenWebhooks: t.procedure
    .input(
      type({
        token: 'string',
        key: 'string',
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model to be monitored'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooksIdWebhook: t.procedure
    .input(type({ token: 'string', idWebhook: 'string', key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenWebhooksIdWebhook: t.procedure
    .input(type({ token: 'string', idWebhook: 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenField: t.procedure
    .input(type({ token: 'string', field: 'string', key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
