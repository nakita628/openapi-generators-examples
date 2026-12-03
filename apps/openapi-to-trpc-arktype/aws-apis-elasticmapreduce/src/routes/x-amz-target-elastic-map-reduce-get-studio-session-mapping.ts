import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetStudioSessionMappingInputSchema,
  GetStudioSessionMappingOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceGetStudioSessionMapping: t.procedure
    .input(GetStudioSessionMappingInputSchema)
    .output(GetStudioSessionMappingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
