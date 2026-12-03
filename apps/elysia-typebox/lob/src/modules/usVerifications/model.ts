import { t, type UnwrapSchema } from 'elysia'

export const UsVerificationsModel = {
  us_verificationQuery: t.Object({
    case: t.Optional(t.UnionEnum(['upper', 'proper'], { default: 'upper' })),
  }),
} as const

export type UsVerificationsModel = {
  [k in keyof typeof UsVerificationsModel]: UnwrapSchema<(typeof UsVerificationsModel)[k]>
}
