import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { InviteuserSchema } from '../components'

export const organizationHandler = new Hono()
  .get(
    '/organization/activities',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
  .get('/organization/invited/users', (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/revoke/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/invitation/send', tbValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/:action/:email',
    tbValidator(
      'param',
      Type.Object({
        action: Type.Union([Type.Literal('resend'), Type.Literal('cancel')]),
        email: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/update/permissions', tbValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organization/user/:email/permissions',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
