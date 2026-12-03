import { t, type UnwrapSchema } from 'elysia'

export const ChildrenModel = {
  get_childrenParams: t.Object({
    sha1: t.String(),
    count: t.Integer({ maximum: 9007199254740991 }),
    cursor: t.String(),
  }),
} as const

export type ChildrenModel = {
  [k in keyof typeof ChildrenModel]: UnwrapSchema<(typeof ChildrenModel)[k]>
}
