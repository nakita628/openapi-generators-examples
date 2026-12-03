import { t, type UnwrapSchema } from 'elysia'

export const CookiesFormnonexplodedModel = {
  cookies_form_nonExplodedCookie: t.Cookie({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.ArrayQuery(t.String())),
    object: t.Optional(
      t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
} as const

export type CookiesFormnonexplodedModel = {
  [k in keyof typeof CookiesFormnonexplodedModel]: UnwrapSchema<
    (typeof CookiesFormnonexplodedModel)[k]
  >
}
