import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const factorsHandler = new Hono().post(
  '/factors/residualization',
  tbValidator(
    'json',
    Type.Object({
      factors: Type.Array(
        Type.Object({
          factorReturns: Type.Array(Type.Number(), {
            minItems: 2,
            description:
              'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
          }),
        }),
        { minItems: 2 },
      ),
      residualizedFactor: Type.Integer({
        minimum: 1,
        description: 'The index of the factor to residualize',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
