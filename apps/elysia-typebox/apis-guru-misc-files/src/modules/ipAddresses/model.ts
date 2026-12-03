import { t, type UnwrapSchema } from 'elysia'
import { IpAddressEntitySchema, PublicIpAddressEntitySchema } from '../../components/schemas'

export const IpAddressesModel = {
  GetIpAddressesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetIpAddressesResponse200: t.Array(IpAddressEntitySchema),
  GetIpAddressesExavaultReservedQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetIpAddressesExavaultReservedResponse200: t.Array(PublicIpAddressEntitySchema),
  GetIpAddressesReservedQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetIpAddressesReservedResponse200: t.Array(PublicIpAddressEntitySchema),
} as const

export type IpAddressesModel = {
  [k in keyof typeof IpAddressesModel]: UnwrapSchema<(typeof IpAddressesModel)[k]>
}
