import { t, type UnwrapSchema } from 'elysia'

export const NvinfoModel = { nvinfo_nvinfo_getResponse200: t.Unknown() } as const

export type NvinfoModel = { [k in keyof typeof NvinfoModel]: UnwrapSchema<(typeof NvinfoModel)[k]> }
