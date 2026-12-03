import { t, type UnwrapSchema } from 'elysia'

export const InfoModel = { getInfoQuery: t.Object({ site: t.String() }) } as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }
