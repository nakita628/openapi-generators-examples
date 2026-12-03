import { t, type UnwrapSchema } from 'elysia'
import { BillingGroupSchema, PaginationMetaSchema } from '../../components/schemas'

export const BillingGroupsModel = {
  listBillingGroupsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listBillingGroupsResponse200: t.Object({
    data: t.Optional(t.Array(BillingGroupSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createBillingGroupResponse200: t.Object({ data: t.Optional(BillingGroupSchema) }),
  retrieveBillingGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveBillingGroupResponse200: t.Object({ data: t.Optional(BillingGroupSchema) }),
  deleteBillingGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteBillingGroupResponse200: t.Object({ data: t.Optional(BillingGroupSchema) }),
  updateBillingGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateBillingGroupResponse200: t.Object({ data: t.Optional(BillingGroupSchema) }),
} as const

export type BillingGroupsModel = {
  [k in keyof typeof BillingGroupsModel]: UnwrapSchema<(typeof BillingGroupsModel)[k]>
}
