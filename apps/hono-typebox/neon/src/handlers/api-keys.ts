import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApiKeyCreateRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get('/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/api_keys', tbValidator('json', ApiKeyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api_keys/:key_id',
    tbValidator(
      'param',
      Type.Object({
        key_id: Codec(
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
