import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, PrivateWirelessGatewaySchema } from '../../components/schemas'

export const PrivateWirelessGatewaysModel = {
  getPrivateWirelessGatewaysQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[name]': t.Optional(t.String()),
    'filter[ip_range]': t.Optional(t.String()),
    'filter[region_code]': t.Optional(t.String()),
    'filter[created_at]': t.Optional(t.String()),
    'filter[updated_at]': t.Optional(t.String()),
  }),
  getPrivateWirelessGatewaysResponse200: t.Object({
    data: t.Optional(t.Array(PrivateWirelessGatewaySchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createPrivateWirelessGatewayBody: t.Object({
    name: t.String({
      example: 'My private wireless gateway',
      description: 'The private wireless gateway name.',
    }),
    network_id: t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'The identification of the related network resource.',
    }),
  }),
  createPrivateWirelessGatewayResponse202: t.Object({
    data: t.Optional(PrivateWirelessGatewaySchema),
  }),
  getPrivateWirelessGatewayParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  getPrivateWirelessGatewayResponse200: t.Object({
    data: t.Optional(PrivateWirelessGatewaySchema),
  }),
  deletePrivateWirelessGatewayParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  deletePrivateWirelessGatewayResponse200: t.Object({
    data: t.Optional(PrivateWirelessGatewaySchema),
  }),
} as const

export type PrivateWirelessGatewaysModel = {
  [k in keyof typeof PrivateWirelessGatewaysModel]: UnwrapSchema<
    (typeof PrivateWirelessGatewaysModel)[k]
  >
}
