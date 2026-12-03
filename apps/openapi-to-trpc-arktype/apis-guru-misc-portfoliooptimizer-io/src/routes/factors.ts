import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const factorsRouter = t.router({
  postFactorsResidualization: t.procedure
    .input(
      type({
        factors: type(
          type(
            type({
              factorReturns: type('number[]')
                .and(type('unknown[] >= 2'))
                .describe(
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 2')),
        residualizedFactor: type('number.integer >= 1').describe(
          'The index of the factor to residualize',
        ),
      }),
    )
    .output(
      type({
        residualizedFactorReturns: type('number[]').describe(
          'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
