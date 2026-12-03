import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  GetOrgStackRegions200ResponseSchema,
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

export const orgStackRegionsHandler = new Hono().get(
  '/org-stack-regions',
  describeRoute({
    operationId: 'getOrgStackRegions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetOrgStackRegions200ResponseSchema)),
          },
        },
        description: 'OK',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
          },
        },
        description: 'Login Required or invalid credentials',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
        },
        description: 'Forbidden',
      },
      '409': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
        },
        description: 'Invalid arguments: wrong or missing parameters',
      },
    },
    tags: ['org-stack-regions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        orgId: Type.Optional(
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
        regionSlugOrId: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
