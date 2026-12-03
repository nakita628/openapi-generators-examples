import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, ErrorSlowDownSchema, TranslateFileSchema } from '../components'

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

export const translateFileHandler = new Hono().post(
  '/translate_file',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(TranslateFileSchema)) } },
        description: 'Translated file',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Invalid request',
      },
      '403': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Banned',
      },
      '429': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSlowDownSchema)) } },
        description: 'Slow down',
      },
      '500': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Translation error',
      },
    },
    summary: 'Translate file from a language to another',
    tags: ['translate'],
  }),
  validator(
    'form',
    toStandardSchemaV1(Type.String({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
