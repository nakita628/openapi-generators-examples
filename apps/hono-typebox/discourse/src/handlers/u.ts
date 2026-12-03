import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const uHandler = new Hono()
  .get(
    '/u/:username.json',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username.json',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.Optional(Type.String()), external_ids: Type.Optional(Type.Object({})) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/by-external/:external_id.json',
    tbValidator('param', Type.Object({ external_id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/by-external/:provider/:external_id.json',
    tbValidator('param', Type.Object({ provider: Type.String(), external_id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/avatar/pick.json',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Literal('uploaded'),
              Type.Literal('custom'),
              Type.Literal('gravatar'),
              Type.Literal('current'),
            ]),
          ),
          upload_id: Type.Unknown(),
        }),
        Type.Object({
          type: Type.Optional(Type.Literal('associated_account')),
          associated_account_id: Type.Unknown(),
        }),
        Type.Object({ type: Type.Optional(Type.Literal('system')) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/email.json',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ email: Type.String({ format: 'email' }) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/username.json',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ new_username: Type.String() }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/:username/emails.json',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
