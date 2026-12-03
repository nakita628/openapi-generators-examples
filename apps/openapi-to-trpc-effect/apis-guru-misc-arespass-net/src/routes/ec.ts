import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EcSchema } from '../components'

const t = initTRPC.create()

export const ecRouter = t.router({
  getEc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String,
          outputFormat: Schema.optionalKey(Schema.String),
          penalty: Schema.optionalKey(Schema.Number),
          reqId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EcSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
