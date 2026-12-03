import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyDefaultCreditSpecificationRouter = t.router({
  getActionModifyDefaultCreditSpecification: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InstanceFamily: "'t2' | 't3' | 't3a' | 't4g'",
        CpuCredits: 'string',
        Action: "'ModifyDefaultCreditSpecification'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDefaultCreditSpecification: t.procedure
    .input(type({ Action: "'ModifyDefaultCreditSpecification'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
