import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/hub/get/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/get_full/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/pick/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/top',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        app: Type.Optional(Type.String()),
        kind: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
