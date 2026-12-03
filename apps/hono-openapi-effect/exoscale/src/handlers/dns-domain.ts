import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'dns-domain-records': Schema.optionalKey(Schema.Array(DnsDomainRecordSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String.check(Schema.isUUID()) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create DNS domain record',
      operationId: 'create-dns-domain-record',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'DNS domain record name' }),
          type: Schema.Literals([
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
          ]).annotate({ description: 'DNS domain record type' }),
          content: Schema.String.annotate({ description: 'DNS domain record content' }),
          ttl: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'DNS domain record TTL' }),
          ),
          priority: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'DNS domain record priority' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'dns-domains': Schema.optionalKey(Schema.Array(DnsDomainSchema)),
                  }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create DNS domain',
      operationId: 'create-dns-domain',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unicode-name': Schema.optionalKey(
            Schema.String.annotate({ description: 'Domain name' }),
          ),
        }).annotate({ description: 'DNS Domain' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnsDomainRecordSchema)),
            },
          },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain record details',
      operationId: 'get-dns-domain-record',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String.check(Schema.isUUID()),
          'record-id': Schema.String.check(Schema.isUUID()),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update DNS domain record',
      operationId: 'update-dns-domain-record',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String.check(Schema.isUUID()),
          'record-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'DNS domain record name' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'DNS domain record content' }),
          ),
          ttl: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanBigInt(0n),
              )
              .annotate({ description: 'DNS domain record TTL' }),
          ),
          priority: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanBigInt(0n),
              )
              .annotate({ description: 'DNS domain record priority' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete DNS domain record',
      operationId: 'delete-dns-domain-record',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String.check(Schema.isUUID()),
          'record-id': Schema.String.check(Schema.isUUID()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ 'zone-file': Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain zone file',
      operationId: 'get-dns-domain-zone-file',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DnsDomainSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve DNS domain details',
      operationId: 'get-dns-domain',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete DNS Domain',
      operationId: 'delete-dns-domain',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
