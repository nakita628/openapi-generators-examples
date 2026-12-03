import { initTRPC, TRPCError } from '@trpc/server'
import {
  IdentificationTokenGenerationRequestSchema,
  IdentificationTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const visitorIdentificationRouter = t.router({
  postVisitorIdentification202609TokensCreate: t.procedure
    .input(IdentificationTokenGenerationRequestSchema)
    .output(IdentificationTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
