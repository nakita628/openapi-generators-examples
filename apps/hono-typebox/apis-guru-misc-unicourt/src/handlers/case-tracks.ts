import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const caseTracksHandler = new Hono().get(
  '/caseTracks',
  tbValidator(
    'query',
    Type.Object({
      lastFetchDate: Type.Optional(
        Type.String({
          format: 'date-time',
          minLength: 25,
          maxLength: 25,
          examples: ['2022-03-08T10:17:56+00:00'],
        }),
      ),
      lastFetchDateWithUpdates: Type.Optional(
        Type.String({
          format: 'date-time',
          minLength: 25,
          maxLength: 25,
          examples: ['2022-03-08T10:17:56+00:00'],
        }),
      ),
      pageNumber: Type.Optional(
        Codec(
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
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
