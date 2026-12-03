import { t, type UnwrapSchema } from 'elysia'
import { FqdnSchema, PaginationMetaSchema } from '../../components/schemas'

export const FqdnsModel = {
  listFqdnsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[connection_id]': t.Optional(t.String()),
    'filter[fqdn]': t.Optional(t.String({ example: 'example.com' })),
    'filter[port]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 5060 })),
    'filter[dns_record_type]': t.Optional(t.String({ example: 'a' })),
  }),
  listFqdnsResponse200: t.Object(
    { data: t.Optional(t.Array(FqdnSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List FQDNs Response' },
  ),
  createFqdnResponse201: t.Object({ data: t.Optional(FqdnSchema) }, { title: 'FQDN Response' }),
  retrieveFqdnParams: t.Object({ id: t.String({ example: '1517907029795014409' }) }),
  retrieveFqdnResponse200: t.Object({ data: t.Optional(FqdnSchema) }, { title: 'FQDN Response' }),
  deleteFqdnParams: t.Object({ id: t.String({ example: '1517907029795014409' }) }),
  deleteFqdnResponse200: t.Object({ data: t.Optional(FqdnSchema) }, { title: 'FQDN Response' }),
  updateFqdnParams: t.Object({ id: t.String({ example: '1517907029795014409' }) }),
  updateFqdnResponse200: t.Object({ data: t.Optional(FqdnSchema) }, { title: 'FQDN Response' }),
} as const

export type FqdnsModel = { [k in keyof typeof FqdnsModel]: UnwrapSchema<(typeof FqdnsModel)[k]> }
