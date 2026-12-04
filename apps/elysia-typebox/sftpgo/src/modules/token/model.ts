import { t, type UnwrapSchema } from 'elysia'

export const TokenModel = {
  get_tokenHeaders: t.Object({ 'x-sftpgo-otp': t.Optional(t.String()) }),
} as const

export type TokenModel = { [k in keyof typeof TokenModel]: UnwrapSchema<(typeof TokenModel)[k]> }
