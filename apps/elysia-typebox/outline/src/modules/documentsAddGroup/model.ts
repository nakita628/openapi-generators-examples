import { t, type UnwrapSchema } from 'elysia'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../../components/schemas'

export const DocumentsAddGroupModel = {
  documentsAddGroupBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    groupId: t.String({ format: 'uuid' }),
    permission: t.Optional(PermissionSchema),
  }),
  documentsAddGroupResponse200: t.Object({
    data: t.Optional(
      t.Object({ groupMemberships: t.Optional(t.Array(CollectionGroupMembershipSchema)) }),
    ),
  }),
  documentsAddGroupResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsAddGroupModel = {
  [k in keyof typeof DocumentsAddGroupModel]: UnwrapSchema<(typeof DocumentsAddGroupModel)[k]>
}
