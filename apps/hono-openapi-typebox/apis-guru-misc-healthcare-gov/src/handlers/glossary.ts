import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GlossaryPageSchema } from '../components'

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

export const glossaryHandler = new Hono().get(
  '/glossary/:pageName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': {
        content: {
          'application/html': { schema: resolver(toStandardSchemaV1(GlossaryPageSchema)) },
        },
        description: 'OK',
      },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
