import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2Revoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2Token: t.procedure.output(Schema.toStandardSchemaV1(AccessTokenSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2TokenRefresh: t.procedure
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
