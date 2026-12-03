import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphDomainDnsRecordCollectionResponseSchema,
  MicrosoftGraphDomainDnsRecordSchema,
} from '../components'

const t = initTRPC.create()

export const domainDnsRecordsRouter = t.router({
  getDomainDnsRecords: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'isOptional' | 'isOptional desc' | 'label' | 'label desc' | 'recordType' | 'recordType desc' | 'supportedService' | 'supportedService desc' | 'ttl' | 'ttl desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainDnsRecords: t.procedure
    .input(MicrosoftGraphDomainDnsRecordSchema)
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainDnsRecordsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      type({
        'domainDnsRecord-id': 'string',
        '$select?': type(
          "'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(type({ 'domainDnsRecord-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(type({ 'domainDnsRecord-id': 'string', body: MicrosoftGraphDomainDnsRecordSchema }))
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
