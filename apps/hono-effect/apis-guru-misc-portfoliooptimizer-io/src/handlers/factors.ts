import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const factorsHandler = new Hono().post(
  '/factors/residualization',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        factors: Schema.Array(
          Schema.Struct({
            factorReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
              }),
          }),
        ).check(Schema.isMinLength(2)),
        residualizedFactor: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
        ).annotate({ description: 'The index of the factor to residualize' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
