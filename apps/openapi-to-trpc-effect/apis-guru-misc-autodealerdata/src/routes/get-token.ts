import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const getTokenRouter = t.router({
  getGetToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(JSONWebTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(JSONWebTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
