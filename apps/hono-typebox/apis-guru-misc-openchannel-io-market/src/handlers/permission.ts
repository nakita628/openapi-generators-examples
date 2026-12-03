import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('query', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission/apps/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String(),
        date: Type.Optional(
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
        ip: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission/apps/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('query', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
