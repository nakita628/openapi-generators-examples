import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const infoHandler = new Hono()
  .get('/info/client', (c) => { throw new Error('Not implemented') })
  .get('/info/system', (c) => { throw new Error('Not implemented') })
  .get('/info/database', (c) => { throw new Error('Not implemented') })
  .get('/info/ftl', (c) => { throw new Error('Not implemented') })
  .get('/info/host', (c) => { throw new Error('Not implemented') })
  .get('/info/sensors', (c) => { throw new Error('Not implemented') })
  .get('/info/version', (c) => { throw new Error('Not implemented') })
  .get('/info/messages', (c) => { throw new Error('Not implemented') })
  .delete(
    '/info/messages/:message_id',
    tbValidator(
      'param',
      Type.Object({
        message_id: Codec(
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
  .get('/info/messages/count', (c) => { throw new Error('Not implemented') })
  .get('/info/metrics', (c) => { throw new Error('Not implemented') })
  .get('/info/login', (c) => { throw new Error('Not implemented') })
