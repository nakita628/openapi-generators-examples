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

export const checksumTxtHandler = new Hono().get(
  '/checksum.txt',
  describeRoute({
    tags: ['checksums'],
    summary: 'Checksums of the translations as text',
    description:
      'The SHA-1 checksum of every translation file, one per line, with the columns: #, filename, sha.',
    operationId: 'listTranslationChecksumsText',
    responses: {
      '200': {
        description: 'Checksums of the translations as text',
        content: {
          'text/plain': { schema: resolver(toStandardSchemaV1(TabSeparatedIndexSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
