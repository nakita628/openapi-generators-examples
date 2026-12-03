import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LocateSchema } from '../components'

export const locateHandler = new Hono().post(
  '/locate',
  tbValidator(
    'query',
    Type.Object({
      confidence: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '68' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 50,
              () => 'must be >= 50',
            ),
            (value) => Number(value) <= 99,
            () => 'must be <= 99',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      fallback: Type.Optional(
        Type.Array(
          Type.Union([Type.Literal('any'), Type.Literal('area'), Type.Literal('singleWifi')]),
        ),
      ),
      desired: Type.Optional(Type.Array(Type.Literal('altitude'))),
      required: Type.Optional(Type.Array(Type.Literal('altitude'))),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'content-encoding': Type.Optional(Type.Literal('gzip')),
      'x-request-id': Type.Optional(Type.String()),
    }),
  ),
  tbValidator('json', LocateSchema),
  (c) => { throw new Error('Not implemented') },
)
