import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WebauthnCreateBodySchema, WebauthnAssertBodySchema } from '../components'

export const webauthnHandler = new Hono()
  .post('/webauthn/create', tbValidator('json', WebauthnCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webauthn/list',
    tbValidator(
      'query',
      Type.Object({
        rp_id: Type.Optional(Type.String()),
        item_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webauthn/assert', tbValidator('json', WebauthnAssertBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webauthn/delete',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
