import { t, type UnwrapSchema } from 'elysia'
import {
  DiscountSchema,
  DiscountIncludesSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../../components/schemas'

export const DiscountsModel = {
  listDiscountsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    include: t.Optional(t.Array(t.Literal('discount_group'))),
    code: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'archived'], {
          title: 'Status',
          description: 'Whether this entity can be used in Paddle.',
          default: undefined,
        }),
        { default: ['active'] },
      ),
    ),
    mode: t.Optional(
      t.UnionEnum(['standard', 'custom'], { title: 'DiscountMode', default: undefined }),
    ),
    discount_group_id: t.Optional(t.Array(t.String())),
  }),
  listDiscountsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listDiscountsResponse200: t.Object({
    data: t.Array(DiscountIncludesSchema),
    meta: PaginatedMetaSchema,
  }),
  createDiscountResponse201: t.Object({ data: DiscountSchema, meta: MetaSchema }),
  getDiscountParams: t.Object({ discount_id: t.String({ pattern: '^dsc_[a-z\\d]{26}$' }) }),
  getDiscountQuery: t.Object({ include: t.Optional(t.Array(t.Literal('discount_group'))) }),
  getDiscountResponse200: t.Object({ data: DiscountIncludesSchema, meta: MetaSchema }),
  updateDiscountParams: t.Object({ discount_id: t.String({ pattern: '^dsc_[a-z\\d]{26}$' }) }),
  updateDiscountResponse200: t.Object({ data: DiscountSchema, meta: MetaSchema }),
} as const

export type DiscountsModel = {
  [k in keyof typeof DiscountsModel]: UnwrapSchema<(typeof DiscountsModel)[k]>
}
