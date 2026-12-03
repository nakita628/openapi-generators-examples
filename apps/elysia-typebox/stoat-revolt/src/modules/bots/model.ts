import { t, type UnwrapSchema } from 'elysia'

export const BotsModel = {
  fetch_public_fetch_public_botParams: t.Object({ bot_id: t.String() }),
  invite_invite_botParams: t.Object({ bot_id: t.String() }),
  invite_invite_botQuery: t.Object({
    permissions: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  invite_invite_botHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  fetch_fetch_botParams: t.Object({ bot_id: t.String() }),
  delete_delete_botParams: t.Object({ bot_id: t.String() }),
  edit_edit_botParams: t.Object({ bot_id: t.String() }),
  discover_discover_get_bot_discover_get_botParams: t.Object({ bot_id: t.String() }),
  discover_discover_add_bot_discover_add_botParams: t.Object({ bot_id: t.String() }),
  discover_discover_remove_bot_discover_remove_botParams: t.Object({ bot_id: t.String() }),
} as const

export type BotsModel = { [k in keyof typeof BotsModel]: UnwrapSchema<(typeof BotsModel)[k]> }
