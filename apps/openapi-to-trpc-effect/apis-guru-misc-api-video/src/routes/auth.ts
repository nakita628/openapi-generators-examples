import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccessTokenSchema,
  AuthenticatePayloadSchema,
  RefreshTokenPayloadSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatePayloadSchema))
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshTokenPayloadSchema))
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
