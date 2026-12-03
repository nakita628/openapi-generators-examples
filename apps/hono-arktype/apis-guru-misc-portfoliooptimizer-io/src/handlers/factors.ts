import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const factorsHandler = new Hono().post(
  '/factors/residualization',
  sValidator(
    'json',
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
  ),
  (c) => { throw new Error('Not implemented') },
)
