import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  getLogsResponse200: t.Object({ data: t.Optional(t.Array(t.String())) }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
