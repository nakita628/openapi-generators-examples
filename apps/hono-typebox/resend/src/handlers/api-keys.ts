import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateApiKeyRequestSchema, UpdateApiKeyRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api-keys', tbValidator('json', CreateApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api-keys/:api_key_id',
    tbValidator('param', Type.Object({ api_key_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:api_key_id',
    tbValidator('param', Type.Object({ api_key_id: Type.String() })),
    tbValidator('json', UpdateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
