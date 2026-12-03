import { t, type UnwrapSchema } from 'elysia'

export const DnsZonesModel = {
  getDnsZonesQuery: t.Object({ account_slug: t.Optional(t.String()) }),
  getDnsZoneParams: t.Object({ zone_id: t.String() }),
  deleteDnsZoneParams: t.Object({ zone_id: t.String() }),
  transferDnsZoneParams: t.Object({ zone_id: t.String() }),
  transferDnsZoneQuery: t.Object({
    account_id: t.String(),
    transfer_account_id: t.String(),
    transfer_user_id: t.String(),
  }),
  getDnsRecordsParams: t.Object({ zone_id: t.String() }),
  createDnsRecordParams: t.Object({ zone_id: t.String() }),
  getIndividualDnsRecordParams: t.Object({ zone_id: t.String(), dns_record_id: t.String() }),
  deleteDnsRecordParams: t.Object({ zone_id: t.String(), dns_record_id: t.String() }),
} as const

export type DnsZonesModel = {
  [k in keyof typeof DnsZonesModel]: UnwrapSchema<(typeof DnsZonesModel)[k]>
}
