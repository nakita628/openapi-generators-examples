import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const requestHandler = new Hono()
  .get('/request/:jobId', tbValidator('param', Type.Object({ jobId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/request/:match_id',
    tbValidator(
      'param',
      Type.Object({
        match_id: Codec(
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
