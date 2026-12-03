import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema, PermissionSchema, UserSchema } from '../../components/schemas'

export const DocumentsAddUserModel = {
  documentsAddUserBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    userId: t.String({ format: 'uuid' }),
    permission: t.Optional(PermissionSchema),
    owner: t.Optional(
      t.Boolean({
        description:
          'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
      }),
    ),
  }),
  documentsAddUserResponse200: t.Object({
    data: t.Optional(
      t.Object({
        users: t.Optional(t.Array(UserSchema)),
        memberships: t.Optional(t.Array(MembershipSchema)),
      }),
    ),
  }),
  documentsAddUserResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsAddUserModel = {
  [k in keyof typeof DocumentsAddUserModel]: UnwrapSchema<(typeof DocumentsAddUserModel)[k]>
}
