import { initTRPC, TRPCError } from '@trpc/server'
import {
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityRouter = t.router({
  postIdentityGet: t.procedure
    .input(IdentityGetRequestSchema)
    .output(IdentityGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityMatch: t.procedure
    .input(IdentityMatchRequestSchema)
    .output(IdentityMatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
