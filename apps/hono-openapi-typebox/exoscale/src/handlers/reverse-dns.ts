import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OperationSchema, ReverseDnsRecordSchema } from '../components'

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

export const reverseDnsHandler = new Hono()
  .get(
    '/reverse-dns/elastic-ip/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReverseDnsRecordSchema)) },
          },
        },
      },
      description: '',
      summary: 'Query the PTR DNS records for an elastic IP',
      operationId: 'get-reverse-dns-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reverse-dns/elastic-ip/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update/Create the PTR DNS record for an elastic IP',
      operationId: 'update-reverse-dns-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'domain-name': Type.Optional(Type.String({ minLength: 1, maxLength: 253 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reverse-dns/elastic-ip/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete the PTR DNS record for an elastic IP',
      operationId: 'delete-reverse-dns-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reverse-dns/instance/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReverseDnsRecordSchema)) },
          },
        },
      },
      description: '',
      summary: 'Query the PTR DNS records for an instance',
      operationId: 'get-reverse-dns-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reverse-dns/instance/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update/Create the PTR DNS record for an instance',
      operationId: 'update-reverse-dns-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'domain-name': Type.Optional(Type.String({ minLength: 1, maxLength: 253 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reverse-dns/instance/:id',
    describeRoute({
      tags: ['reverse-dns'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete the PTR DNS record for an instance',
      operationId: 'delete-reverse-dns-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
