import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AdminSchema } from '../components'

export const adminsHandler = new Hono()
  .get(
    '/admins',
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
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['ASC'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admins', tbValidator('json', AdminSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admins/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admins/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admins/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admins/:username/2fa/disable',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/forgot-password',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/reset-password',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ code: Type.Optional(Type.String()), password: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
