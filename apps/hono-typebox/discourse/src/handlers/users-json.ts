import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  tbValidator(
    'json',
    Type.Object(
      {
        name: Type.String(),
        email: Type.String(),
        password: Type.String(),
        username: Type.String(),
        active: Type.Optional(
          Type.Boolean({
            description:
              'This param requires an admin api key in the request\nheader or it will be ignored',
          }),
        ),
        approved: Type.Optional(Type.Boolean()),
        user_fields: Type.Optional(Type.Object({ '1': Type.Optional(Type.Boolean()) })),
        external_ids: Type.Optional(Type.Object({})),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
