import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DnsRecordSchema,
  DnsRecordsSchema,
  DnsZoneSchema,
  DnsZoneSetupSchema,
  DnsZonesSchema,
} from '../components'

const t = initTRPC.create()

export const dnsZonesRouter = t.router({
  getDnsZones: t.procedure
    .input(type({ 'account_slug?': 'string' }))
    .output(DnsZonesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsZones: t.procedure
    .input(DnsZoneSetupSchema)
    .output(DnsZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneId: t.procedure
    .input(type({ zone_id: 'string' }))
    .output(DnsZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneId: t.procedure.input(type({ zone_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDnsZonesZoneIdTransfer: t.procedure
    .input(
      type({
        zone_id: 'string',
        account_id: 'string',
        transfer_account_id: 'string',
        transfer_user_id: 'string',
      }),
    )
    .output(DnsZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecords: t.procedure
    .input(type({ zone_id: 'string' }))
    .output(DnsRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsZonesZoneIdDnsRecords: t.procedure
    .input(
      type({
        zone_id: 'string',
        'type?': 'string',
        'hostname?': 'string',
        'value?': 'string',
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'weight?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'flag?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tag?': 'string',
      }),
    )
    .output(DnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(type({ zone_id: 'string', dns_record_id: 'string' }))
    .output(DnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(type({ zone_id: 'string', dns_record_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
