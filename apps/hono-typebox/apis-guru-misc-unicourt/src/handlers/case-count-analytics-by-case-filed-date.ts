import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const caseCountAnalyticsByCaseFiledDateHandler = new Hono().get(
  '/caseCountAnalyticsByCaseFiledDate',
  tbValidator(
    'query',
    Type.Object({
      q: Type.Optional(Type.String({ maxLength: 2048 })),
      pageNumber: Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      groupBy: Type.Union([
        Type.Literal('Yearly'),
        Type.Literal('Quarterly'),
        Type.Literal('Monthly'),
        Type.Literal('Weekly'),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
