import { t, type UnwrapSchema } from 'elysia'

export const ParentsModel = {
  get_parentsParams: t.Object({
    sha1: t.String(),
    count: t.Integer({ maximum: 9007199254740991 }),
    cursor: t.String(),
  }),
} as const

export type ParentsModel = {
  [k in keyof typeof ParentsModel]: UnwrapSchema<(typeof ParentsModel)[k]>
}
