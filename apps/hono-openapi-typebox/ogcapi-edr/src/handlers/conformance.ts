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

export const conformanceHandler = new Hono().get(
  '/conformance',
  describeRoute({
    tags: ['Capabilities'],
    summary: 'Information about standards that this API conforms to',
    description:
      'List all requirements classes specified in a standard that the server conforms to',
    operationId: 'getRequirementsClasses',
    responses: {
      '200': {
        description: 'URIs of all requirements classes supported by the server',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ conformsTo: Type.Array(Type.String()) })),
            ),
          },
          'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
