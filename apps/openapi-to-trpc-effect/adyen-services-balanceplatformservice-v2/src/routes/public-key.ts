import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const publicKeyRouter = t.router({
  getPublicKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          purpose: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
