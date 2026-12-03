import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const oralquestiontimesHandler = new Hono().get(
  '/oralquestiontimes/list',
  tbValidator(
    'query',
    Type.Object({
      'parameters.answeringDateStart': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.answeringDateEnd': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.deadlineDateStart': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.deadlineDateEnd': Type.Optional(Type.String({ format: 'date-time' })),
      'parameters.oralQuestionTimeId': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'parameters.answeringBodyIds': Type.Optional(
        Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      ),
      'parameters.skip': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'parameters.take': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
