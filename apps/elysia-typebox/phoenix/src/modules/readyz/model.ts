import { t, type UnwrapSchema } from 'elysia'

export const ReadyzModel = { check_readyz_readyz_getResponse200: t.Unknown() } as const

export type ReadyzModel = { [k in keyof typeof ReadyzModel]: UnwrapSchema<(typeof ReadyzModel)[k]> }
