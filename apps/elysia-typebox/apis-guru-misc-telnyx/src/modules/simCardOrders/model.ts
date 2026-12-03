import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, SIMCardOrderSchema } from '../../components/schemas'

export const SimCardOrdersModel = {
  SimCardOrdersGetQuery: t.Object({
    'filter[created_at]': t.Optional(t.String({ example: '2018-02-02T22:25:27.521Z' })),
    'filter[updated_at]': t.Optional(t.String({ example: '2018-02-02T22:25:27.521Z' })),
    'filter[quantity]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 21 })),
    'filter[cost.amount]': t.Optional(t.String({ example: '2.53' })),
    'filter[cost.currency]': t.Optional(t.String({ example: 'USD' })),
    'filter[address.id]': t.Optional(t.String({ example: '1293384261075731499' })),
    'filter[address.street_address]': t.Optional(t.String({ example: '311 W Superior St' })),
    'filter[address.extended_address]': t.Optional(t.String({ example: 'Suite 504' })),
    'filter[address.locality]': t.Optional(t.String({ example: 'Chicago' })),
    'filter[address.administrative_area]': t.Optional(t.String({ example: 'IL' })),
    'filter[address.country_code]': t.Optional(t.String({ example: 'US' })),
    'filter[address.postal_code]': t.Optional(t.String({ example: '60654' })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  SimCardOrdersGetResponse200: t.Object({
    data: t.Optional(t.Array(SIMCardOrderSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  SimCardOrdersPostResponse200: t.Object({ data: t.Optional(SIMCardOrderSchema) }),
  SimCardOrderGetParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardOrderGetResponse200: t.Object({ data: t.Optional(SIMCardOrderSchema) }),
} as const

export type SimCardOrdersModel = {
  [k in keyof typeof SimCardOrdersModel]: UnwrapSchema<(typeof SimCardOrdersModel)[k]>
}
