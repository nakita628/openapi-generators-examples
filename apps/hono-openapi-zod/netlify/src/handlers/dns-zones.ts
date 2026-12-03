import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DnsZoneSetupSchema,
  DnsZonesSchema,
  DnsZoneSchema,
  DnsRecordCreateSchema,
  DnsRecordsSchema,
  DnsRecordSchema,
  ErrorResponse,
} from '../components'

export const dnsZonesHandler = new Hono()
  .get(
    '/dns_zones',
    describeRoute({
      operationId: 'getDnsZones',
      summary: 'List DNS zones',
      description:
        'Returns the DNS zones for the team given by `account_slug`, or all DNS zones the current user can access.',
      tags: ['dnsZone'],
      responses: {
        '200': {
          description: 'get all DNS zones the user has access to',
          content: { 'application/json': { schema: resolver(DnsZonesSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', z.object({ account_slug: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns_zones',
    describeRoute({
      operationId: 'createDnsZone',
      summary: 'Create a DNS zone',
      tags: ['dnsZone'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(DnsZoneSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('json', DnsZoneSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id',
    describeRoute({
      operationId: 'getDnsZone',
      summary: 'Get a DNS zone',
      tags: ['dnsZone'],
      responses: {
        '200': {
          description: 'get a single DNS zone',
          content: { 'application/json': { schema: resolver(DnsZoneSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ zone_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id',
    describeRoute({
      operationId: 'deleteDnsZone',
      summary: 'Delete a DNS zone',
      tags: ['dnsZone'],
      responses: { '204': { description: 'delete a single DNS zone' }, default: ErrorResponse },
    }),
    validator('param', z.object({ zone_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns_zones/:zone_id/transfer',
    describeRoute({
      operationId: 'transferDnsZone',
      summary: 'Transfer a DNS zone to another team',
      tags: ['dnsZone'],
      responses: {
        '200': {
          description: 'transfer a DNS zone to another account',
          content: { 'application/json': { schema: resolver(DnsZoneSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ zone_id: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'getDnsRecords',
      summary: "List a DNS zone's records",
      tags: ['dnsZone'],
      responses: {
        '200': {
          description: 'get all DNS records for a single DNS zone',
          content: { 'application/json': { schema: resolver(DnsRecordsSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ zone_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns_zones/:zone_id/dns_records',
    describeRoute({
      operationId: 'createDnsRecord',
      summary: 'Create a DNS record',
      tags: ['dnsZone'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(DnsRecordSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ zone_id: z.string() })),
    validator('json', DnsRecordCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    describeRoute({
      operationId: 'getIndividualDnsRecord',
      summary: 'Get a DNS record',
      tags: ['dnsZone'],
      responses: {
        '200': {
          description: 'get a single DNS record',
          content: { 'application/json': { schema: resolver(DnsRecordSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ zone_id: z.string(), dns_record_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns_zones/:zone_id/dns_records/:dns_record_id',
    describeRoute({
      operationId: 'deleteDnsRecord',
      summary: 'Delete a DNS record',
      tags: ['dnsZone'],
      responses: { '204': { description: 'record deleted' }, default: ErrorResponse },
    }),
    validator('param', z.object({ zone_id: z.string(), dns_record_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
