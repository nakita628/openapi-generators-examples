import { t, type UnwrapSchema } from 'elysia'
import { IpSchema } from '../../components/schemas'

export const IpsModel = {
  listIpsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[connection_id]': t.Optional(t.String()),
    'filter[ip_address]': t.Optional(t.String({ example: '192.168.0.0' })),
    'filter[port]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 5060 })),
  }),
  listIpsResponse200: t.Object(
    { data: t.Optional(t.Array(IpSchema)) },
    { title: 'List Ips Response' },
  ),
  createIpResponse201: t.Object({ data: t.Optional(IpSchema) }, { title: 'Ip Response' }),
  retrieveIpParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  retrieveIpResponse200: t.Object({ data: t.Optional(IpSchema) }, { title: 'Ip Response' }),
  deleteIpParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  deleteIpResponse200: t.Object({ data: t.Optional(IpSchema) }, { title: 'Ip Response' }),
  updateIpParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  updateIpResponse200: t.Object({ data: t.Optional(IpSchema) }, { title: 'Ip Response' }),
} as const

export type IpsModel = { [k in keyof typeof IpsModel]: UnwrapSchema<(typeof IpsModel)[k]> }
