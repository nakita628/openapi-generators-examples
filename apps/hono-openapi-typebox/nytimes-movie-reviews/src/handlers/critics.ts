import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CriticSchema } from '../components'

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

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  num_results: Type.Optional(Type.Integer()),
                  results: Type.Optional(Type.Array(CriticSchema)),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'An array of Movie Critics',
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ 'resource-type': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
