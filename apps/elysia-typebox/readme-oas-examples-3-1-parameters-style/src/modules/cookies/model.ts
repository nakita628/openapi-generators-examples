import { t, type UnwrapSchema } from 'elysia'

export const CookiesModel = {
  cookies_standardCookie: t.Cookie({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.ArrayQuery(t.String())),
    object: t.Optional(
      t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
} as const

export type CookiesModel = {
  [k in keyof typeof CookiesModel]: UnwrapSchema<(typeof CookiesModel)[k]>
}
