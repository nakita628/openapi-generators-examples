import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegionRespSchema } from '../components'

const t = initTRPC.create()

export const getRegionsRouter = t.router({
  getGetRegions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegionRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
