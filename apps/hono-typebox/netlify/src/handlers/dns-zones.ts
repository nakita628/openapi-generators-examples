import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DnsZoneSetupSchema, DnsRecordCreateSchema } from '../components'

export const dnsZonesHandler = new Hono()
  .get(
    '/dns_zones',
    tbValidator('query', Type.Object({ account_slug: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dns_zones', tbValidator('json', DnsZoneSetupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dns_zones/:zone_id',
    tbValidator('param', Type.Object({ zone_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id',
    tbValidator('param', Type.Object({ zone_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns_zones/:zone_id/transfer',
    tbValidator('param', Type.Object({ zone_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.String(),
        transfer_account_id: Type.String(),
        transfer_user_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records',
    tbValidator('param', Type.Object({ zone_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns_zones/:zone_id/dns_records',
    tbValidator('param', Type.Object({ zone_id: Type.String() })),
    tbValidator('json', DnsRecordCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    tbValidator('param', Type.Object({ zone_id: Type.String(), dns_record_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    tbValidator('param', Type.Object({ zone_id: Type.String(), dns_record_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
