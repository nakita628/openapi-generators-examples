import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DnsZoneSetupSchema, DnsRecordCreateSchema } from '../components'

export const dnsZonesHandler = new Hono()
  .get(
    '/dns_zones',
    sValidator('query', v.partial(v.object({ account_slug: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dns_zones', sValidator('json', DnsZoneSetupSchema), (c) => { throw new Error('Not implemented') })
  .get('/dns_zones/:zone_id', sValidator('param', v.object({ zone_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/dns_zones/:zone_id', sValidator('param', v.object({ zone_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dns_zones/:zone_id/transfer',
    sValidator('param', v.object({ zone_id: v.string() })),
    sValidator(
      'query',
      v.object({
        account_id: v.string(),
        transfer_account_id: v.string(),
        transfer_user_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', v.object({ zone_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', v.object({ zone_id: v.string() })),
    sValidator('json', DnsRecordCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator('param', v.object({ zone_id: v.string(), dns_record_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator('param', v.object({ zone_id: v.string(), dns_record_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
