import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DnsZoneSetupSchema, DnsRecordCreateSchema } from '../components'

export const dnsZonesHandler = new Hono()
  .get(
    '/dns_zones',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dns_zones', sValidator('json', Schema.toStandardSchemaV1(DnsZoneSetupSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/dns_zones/:zone_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns_zones/:zone_id/transfer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          transfer_account_id: Schema.String,
          transfer_user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns_zones/:zone_id/dns_records',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DnsRecordCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ zone_id: Schema.String, dns_record_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ zone_id: Schema.String, dns_record_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
