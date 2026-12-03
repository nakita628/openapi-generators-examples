import { t, type UnwrapSchema } from 'elysia'

export const PromotionsModel = {
  listPromotionsQuery: t.Object({
    mixin: t.Optional(t.Array(t.Literal('related_links'))),
    context: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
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
    pid: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    promoted_by: t.Optional(t.Array(t.String())),
    promoted_for: t.Optional(t.Array(t.String())),
    q: t.Optional(t.String()),
    status: t.Optional(t.Array(t.Literal('current'))),
  }),
} as const

export type PromotionsModel = {
  [k in keyof typeof PromotionsModel]: UnwrapSchema<(typeof PromotionsModel)[k]>
}
