import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const factorsHandler = new Hono().post(
  '/factors/residualization',
  sValidator(
    'json',
    v.object({
      factors: v.pipe(
        v.array(
          v.object({
            factorReturns: v.pipe(
              v.pipe(v.array(v.number()), v.minLength(2)),
              v.description(
                'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
              ),
            ),
          }),
        ),
        v.minLength(2),
      ),
      residualizedFactor: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The index of the factor to residualize'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
