import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SecretSchema, CounterSchema } from '../components'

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

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    describeRoute({
      tags: ['config'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SecretSchema))) },
          },
          description: 'List of found Secrets',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetSecrets',
      summary: 'Get Secrets',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          size: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    describeRoute({
      tags: ['config'],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SecretSchema)) } },
          description: 'Created Secret',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'CreateSecret',
      summary: 'Create a new Secret',
    }),
    validator('json', toStandardSchemaV1(SecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:id',
    describeRoute({
      tags: ['config'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SecretSchema)) } },
          description: 'Found Secret',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'GetSecret',
      summary: 'Get Secret',
      description: 'Retrieve a Secret',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/:id',
    describeRoute({
      tags: ['config'],
      responses: { '200': { description: 'Updated Secret' } },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'UpdateSecret',
      summary: 'Update Secret',
      description: 'Update a Secret',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:id',
    describeRoute({
      tags: ['config'],
      responses: { '200': { description: 'Secret has been deleted' } },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'DeleteSecret',
      summary: 'Delete Secret',
      description: 'Delete a Secret',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/count',
    describeRoute({
      tags: ['config'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CounterSchema)) } },
          description: 'Number of Secrets in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetSecretsCounter',
      summary: 'Get the Secrets counter',
    }),
    (c) => { throw new Error('Not implemented') },
  )
