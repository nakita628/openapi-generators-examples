import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCloudsResponseSchema } from '../components'

const t = initTRPC.create()

export const cloudsRouter = t.router({
  getClouds: t.procedure.output(Schema.toStandardSchemaV1(ListCloudsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
