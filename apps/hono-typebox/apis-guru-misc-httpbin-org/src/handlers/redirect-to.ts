import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    tbValidator(
      'query',
      Type.Object({
        url: Type.String(),
        status_code: Type.Optional(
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
  .put(
    '/redirect-to',
    tbValidator(
      'form',
      Type.Object({
        status_code: Type.Optional(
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
        url: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    tbValidator(
      'form',
      Type.Object({
        status_code: Type.Optional(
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
        url: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/redirect-to', (c) => { throw new Error('Not implemented') })
  .patch('/redirect-to', (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/redirect-to', (c) => { throw new Error('Not implemented') })
