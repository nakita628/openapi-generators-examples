import { t, type UnwrapSchema } from 'elysia'

export const RedirectModel = {
  getRedirectByNParams: t.Object({ n: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type RedirectModel = {
  [k in keyof typeof RedirectModel]: UnwrapSchema<(typeof RedirectModel)[k]>
}
