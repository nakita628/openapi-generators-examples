import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EngineManifestSchema } from '../components'

const t = initTRPC.create()

export const engineManifestRouter = t.router({
  getEngineManifest: t.procedure
    .output(Schema.toStandardSchemaV1(EngineManifestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
