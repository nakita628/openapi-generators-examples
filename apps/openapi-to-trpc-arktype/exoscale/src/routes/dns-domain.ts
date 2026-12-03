import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DnsDomainRecordSchema, DnsDomainSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dnsDomainRouter = t.router({
  getDnsDomainDomainIdRecord: t.procedure
    .input(type({ 'domain-id': 'string.uuid' }))
    .output(type({ 'dns-domain-records?': type(DnsDomainRecordSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsDomainDomainIdRecord: t.procedure
    .input(
      type({
        'domain-id': 'string.uuid',
        name: type('string').describe('DNS domain record name'),
        type: type(
          "'NS' | 'CAA' | 'NAPTR' | 'POOL' | 'A' | 'HINFO' | 'CNAME' | 'SSHFP' | 'SRV' | 'AAAA' | 'MX' | 'TXT' | 'ALIAS' | 'URL'",
        ).describe('DNS domain record type'),
        content: type('string').describe('DNS domain record content'),
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('DNS domain record TTL'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('DNS domain record priority'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomain: t.procedure
    .output(type({ 'dns-domains?': type(DnsDomainSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsDomain: t.procedure
    .input(type({ 'unicode-name?': type('string').describe('Domain name') }).describe('DNS Domain'))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomainDomainIdRecordRecordId: t.procedure
    .input(type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' }))
    .output(DnsDomainRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsDomainDomainIdRecordRecordId: t.procedure
    .input(
      type({
        'domain-id': 'string.uuid',
        'record-id': 'string.uuid',
        'name?': type('string').describe('DNS domain record name'),
        'content?': type('string').describe('DNS domain record content'),
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('DNS domain record TTL'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('DNS domain record priority'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsDomainDomainIdRecordRecordId: t.procedure
    .input(type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomainIdZone: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'zone-file?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomainId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DnsDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsDomainId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
