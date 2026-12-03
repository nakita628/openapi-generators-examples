import { t, type UnwrapSchema } from 'elysia'

export const RelativeRedirectModel = {
  getRelativeRedirectByNParams: t.Object({ n: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type RelativeRedirectModel = {
  [k in keyof typeof RelativeRedirectModel]: UnwrapSchema<(typeof RelativeRedirectModel)[k]>
}
