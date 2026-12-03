import { initTRPC, TRPCError } from '@trpc/server'
import {
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const employmentRouter = t.router({
  postEmploymentVerificationGet: t.procedure
    .input(EmploymentVerificationGetRequestSchema)
    .output(EmploymentVerificationGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
