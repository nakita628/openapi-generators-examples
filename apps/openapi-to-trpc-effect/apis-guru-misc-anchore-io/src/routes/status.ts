import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatusResponseSchema } from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure.output(Schema.toStandardSchemaV1(StatusResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
