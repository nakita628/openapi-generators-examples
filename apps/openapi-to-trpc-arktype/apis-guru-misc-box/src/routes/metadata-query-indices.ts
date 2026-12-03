import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetadataQueryIndicesSchema } from '../components'

const t = initTRPC.create()

export const metadataQueryIndicesRouter = t.router({
  getMetadataQueryIndices: t.procedure
    .input(type({ scope: "'global' | 'enterprise'", template_key: 'string' }))
    .output(MetadataQueryIndicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
