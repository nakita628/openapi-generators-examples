import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = { get_logsResponse200: t.String() } as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
