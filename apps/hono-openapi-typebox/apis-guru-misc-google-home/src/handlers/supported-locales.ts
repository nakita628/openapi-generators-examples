import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Example15Schema } from '../components'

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

export const supportedLocalesHandler = new Hono().get(
  '/supported_locales',
  describeRoute({
    deprecated: false,
    description: 'Simply returns a list of all supported locales.',
    operationId: 'Locales',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              { display_string: 'Arabic - العربية', locale: 'ar' },
              { display_string: 'German - Deutsch', locale: 'de' },
              { display_string: 'English (United States)', locale: 'en-US' },
            ],
            schema: resolver(toStandardSchemaV1(Type.Array(Example15Schema))),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Locales',
    tags: ['Device Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
