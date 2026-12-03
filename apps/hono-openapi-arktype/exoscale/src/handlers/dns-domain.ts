import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ 'dns-domain-records?': type(DnsDomainRecordSchema).array() }),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List DNS domain records',
      operationId: 'list-dns-domain-records',
    }),
    validator('param', type({ 'domain-id': 'string.uuid' })),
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
    validator('param', type({ 'domain-id': 'string.uuid' })),
    validator(
      'json',
      type({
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
              schema: resolver(type({ 'dns-domains?': type(DnsDomainSchema).array() })),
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
      type({ 'unicode-name?': type('string').describe('Domain name') }).describe('DNS Domain'),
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
    validator('param', type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })),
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
    validator('param', type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })),
    validator(
      'json',
      type({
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
    validator('param', type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:id/zone',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(type({ 'zone-file?': 'string' })) } },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain zone file',
      operationId: 'get-dns-domain-zone-file',
    }),
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
