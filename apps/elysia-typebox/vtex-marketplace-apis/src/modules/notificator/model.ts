import { t, type UnwrapSchema } from 'elysia'

export const NotificatorModel = {
  InventoryNotificationParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    skuId: t.String({ default: '1234' }),
  }),
  InventoryNotificationQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  InventoryNotificationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  PriceNotificationParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    skuId: t.String({ default: '1234' }),
  }),
  PriceNotificationQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  PriceNotificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type NotificatorModel = {
  [k in keyof typeof NotificatorModel]: UnwrapSchema<(typeof NotificatorModel)[k]>
}
