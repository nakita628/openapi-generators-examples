import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPublicServiceTypesResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceTypesRouter = t.router({
  getServiceTypes: t.procedure
    .output(Schema.toStandardSchemaV1(ListPublicServiceTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
