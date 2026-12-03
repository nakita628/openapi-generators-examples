import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema, PermissionSchema, UserSchema } from '../../components/schemas'

export const CollectionsAddUserModel = {
  collectionsAddUserBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Identifier for the collection' }),
    userId: t.String({
      format: 'uuid',
      description: 'Identifier for the user to add to the collection',
    }),
    permission: t.Optional(PermissionSchema),
    owner: t.Optional(
      t.Boolean({
        description:
          'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
      }),
    ),
  }),
  collectionsAddUserResponse200: t.Object({
    data: t.Optional(
      t.Object({
        users: t.Optional(t.Array(UserSchema)),
        memberships: t.Optional(t.Array(MembershipSchema)),
      }),
    ),
  }),
  collectionsAddUserResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsAddUserModel = {
  [k in keyof typeof CollectionsAddUserModel]: UnwrapSchema<(typeof CollectionsAddUserModel)[k]>
}
