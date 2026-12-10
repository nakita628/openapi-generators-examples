import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorNotFoundSchema,
  ServiceCredentialTypeSchema,
  ServiceCredentialTypesCollectionSchema,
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

export const serviceCredentialTypesHandler = new Hono()
  .get(
    '/service_credential_types',
    describeRoute({
      tags: ['ServiceCredentialType'],
      summary: 'List ServiceCredentialTypes',
      operationId: 'listServiceCredentialTypes',
      description: 'Returns an array of ServiceCredentialType objects',
      responses: {
        '200': {
          description: 'ServiceCredentialTypes collection',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceCredentialTypesCollectionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.Object({})),
          sort_by: Type.Optional(Type.Object({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_credential_types/:id',
    describeRoute({
      tags: ['ServiceCredentialType'],
      summary: 'Show an existing ServiceCredentialType',
      operationId: 'showServiceCredentialType',
      description: 'Returns a ServiceCredentialType object',
      responses: {
        '200': {
          description: 'ServiceCredentialType info',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceCredentialTypeSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
