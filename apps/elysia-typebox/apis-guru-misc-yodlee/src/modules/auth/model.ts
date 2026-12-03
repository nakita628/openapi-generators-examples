import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = { deleteApiKeyParams: t.Object({ key: t.String() }) } as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
