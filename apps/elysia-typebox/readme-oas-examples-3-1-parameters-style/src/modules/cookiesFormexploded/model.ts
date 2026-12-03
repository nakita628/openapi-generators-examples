import { t, type UnwrapSchema } from 'elysia'

export const CookiesFormexplodedModel = {
  cookies_form_explodedCookie: t.Cookie({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.ArrayQuery(t.String())),
    object: t.Optional(
      t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
} as const

export type CookiesFormexplodedModel = {
  [k in keyof typeof CookiesFormexplodedModel]: UnwrapSchema<(typeof CookiesFormexplodedModel)[k]>
}
