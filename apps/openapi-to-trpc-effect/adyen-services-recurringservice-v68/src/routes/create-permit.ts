import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePermitRequestSchema, CreatePermitResultSchema } from '../components'

const t = initTRPC.create()

export const createPermitRouter = t.router({
  postCreatePermit: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePermitRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePermitResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
