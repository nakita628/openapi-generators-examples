import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStudiosOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStudiosRouter = t.router({
  postXAmzTargetElasticMapReduceListStudios: t.procedure
    .input(type({ 'Marker?': 'string' }))
    .output(ListStudiosOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
