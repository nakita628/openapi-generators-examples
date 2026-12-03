import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, StoragePoliciesSchema, StoragePolicySchema } from '../components'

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

export const storagePoliciesHandler = new Hono()
  .get(
    '/storage_policies',
    describeRoute({
      operationId: 'get_storage_policies',
      summary: 'List storage policies',
      description: 'Fetches all the storage policies in the enterprise.',
      responses: {
        '200': {
          description: 'Returns a collection of storage policies.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StoragePoliciesSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Standard and Zones Storage Policies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
  .get(
    '/storage_policies/:storage_policy_id',
    describeRoute({
      operationId: 'get_storage_policies_id',
      summary: 'Get storage policy',
      description: 'Fetches a specific storage policy.',
      responses: {
        '200': {
          description: 'Returns a storage policy object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StoragePolicySchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Standard and Zones Storage Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ storage_policy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
