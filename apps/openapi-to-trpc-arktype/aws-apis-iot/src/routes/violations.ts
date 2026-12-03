import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PutVerificationStateOnViolationResponseSchema } from '../components'

const t = initTRPC.create()

export const violationsRouter = t.router({
  postViolationsVerificationStateViolationId: t.procedure
    .input(
      type({
        violationId: type('string')
          .and(/[a-zA-Z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        verificationState: type(
          "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
        ).describe('The verification state of the violation.'),
        'verificationStateDescription?': type('string')
          .and(/[^\p{Cntrl}]*/u)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the verification state of the violation (detect alarm).'),
      }),
    )
    .output(PutVerificationStateOnViolationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
