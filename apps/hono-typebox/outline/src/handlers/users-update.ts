import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  tbValidator(
    'json',
    Type.Object({
      name: Type.Optional(Type.String({ maxLength: 255 })),
      language: Type.Optional(Type.String()),
      avatarUrl: Type.Optional(Type.String({ format: 'uri' })),
      preferences: Type.Optional(
        Type.Object(
          {
            sidebarSectionOrder: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('starred'),
                  Type.Literal('shared'),
                  Type.Literal('collections'),
                ]),
                {
                  description:
                    'The order in which the top-level sections appear in the sidebar of the app UI.',
                },
              ),
            ),
          },
          {
            description:
              'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
