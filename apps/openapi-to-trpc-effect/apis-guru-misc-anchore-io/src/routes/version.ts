import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServiceVersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.output(Schema.toStandardSchemaV1(ServiceVersionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
