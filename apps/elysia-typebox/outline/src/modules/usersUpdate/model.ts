import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, UserSchema } from '../../components/schemas'

export const UsersUpdateModel = {
  usersUpdateBody: t.Object({
    name: t.Optional(t.String({ maxLength: 255 })),
    language: t.Optional(t.String()),
    avatarUrl: t.Optional(t.String({ format: 'uri' })),
    preferences: t.Optional(
      t.Object(
        {
          sidebarSectionOrder: t.Optional(
            t.Array(t.UnionEnum(['starred', 'shared', 'collections'], { default: undefined }), {
              description:
                'The order in which the top-level sections appear in the sidebar of the app UI.',
            }),
          ),
        },
        {
          description:
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        },
      ),
    ),
  }),
  usersUpdateResponse200: t.Object({
    data: t.Optional(UserSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  usersUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersUpdateModel = {
  [k in keyof typeof UsersUpdateModel]: UnwrapSchema<(typeof UsersUpdateModel)[k]>
}
