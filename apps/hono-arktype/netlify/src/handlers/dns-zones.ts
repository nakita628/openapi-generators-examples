import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DnsZoneSetupSchema, DnsRecordCreateSchema } from '../components'

export const dnsZonesHandler = new Hono()
  .get('/dns_zones', sValidator('query', type({ 'account_slug?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/dns_zones', sValidator('json', DnsZoneSetupSchema), (c) => { throw new Error('Not implemented') })
  .get('/dns_zones/:zone_id', sValidator('param', type({ zone_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/dns_zones/:zone_id', sValidator('param', type({ zone_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dns_zones/:zone_id/transfer',
    sValidator('param', type({ zone_id: 'string' })),
    sValidator(
      'query',
      type({ account_id: 'string', transfer_account_id: 'string', transfer_user_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', type({ zone_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', type({ zone_id: 'string' })),
    sValidator('json', DnsRecordCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator('param', type({ zone_id: 'string', dns_record_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator('param', type({ zone_id: 'string', dns_record_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
