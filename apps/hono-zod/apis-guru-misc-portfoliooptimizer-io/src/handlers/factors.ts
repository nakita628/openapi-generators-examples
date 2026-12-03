import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const factorsHandler = new Hono().post(
  '/factors/residualization',
  sValidator(
    'json',
    z.object({
      factors: z
        .array(
          z.object({
            factorReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
              }),
          }),
        )
        .min(2),
      residualizedFactor: z
        .int()
        .min(1)
        .meta({ description: 'The index of the factor to residualize' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
