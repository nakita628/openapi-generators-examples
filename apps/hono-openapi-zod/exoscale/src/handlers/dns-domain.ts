import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DnsDomainSchema, OperationSchema, DnsDomainRecordSchema } from '../components'

export const dnsDomainHandler = new Hono()
  .get(
    '/dns-domain/:domain-id/record',
    describeRoute({
      tags: ['record'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ 'dns-domain-records': z.array(DnsDomainRecordSchema).exactOptional() }),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List DNS domain records',
      operationId: 'list-dns-domain-records',
    }),
    validator('param', z.object({ 'domain-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns-domain/:domain-id/record',
    describeRoute({
      tags: ['record'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create DNS domain record',
      operationId: 'create-dns-domain-record',
    }),
    validator('param', z.object({ 'domain-id': z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'DNS domain record name' }),
        type: z
          .enum([
            'NS',
            'CAA',
            'NAPTR',
            'POOL',
            'A',
            'HINFO',
            'CNAME',
            'SSHFP',
            'SRV',
            'AAAA',
            'MX',
            'TXT',
            'ALIAS',
            'URL',
          ])
          .meta({ description: 'DNS domain record type' }),
        content: z.string().meta({ description: 'DNS domain record content' }),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ 'dns-domains': z.array(DnsDomainSchema).exactOptional() }),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List DNS domains',
      operationId: 'list-dns-domains',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns-domain',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create DNS domain',
      operationId: 'create-dns-domain',
    }),
    validator(
      'json',
      z
        .object({ 'unicode-name': z.string().meta({ description: 'Domain name' }).exactOptional() })
        .meta({ description: 'DNS Domain' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:domain-id/record/:record-id',
    describeRoute({
      tags: ['record'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DnsDomainRecordSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain record details',
      operationId: 'get-dns-domain-record',
    }),
    validator('param', z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns-domain/:domain-id/record/:record-id',
    describeRoute({
      tags: ['record'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update DNS domain record',
      operationId: 'update-dns-domain-record',
    }),
    validator('param', z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'DNS domain record name' }).exactOptional(),
        content: z.string().meta({ description: 'DNS domain record content' }).exactOptional(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns-domain/:domain-id/record/:record-id',
    describeRoute({
      tags: ['record'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete DNS domain record',
      operationId: 'delete-dns-domain-record',
    }),
    validator('param', z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:id/zone',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ 'zone-file': z.string().exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain zone file',
      operationId: 'get-dns-domain-zone-file',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:id',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DnsDomainSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain details',
      operationId: 'get-dns-domain',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns-domain/:id',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete DNS Domain',
      operationId: 'delete-dns-domain',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
