import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefaultErrorResponse } from '../components'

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

export const specificationOpenapiv3Handler = new Hono().get(
  '/specification_openapiv3',
  describeRoute({
    description: 'Return Data Plane API OpenAPI v3 specification',
    operationId: 'getOpenapiv3Specification',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
        description: 'Success',
      },
      default: DefaultErrorResponse,
    },
    summary: 'Data Plane API v3 Specification',
    tags: ['SpecificationOpenapiv3'],
  }),
  (c) => { throw new Error('Not implemented') },
)
