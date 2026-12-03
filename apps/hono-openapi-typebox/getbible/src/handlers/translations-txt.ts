import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TabSeparatedIndexSchema } from '../components'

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

export const translationsTxtHandler = new Hono().get(
  '/translations.txt',
  describeRoute({
    tags: ['translations'],
    summary: 'Index of the translations as text',
    description:
      'Every translation in the tree, one per line, with the columns: #, language, translation, abbreviation, direction, filename, sha.',
    operationId: 'listTranslationsText',
    responses: {
      '200': {
        description: 'Index of the translations as text',
        content: {
          'text/plain': { schema: resolver(toStandardSchemaV1(TabSeparatedIndexSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
