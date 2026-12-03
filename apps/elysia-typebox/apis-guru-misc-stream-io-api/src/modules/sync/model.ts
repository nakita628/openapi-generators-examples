import { t, type UnwrapSchema } from 'elysia'

export const SyncModel = {
  SyncQuery: t.Object({
    with_inaccessible_cids: t.Optional(
      t.Boolean({
        title: 'With inaccessible CIDs',
        description: "If set to true this will add 'inaccessible_cids' to response type",
      }),
    ),
    watch: t.Optional(
      t.Boolean({
        title: 'Watch synced channels',
        description:
          'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
      }),
    ),
    client_id: t.Optional(t.String()),
    connection_id: t.Optional(t.String()),
  }),
} as const

export type SyncModel = { [k in keyof typeof SyncModel]: UnwrapSchema<(typeof SyncModel)[k]> }
