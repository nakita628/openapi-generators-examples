import { t, type UnwrapSchema } from 'elysia'

export const RedirectToModel = {
  getRedirectToQuery: t.Object({
    url: t.String(),
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  putRedirectToBody: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    url: t.String(),
  }),
  postRedirectToBody: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    url: t.String(),
  }),
} as const

export type RedirectToModel = {
  [k in keyof typeof RedirectToModel]: UnwrapSchema<(typeof RedirectToModel)[k]>
}
