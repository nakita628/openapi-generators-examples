import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTapesOutputSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTapes: t.procedure
    .input(type({ 'Limit?': 'string', 'Marker?': 'string', 'TapeARNs?': TapeARNsSchema }))
    .output(ListTapesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
