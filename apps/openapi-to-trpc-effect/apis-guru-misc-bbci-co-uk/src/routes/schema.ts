import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchemaIblJson: t.procedure.output(Schema.toStandardSchemaV1(IblSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
