import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const binHandler = new Hono()
  .get(
    '/bin/querybuilder.json',
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        'p.limit': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        '1_property': Type.String(),
        '1_property.value': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bin/querybuilder.json',
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        'p.limit': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        '1_property': Type.String(),
        '1_property.value': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
