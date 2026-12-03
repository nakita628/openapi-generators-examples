import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApiKeySchemaSchema } from '../components'

export const keysHandler = new Hono()
  .get('/keys', (c) => { throw new Error('Not implemented') })
  .post('/keys', tbValidator('json', ApiKeySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        keyId: Codec(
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
  .delete(
    '/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        keyId: Codec(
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
