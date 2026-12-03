import { t, type UnwrapSchema } from 'elysia'
import { DnsRecordEntitySchema } from '../../components/schemas'

export const DnsRecordsModel = {
  GetDnsRecordsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetDnsRecordsResponse200: t.Array(DnsRecordEntitySchema),
} as const

export type DnsRecordsModel = {
  [k in keyof typeof DnsRecordsModel]: UnwrapSchema<(typeof DnsRecordsModel)[k]>
}
