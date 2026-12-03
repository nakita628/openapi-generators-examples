import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GenericErrorResponseResponse,
  NumberLookupResponseResponse,
  UnprocessableEntityResponse,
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

export const numberLookupHandler = new Hono().get(
  '/number_lookup/:phone_number',
  describeRoute({
    description: 'Returns information about the provided phone number.',
    operationId: 'NumberLookup',
    responses: {
      '200': NumberLookupResponseResponse,
      '422': UnprocessableEntityResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'Lookup phone number data',
    tags: ['Number Lookup'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ phone_number: Type.String({ examples: ['+18665552368'] }) })),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('carrier'), Type.Literal('caller-name')])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
