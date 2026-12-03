import { t, type UnwrapSchema } from 'elysia'

export const CustomerSupportModel = {
  customersAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  customersAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  customersAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  customersAddHeaders: t.Object({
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
  customersDeleteParams: t.Object({ id: t.String() }),
  customersDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  customersDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  customersUpdateParams: t.Object({ id: t.String() }),
  customersUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  customersUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
} as const

export type CustomerSupportModel = {
  [k in keyof typeof CustomerSupportModel]: UnwrapSchema<(typeof CustomerSupportModel)[k]>
}
