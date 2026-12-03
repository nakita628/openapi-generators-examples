import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DnsDomainSchema, OperationSchema, DnsDomainRecordSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    'dns-domain-records': Type.Optional(Type.Array(DnsDomainRecordSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List DNS domain records',
      operationId: 'list-dns-domain-records',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'domain-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns-domain/:domain-id/record',
    describeRoute({
      tags: ['record'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create DNS domain record',
      operationId: 'create-dns-domain-record',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'domain-id': Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'DNS domain record name' }),
          type: Type.Union(
            [
              Type.Literal('NS'),
              Type.Literal('CAA'),
              Type.Literal('NAPTR'),
              Type.Literal('POOL'),
              Type.Literal('A'),
              Type.Literal('HINFO'),
              Type.Literal('CNAME'),
              Type.Literal('SSHFP'),
              Type.Literal('SRV'),
              Type.Literal('AAAA'),
              Type.Literal('MX'),
              Type.Literal('TXT'),
              Type.Literal('ALIAS'),
              Type.Literal('URL'),
            ],
            { description: 'DNS domain record type' },
          ),
          content: Type.String({ description: 'DNS domain record content' }),
          ttl: Type.Optional(Type.Integer({ minimum: 0, description: 'DNS domain record TTL' })),
          priority: Type.Optional(
            Type.Integer({ minimum: 0, description: 'DNS domain record priority' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ 'dns-domains': Type.Optional(Type.Array(DnsDomainSchema)) }),
                ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create DNS domain',
      operationId: 'create-dns-domain',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { 'unicode-name': Type.Optional(Type.String({ description: 'Domain name' })) },
          { description: 'DNS Domain' },
        ),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DnsDomainRecordSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain record details',
      operationId: 'get-dns-domain-record',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'domain-id': Type.String({ format: 'uuid' }),
          'record-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns-domain/:domain-id/record/:record-id',
    describeRoute({
      tags: ['record'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update DNS domain record',
      operationId: 'update-dns-domain-record',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'domain-id': Type.String({ format: 'uuid' }),
          'record-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'DNS domain record name' })),
          content: Type.Optional(Type.String({ description: 'DNS domain record content' })),
          ttl: Type.Optional(
            Type.Integer({ exclusiveMinimum: 0, description: 'DNS domain record TTL' }),
          ),
          priority: Type.Optional(
            Type.Integer({ exclusiveMinimum: 0, description: 'DNS domain record priority' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete DNS domain record',
      operationId: 'delete-dns-domain-record',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'domain-id': Type.String({ format: 'uuid' }),
          'record-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ 'zone-file': Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain zone file',
      operationId: 'get-dns-domain-zone-file',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:id',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DnsDomainSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain details',
      operationId: 'get-dns-domain',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns-domain/:id',
    describeRoute({
      tags: ['domain'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete DNS Domain',
      operationId: 'delete-dns-domain',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
