import { initTRPC, TRPCError } from '@trpc/server'
import {
  ProfileNetworkStatusGetRequestSchema,
  ProfileNetworkStatusGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const profileRouter = t.router({
  postProfileNetworkStatusGet: t.procedure
    .input(ProfileNetworkStatusGetRequestSchema)
    .output(ProfileNetworkStatusGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
