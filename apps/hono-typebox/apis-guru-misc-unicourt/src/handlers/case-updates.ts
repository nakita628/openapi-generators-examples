import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const caseUpdatesHandler = new Hono().get(
  '/caseUpdates',
  tbValidator(
    'query',
    Type.Object({
      caseId: Type.Optional(Type.String({ minLength: 18, maxLength: 18 })),
      requestedDate: Type.Optional(
        Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
      ),
      status: Type.Optional(
        Type.Union([
          Type.Literal('IN_PROGRESS'),
          Type.Literal('COMPLETE'),
          Type.Literal('FAILURE'),
        ]),
      ),
      pageNumber: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
