import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DnsZoneSetupSchema,
  DnsZonesSchema,
  DnsZoneSchema,
  DnsRecordCreateSchema,
  DnsRecordsSchema,
  DnsRecordSchema,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DnsZonesSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ account_slug: Type.Optional(Type.String()) })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DnsZoneSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DnsZoneSetupSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DnsZoneSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DnsZoneSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String(),
          transfer_account_id: Type.String(),
          transfer_user_id: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DnsRecordsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DnsRecordSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
    validator('json', toStandardSchemaV1(DnsRecordCreateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DnsRecordSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ zone_id: Type.String(), dns_record_id: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ zone_id: Type.String(), dns_record_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
