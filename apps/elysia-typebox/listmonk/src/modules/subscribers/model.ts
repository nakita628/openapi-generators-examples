import { t, type UnwrapSchema } from 'elysia'
import { BounceSchema, SubscriberSchema } from '../../components/schemas'

export const SubscribersModel = {
  getSubscribersQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    per_page: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Number of items to return per page' }),
        t.Literal('all', { description: 'Return all results without pagination' }),
      ]),
    ),
    query: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['name', 'status', 'created_at', 'updated_at'], { default: undefined }),
    ),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    subscription_status: t.Optional(t.String()),
    list_id: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  }),
  getSubscribersResponse200: t.Object({
    data: t.Optional(
      t.Object({
        results: t.Optional(t.Array(SubscriberSchema)),
        query: t.Optional(t.String()),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  createSubscriberResponse200: t.Object({ data: t.Optional(SubscriberSchema) }),
  deleteSubscriberByListQuery: t.Object({ id: t.String() }),
  deleteSubscriberByListResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  getSubscriberByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSubscriberByIdResponse200: t.Object({ data: t.Optional(SubscriberSchema) }),
  updateSubscriberByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateSubscriberByIdResponse200: t.Object({ data: t.Optional(SubscriberSchema) }),
  deleteSubscriberByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteSubscriberByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  manageSubscriberListsResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  manageSubscriberListByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  manageSubscriberListByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  manageBlocklistBySubscriberListResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  manageBlocklistSubscribersByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  manageBlocklistSubscribersByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  exportSubscriberDataByIDParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSubscriberBouncesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSubscriberBouncesByIdResponse200: t.Object({ data: t.Optional(t.Array(BounceSchema)) }),
  deleteSubscriberBouncesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteSubscriberBouncesByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  subscriberSendOptinByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  subscriberSendOptinByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  deleteSubscriberByQueryResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  blocklistSubscribersQueryResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  manageSubscriberListsByQueryResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type SubscribersModel = {
  [k in keyof typeof SubscribersModel]: UnwrapSchema<(typeof SubscribersModel)[k]>
}
