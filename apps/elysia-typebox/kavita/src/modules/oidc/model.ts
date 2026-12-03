import { t, type UnwrapSchema } from 'elysia'

export const OidcModel = {
  getOidcLoginQuery: t.Object({ returnUrl: t.Optional(t.String({ default: '/' })) }),
} as const

export type OidcModel = { [k in keyof typeof OidcModel]: UnwrapSchema<(typeof OidcModel)[k]> }
