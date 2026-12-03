import { initTRPC, TRPCError } from '@trpc/server'
import { ConversionAccessTokenSchema, OauthAccessTokenSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthConversionToken: t.procedure.output(ConversionAccessTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthToken: t.procedure.output(OauthAccessTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthTokenRevoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
