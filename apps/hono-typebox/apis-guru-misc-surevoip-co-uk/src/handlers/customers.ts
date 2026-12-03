import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const customersHandler = new Hono()
  .get('/customers', (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:account',
    tbValidator(
      'param',
      Type.Object({
        account: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements',
    tbValidator(
      'param',
      Type.Object({
        account: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    tbValidator('param', Type.Object({ announcement_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customers/:account/announcements/:announcement_id', (c) => { throw new Error('Not implemented') })
