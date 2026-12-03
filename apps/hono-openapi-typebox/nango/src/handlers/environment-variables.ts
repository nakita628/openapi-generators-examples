import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const environmentVariablesHandler = new Hono().get(
  '/environment-variables',
  describeRoute({
    summary: 'Get environment variables',
    description: 'Retrieve the environment variables as added in the Nango dashboard',
    responses: {
      '200': {
        description: 'Retrieve the environment variables as added in the Nango dashboard',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the environment variable',
                        examples: ['MY_SECRET_KEY'],
                      }),
                    ),
                    value: Type.Optional(
                      Type.String({
                        description: 'The value of the environment variable',
                        examples: ['SK_373892NSHFNCOWFO...'],
                      }),
                    ),
                  }),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
