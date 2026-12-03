import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  SIMCardGroupSchema,
  SIMCardGroupActionSchema,
} from '../../components/schemas'

export const SimCardGroupsModel = {
  SimCardGroupsGetAllQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[name]': t.Optional(t.String({ format: 'uuid', example: 'My Test Group' })),
  }),
  SimCardGroupsGetAllResponse200: t.Object({
    data: t.Optional(t.Array(SIMCardGroupSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  SimCardGroupsPostResponse200: t.Object({ data: t.Optional(SIMCardGroupSchema) }),
  SimCardGroupsGetParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardGroupsGetResponse200: t.Object({ data: t.Optional(SIMCardGroupSchema) }),
  SimCardGroupDeleteParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardGroupDeleteResponse200: t.Object({ data: t.Optional(SIMCardGroupSchema) }),
  SimCardGroupUpdateParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardGroupUpdateResponse200: t.Object({ data: t.Optional(SIMCardGroupSchema) }),
  RemoveSIMCardGroupPrivateWirelessGatewayParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  RemoveSIMCardGroupPrivateWirelessGatewayResponse202: t.Object({
    data: t.Optional(SIMCardGroupActionSchema),
  }),
  SetSIMCardGroupPrivateWirelessGatewayParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SetSIMCardGroupPrivateWirelessGatewayBody: t.Object({
    private_wireless_gateway_id: t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'The identification of the related Private Wireless Gateway resource.',
    }),
  }),
  SetSIMCardGroupPrivateWirelessGatewayResponse202: t.Object({
    data: t.Optional(SIMCardGroupActionSchema),
  }),
} as const

export type SimCardGroupsModel = {
  [k in keyof typeof SimCardGroupsModel]: UnwrapSchema<(typeof SimCardGroupsModel)[k]>
}
