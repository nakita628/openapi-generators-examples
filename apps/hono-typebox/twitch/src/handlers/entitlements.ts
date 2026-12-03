import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdateDropsEntitlementsBodySchema } from '../components'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements/drops',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        user_id: Type.Optional(Type.String()),
        game_id: Type.Optional(Type.String()),
        fulfillment_status: Type.Optional(
          Type.Union([Type.Literal('CLAIMED'), Type.Literal('FULFILLED')]),
        ),
        after: Type.Optional(Type.String()),
        first: Type.Optional(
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
  .patch('/entitlements/drops', tbValidator('json', UpdateDropsEntitlementsBodySchema), (c) => { throw new Error('Not implemented') })
