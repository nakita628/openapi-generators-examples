import { t, type UnwrapSchema } from 'elysia'

export const FactorsModel = {
  postFactorsResidualizationBody: t.Object({
    factors: t.Array(
      t.Object({
        factorReturns: t.Array(t.Number(), {
          minItems: 2,
          description:
            'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
        }),
      }),
      { minItems: 2 },
    ),
    residualizedFactor: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The index of the factor to residualize',
    }),
  }),
  postFactorsResidualizationResponse200: t.Object({
    residualizedFactorReturns: t.Array(t.Number(), {
      description:
        'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
    }),
  }),
} as const

export type FactorsModel = {
  [k in keyof typeof FactorsModel]: UnwrapSchema<(typeof FactorsModel)[k]>
}
