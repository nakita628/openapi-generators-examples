import { t, type UnwrapSchema } from 'elysia'

export const CollaborationWhitelistExemptTargetsModel = {
  get_collaboration_whitelist_exempt_targetsQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_collaboration_whitelist_exempt_targetsBody: t.Object({
    user: t.Object(
      { id: t.String({ example: '23522323', description: 'The ID of the user to exempt.' }) },
      { description: 'The user to exempt.' },
    ),
  }),
  get_collaboration_whitelist_exempt_targets_idParams: t.Object({
    collaboration_whitelist_exempt_target_id: t.String(),
  }),
  delete_collaboration_whitelist_exempt_targets_idParams: t.Object({
    collaboration_whitelist_exempt_target_id: t.String(),
  }),
} as const

export type CollaborationWhitelistExemptTargetsModel = {
  [k in keyof typeof CollaborationWhitelistExemptTargetsModel]: UnwrapSchema<
    (typeof CollaborationWhitelistExemptTargetsModel)[k]
  >
}
