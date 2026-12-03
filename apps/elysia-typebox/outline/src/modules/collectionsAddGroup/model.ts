import { t, type UnwrapSchema } from 'elysia'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../../components/schemas'

export const CollectionsAddGroupModel = {
  collectionsAddGroupBody: t.Object({
    id: t.String({ format: 'uuid' }),
    groupId: t.String({ format: 'uuid' }),
    permission: t.Optional(PermissionSchema),
  }),
  collectionsAddGroupResponse200: t.Object({
    data: t.Optional(
      t.Object({
        collectionGroupMemberships: t.Optional(t.Array(CollectionGroupMembershipSchema)),
      }),
    ),
  }),
  collectionsAddGroupResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsAddGroupModel = {
  [k in keyof typeof CollectionsAddGroupModel]: UnwrapSchema<(typeof CollectionsAddGroupModel)[k]>
}
