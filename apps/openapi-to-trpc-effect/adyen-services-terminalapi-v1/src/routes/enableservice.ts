import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableServiceRequestSchema, EnableServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const enableserviceRouter = t.router({
  postEnableservice: t.procedure
    .input(Schema.toStandardSchemaV1(EnableServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
