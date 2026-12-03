import { t, type UnwrapSchema } from 'elysia'

export const VainfoModel = { vainfo_vainfo_getResponse200: t.Unknown() } as const

export type VainfoModel = { [k in keyof typeof VainfoModel]: UnwrapSchema<(typeof VainfoModel)[k]> }
