import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DnsZoneSetupSchema, DnsRecordCreateSchema } from '../components'

export const dnsZonesHandler = new Hono()
  .get(
    '/dns_zones',
    sValidator('query', z.object({ account_slug: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dns_zones', sValidator('json', DnsZoneSetupSchema), (c) => { throw new Error('Not implemented') })
  .get('/dns_zones/:zone_id', sValidator('param', z.object({ zone_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/dns_zones/:zone_id', sValidator('param', z.object({ zone_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dns_zones/:zone_id/transfer',
    sValidator('param', z.object({ zone_id: z.string() })),
    sValidator(
      'query',
      z.object({
        account_id: z.string(),
        transfer_account_id: z.string(),
        transfer_user_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', z.object({ zone_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', z.object({ zone_id: z.string() })),
    sValidator('json', DnsRecordCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator('param', z.object({ zone_id: z.string(), dns_record_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator('param', z.object({ zone_id: z.string(), dns_record_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
