import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SequenceFeatureSchema } from '../components'

const t = initTRPC.create()

export const genomeRouter = t.router({
  getGenomeFeaturesWithinBuildReferenceBeginEnd: t.procedure
    .input(type({ build: 'string', reference: 'string', begin: 'string', end: 'string' }))
    .output(type(SequenceFeatureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
