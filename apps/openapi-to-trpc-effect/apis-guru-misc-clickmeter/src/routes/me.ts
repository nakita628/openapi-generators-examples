import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiCoreDtoAccountingPlanSchema, ApiCoreDtoAccountingUserSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMePlan: t.procedure
    .output(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
