import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HealthInfoSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(Schema.toStandardSchemaV1(HealthInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
