import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListConferenceProvidersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListConferenceProvidersRouter = t.router({
  postXAmzTargetAlexaForBusinessListConferenceProviders: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListConferenceProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
