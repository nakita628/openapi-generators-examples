import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const normAttorneyHandler = new Hono()
  .get(
    '/normAttorney/:normAttorneyId',
    tbValidator(
      'param',
      Type.Object({ normAttorneyId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normAttorney/:normAttorneyId/associatedNormJudges',
    tbValidator(
      'param',
      Type.Object({ normAttorneyId: Type.String({ minLength: 18, maxLength: 18 }) }),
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
    '/normAttorney/:normAttorneyId/associatedNormLawFirms',
    tbValidator(
      'param',
      Type.Object({ normAttorneyId: Type.String({ minLength: 18, maxLength: 18 }) }),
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
    '/normAttorney/:normAttorneyId/associatedNormParties',
    tbValidator(
      'param',
      Type.Object({ normAttorneyId: Type.String({ minLength: 18, maxLength: 18 }) }),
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
    '/normAttorney/:normAttorneyId/caseCountAnalyticsByOpposingNormAttorney',
    tbValidator(
      'param',
      Type.Object({ normAttorneyId: Type.String({ minLength: 18, maxLength: 18 }) }),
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
