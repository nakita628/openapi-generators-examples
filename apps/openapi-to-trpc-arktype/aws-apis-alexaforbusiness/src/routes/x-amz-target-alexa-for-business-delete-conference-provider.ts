import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteConferenceProviderRequestSchema,
  DeleteConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteConferenceProvider: t.procedure
    .input(DeleteConferenceProviderRequestSchema)
    .output(DeleteConferenceProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
