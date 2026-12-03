import { t, type UnwrapSchema } from 'elysia'
import {
  EcommerceCustomersFilterSchema,
  EcommerceOrdersFilterSchema,
} from '../../components/schemas'

export const EcommerceModel = {
  customersAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(EcommerceCustomersFilterSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  customersAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  customersOneParams: t.Object({ id: t.String() }),
  customersOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  customersOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  ordersAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(EcommerceOrdersFilterSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  ordersAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  ordersOneParams: t.Object({ id: t.String() }),
  ordersOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  ordersOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  productsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  productsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  productsOneParams: t.Object({ id: t.String() }),
  productsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  productsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  storesOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  storesOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
} as const

export type EcommerceModel = {
  [k in keyof typeof EcommerceModel]: UnwrapSchema<(typeof EcommerceModel)[k]>
}
