import { t, type UnwrapSchema } from 'elysia'

export const CollaborationWhitelistEntriesModel = {
  get_collaboration_whitelist_entriesQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_collaboration_whitelist_entriesBody: t.Object({
    direction: t.UnionEnum(['inbound', 'outbound', 'both'], {
      example: 'inbound',
      description: 'The direction in which to allow collaborations.',
      default: undefined,
    }),
    domain: t.String({
      example: 'example.com',
      description: 'The domain to add to the list of allowed domains.',
    }),
  }),
  get_collaboration_whitelist_entries_idParams: t.Object({
    collaboration_whitelist_entry_id: t.String(),
  }),
  delete_collaboration_whitelist_entries_idParams: t.Object({
    collaboration_whitelist_entry_id: t.String(),
  }),
} as const

export type CollaborationWhitelistEntriesModel = {
  [k in keyof typeof CollaborationWhitelistEntriesModel]: UnwrapSchema<
    (typeof CollaborationWhitelistEntriesModel)[k]
  >
}
