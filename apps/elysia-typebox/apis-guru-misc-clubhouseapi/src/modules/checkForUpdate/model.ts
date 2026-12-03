import { t, type UnwrapSchema } from 'elysia'

export const CheckForUpdateModel = {
  getCheck_for_updateQuery: t.Object({
    is_testflight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type CheckForUpdateModel = {
  [k in keyof typeof CheckForUpdateModel]: UnwrapSchema<(typeof CheckForUpdateModel)[k]>
}
