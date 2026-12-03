import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  PortalAPILogControllerShowParams: t.Object({ log_id: t.String() }),
  PortalAPILogControllerIndexQuery: t.Object({
    type: t.String(),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    begin: t.Optional(t.String()),
    end: t.Optional(t.String()),
    actor_id: t.Optional(t.String()),
    actor_email: t.Optional(t.String()),
  }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
