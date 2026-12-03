import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = { StatusQuery: t.Object({ msg_id: t.String() }) } as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
