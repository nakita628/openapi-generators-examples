import { t, type UnwrapSchema } from 'elysia'

export const AbsoluteRedirectModel = {
  getAbsoluteRedirectByNParams: t.Object({ n: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type AbsoluteRedirectModel = {
  [k in keyof typeof AbsoluteRedirectModel]: UnwrapSchema<(typeof AbsoluteRedirectModel)[k]>
}
