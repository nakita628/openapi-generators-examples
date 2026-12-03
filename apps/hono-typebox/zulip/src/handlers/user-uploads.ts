import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userUploadsHandler = new Hono()
  .post(
    '/user_uploads',
    tbValidator(
      'form',
      Type.Object({ filename: Type.Optional(Type.String({ examples: ['/path/to/file'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_uploads/:realm_id_str/:filename',
    tbValidator(
      'param',
      Type.Object({
        realm_id_str: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        filename: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
