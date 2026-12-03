import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BusinessNameSchema } from '../components'

const t = initTRPC.create()

export const businessNamesRouter = t.router({
  getBusinessNames: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BusinessNameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
