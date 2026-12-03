import { t, type UnwrapSchema } from 'elysia'

export const JsonModel = { getJsonQuery: t.Object({ namespace: t.Optional(t.String()) }) } as const

export type JsonModel = { [k in keyof typeof JsonModel]: UnwrapSchema<(typeof JsonModel)[k]> }
