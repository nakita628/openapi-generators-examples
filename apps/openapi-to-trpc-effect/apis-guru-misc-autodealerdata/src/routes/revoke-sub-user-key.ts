import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const revokeSubUserKeyRouter = t.router({
  putRevokeSubUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiID: Schema.String,
          apiKey: Schema.String,
          subUserKeyUUID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
