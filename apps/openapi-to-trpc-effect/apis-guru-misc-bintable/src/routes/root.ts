import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResponseItemSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bin: Schema.String, api_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ResponseItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
