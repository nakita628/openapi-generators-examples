import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

const t = initTRPC.create()

export const AuthRouter = t.router({
  getAuthKeys: t.procedure.output(AuthenticationInfoQueryResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthKeys: t.procedure
    .input(type({ app: type('string').describe('Name of the app using the authentication key.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysKey: t.procedure
    .input(type({ key: type('string').describe('The access token to delete.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPasswordResetProviders: t.procedure.output(type(NameIdPairSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthProviders: t.procedure.output(type(NameIdPairSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
