import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AnalyzeLocationResponseSchema,
  LocationInputSchema,
  ErrorResponseResponse,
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

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  describeRoute({
    operationId: 'AnalyzeLocation',
    tags: ['Locations'],
    description: 'Validate a given location.',
    responses: {
      '200': {
        description: 'Ok',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AnalyzeLocationResponseSchema)),
          },
        },
      },
      '400': ErrorResponseResponse,
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({ catalogFileName: Type.Optional(Type.String()), location: LocationInputSchema }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
