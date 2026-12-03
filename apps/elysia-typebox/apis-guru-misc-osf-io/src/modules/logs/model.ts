import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = { logs_readParams: t.Object({ log_id: t.String() }) } as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
