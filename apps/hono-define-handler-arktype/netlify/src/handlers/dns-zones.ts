import { Hono } from 'hono'
import {
  getDnsZonesHandler,
  postDnsZonesHandler,
  getDnsZonesZoneIdHandler,
  deleteDnsZonesZoneIdHandler,
  putDnsZonesZoneIdTransferHandler,
  getDnsZonesZoneIdDnsRecordsHandler,
  postDnsZonesZoneIdDnsRecordsHandler,
  getDnsZonesZoneIdDnsRecordsDnsRecordIdHandler,
  deleteDnsZonesZoneIdDnsRecordsDnsRecordIdHandler,
} from '../routes'

export const dnsZonesHandler = new Hono()
  .get(
    '/dns_zones',
    getDnsZonesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns_zones',
    postDnsZonesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns_zones/:zone_id',
    getDnsZonesZoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dns_zones/:zone_id',
    deleteDnsZonesZoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dns_zones/:zone_id/transfer',
    putDnsZonesZoneIdTransferHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns_zones/:zone_id/dns_records',
    getDnsZonesZoneIdDnsRecordsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns_zones/:zone_id/dns_records',
    postDnsZonesZoneIdDnsRecordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    getDnsZonesZoneIdDnsRecordsDnsRecordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    deleteDnsZonesZoneIdDnsRecordsDnsRecordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
