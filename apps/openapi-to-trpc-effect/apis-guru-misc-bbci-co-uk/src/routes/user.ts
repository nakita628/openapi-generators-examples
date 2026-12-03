import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserPurchases: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identity_cookie: Schema.Number })))
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identity_cookie: Schema.Number })))
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWatching: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identity_cookie: Schema.Number })))
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
