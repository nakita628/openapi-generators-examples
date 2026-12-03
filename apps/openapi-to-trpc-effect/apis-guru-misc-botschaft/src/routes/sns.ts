import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SnsMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const snsRouter = t.router({
  getSns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSns: t.procedure
    .input(Schema.toStandardSchemaV1(SnsMessageRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
