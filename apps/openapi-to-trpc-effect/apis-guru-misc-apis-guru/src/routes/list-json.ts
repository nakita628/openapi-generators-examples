import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { APIsSchema } from '../components'

const t = initTRPC.create()

export const listJsonRouter = t.router({
  getListJson: t.procedure.output(Schema.toStandardSchemaV1(APIsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
