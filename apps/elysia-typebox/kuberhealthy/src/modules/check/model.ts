import { t, type UnwrapSchema } from 'elysia'

export const CheckModel = { postCheckHeaders: t.Object({ 'kh-run-uuid': t.String() }) } as const

export type CheckModel = { [k in keyof typeof CheckModel]: UnwrapSchema<(typeof CheckModel)[k]> }
