import { t, type UnwrapSchema } from 'elysia'

export const RefreshTokenModel = { postRefresh_tokenBody: t.Object({}) } as const

export type RefreshTokenModel = {
  [k in keyof typeof RefreshTokenModel]: UnwrapSchema<(typeof RefreshTokenModel)[k]>
}
