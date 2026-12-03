import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const labelHandler = new Hono().get(
  '/label/:name/values',
  tbValidator('param', Type.Object({ name: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      start: Type.Optional(
        Type.Union(
          [
            Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ],
          { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
        ),
      ),
      end: Type.Optional(
        Type.Union(
          [
            Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ],
          { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
        ),
      ),
      'match[]': Type.Optional(Type.Array(Type.String())),
      limit: Type.Optional(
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
