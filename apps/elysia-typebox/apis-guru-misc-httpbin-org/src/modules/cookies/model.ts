import { t, type UnwrapSchema } from 'elysia'

export const CookiesModel = {
  getCookiesDeleteQuery: t.Object({ freeform: t.Optional(t.String()) }),
  getCookiesSetQuery: t.Object({ freeform: t.Optional(t.String()) }),
  getCookiesSetByNameByValueParams: t.Object({ name: t.String(), value: t.String() }),
} as const

export type CookiesModel = {
  [k in keyof typeof CookiesModel]: UnwrapSchema<(typeof CookiesModel)[k]>
}
