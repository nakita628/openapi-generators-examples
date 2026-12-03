import { t, type UnwrapSchema } from 'elysia'
import { DiscountGroupSchema, MetaSchema, PaginatedMetaSchema } from '../../components/schemas'

export const DiscountGroupsModel = {
  listDiscountGroupsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
  }),
  listDiscountGroupsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listDiscountGroupsResponse200: t.Object({
    data: t.Array(DiscountGroupSchema),
    meta: PaginatedMetaSchema,
  }),
  createDiscountGroupResponse201: t.Object({ data: DiscountGroupSchema, meta: MetaSchema }),
  getDiscountGroupParams: t.Object({
    discount_group_id: t.String({ pattern: '^dsg_[a-z\\d]{26}$' }),
  }),
  getDiscountGroupResponse200: t.Object({ data: DiscountGroupSchema, meta: MetaSchema }),
  updateDiscountGroupParams: t.Object({
    discount_group_id: t.String({ pattern: '^dsg_[a-z\\d]{26}$' }),
  }),
  updateDiscountGroupResponse200: t.Object({ data: DiscountGroupSchema, meta: MetaSchema }),
} as const

export type DiscountGroupsModel = {
  [k in keyof typeof DiscountGroupsModel]: UnwrapSchema<(typeof DiscountGroupsModel)[k]>
}
