import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateApiKeySchema, PatchApiKeySchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys', tbValidator('json', CreateApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/keys/:uidOrKey', tbValidator('param', Type.Object({ uidOrKey: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/keys/:uidOrKey',
    tbValidator('param', Type.Object({ uidOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/:uidOrKey',
    tbValidator('param', Type.Object({ uidOrKey: Type.String() })),
    tbValidator('json', PatchApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
