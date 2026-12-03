import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const numbersHandler = new Hono()
  .get('/numbers', (c) => { throw new Error('Not implemented') })
  .post(
    '/numbers/buy/:dedicated_number',
    tbValidator('param', Type.Object({ dedicated_number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/numbers/search/:country?:search=1&:search_type=2',
    tbValidator(
      'param',
      Type.Object({
        country: Type.String(),
        search: Type.String(),
        search_type: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
