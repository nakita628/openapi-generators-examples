import { t, type UnwrapSchema } from 'elysia'

export const CustompagesModel = {
  getCustomPagesQuery: t.Object({
    perPage: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getCustomPageParams: t.Object({ slug: t.String() }),
  updateCustomPageParams: t.Object({ slug: t.String() }),
  deleteCustomPageParams: t.Object({ slug: t.String() }),
} as const

export type CustompagesModel = {
  [k in keyof typeof CustompagesModel]: UnwrapSchema<(typeof CustompagesModel)[k]>
}
