import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PublicUserUpdateSchema, UserProvisionRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/users/2026-09',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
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
  .post('/settings/users/2026-09', tbValidator('json', UserProvisionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/roles', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/seats', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/teams', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/users/2026-09/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        idProperty: Type.Optional(
          Type.Union([Type.Literal('EMAIL'), Type.Literal('USER_ID')], { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/users/2026-09/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        idProperty: Type.Optional(
          Type.Union([Type.Literal('EMAIL'), Type.Literal('USER_ID')], { examples: [null] }),
        ),
      }),
    ),
    tbValidator('json', PublicUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/users/2026-09/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        idProperty: Type.Optional(
          Type.Union([Type.Literal('EMAIL'), Type.Literal('USER_ID')], { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
