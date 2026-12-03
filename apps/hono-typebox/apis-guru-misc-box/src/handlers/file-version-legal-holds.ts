import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const fileVersionLegalHoldsHandler = new Hono()
  .get(
    '/file_version_legal_holds',
    tbValidator(
      'query',
      Type.Object({
        policy_id: Type.String(),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_legal_holds/:file_version_legal_hold_id',
    tbValidator('param', Type.Object({ file_version_legal_hold_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
