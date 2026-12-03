import { t, type UnwrapSchema } from 'elysia'

export const MasterBrandsModel = {
  listMasterbrandsQuery: t.Object({
    sort: t.Optional(t.Literal('mid')),
    sort_direction: t.Optional(t.Literal('ascending')),
    mixin: t.Optional(t.Array(t.Literal('images'))),
    mid: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 10 })),
    partner_id: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    partner_pid: t.Optional(
      t.Array(
        t.String({
          pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
          minLength: 8,
          default: 's0000001',
        }),
      ),
    ),
    q: t.Optional(t.String()),
  }),
} as const

export type MasterBrandsModel = {
  [k in keyof typeof MasterBrandsModel]: UnwrapSchema<(typeof MasterBrandsModel)[k]>
}
