import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServicepackSchema } from '../components'

const t = initTRPC.create()

export const servicepacksRouter = t.router({
  getServicepacks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ServicepackSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
