import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAuthorize: t.procedure
    .input(
      type({
        response_type: 'string',
        client_id: 'string',
        redirect_uri: 'string',
        'state?': 'string',
        body: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthDeviceCode: t.procedure.input(type({ 'client_id?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthDeviceToken: t.procedure
    .input(type({ 'client_id?': 'string', 'client_secret?': 'string', 'code?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRevoke: t.procedure
    .input(type({ 'client_id?': 'string', 'client_secret?': 'string', 'token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthToken: t.procedure
    .input(
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'grant_type?': 'string',
        'redirect_uri?': 'string',
        'refresh_token?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
