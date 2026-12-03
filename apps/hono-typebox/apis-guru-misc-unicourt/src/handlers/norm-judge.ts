import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const normJudgeHandler = new Hono()
  .get(
    '/normJudge/:normJudgeId',
    tbValidator(
      'param',
      Type.Object({ normJudgeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormAttorneys',
    tbValidator(
      'param',
      Type.Object({ normJudgeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormLawFirms',
    tbValidator(
      'param',
      Type.Object({ normJudgeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormParties',
    tbValidator(
      'param',
      Type.Object({ normJudgeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
