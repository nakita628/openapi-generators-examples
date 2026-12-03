import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  logsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  logsGetParams: t.Object({ log_id: t.String({ format: 'uuid' }) }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
