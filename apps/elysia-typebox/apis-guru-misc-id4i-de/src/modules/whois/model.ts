import { t, type UnwrapSchema } from 'elysia'

export const WhoisModel = { resolveWhoIsEntryParams: t.Object({ id4n: t.String() }) } as const

export type WhoisModel = { [k in keyof typeof WhoisModel]: UnwrapSchema<(typeof WhoisModel)[k]> }
