import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DnsRecordSchema } from '../components'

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

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DnsRecordSchema))),
            },
          },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get records',
      tags: ['DNS records'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.String({ description: 'The domain name.' }),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filters records matching the type. Most other filters only apply when this filter is specified.',
              }),
              Type.Null(),
            ]),
          ),
          record_name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
              }),
              Type.Null(),
            ]),
          ),
          service: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filters records for the service. This filter only applies to lookups of SRV records.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/:domainName/records',
    describeRoute({
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Create a record',
      tags: ['DNS records'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ domain_name: Type.String({ description: 'The domain name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(DnsRecordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/:domainName/records/:recordId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DnsRecordSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get specific record',
      tags: ['DNS records'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainName: Type.String(), recordId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.String({ description: 'The domain name.' }),
          record_id: Type.String({ description: 'The id of the record.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/:domainName/records/:recordId',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Edit a record',
      tags: ['DNS records'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainName: Type.String(), recordId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.String({ description: 'The domain name.' }),
          record_id: Type.String({ description: 'The id of the record.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DnsRecordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/:domainName/records/:recordId',
    describeRoute({
      responses: { '204': { description: 'Success' } },
      summary: 'Delete a record',
      tags: ['DNS records'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainName: Type.String(), recordId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.String({ description: 'The domain name.' }),
          record_id: Type.String({ description: 'The id of the record.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
