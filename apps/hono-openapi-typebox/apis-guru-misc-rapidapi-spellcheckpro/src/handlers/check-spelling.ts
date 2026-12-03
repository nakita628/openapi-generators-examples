import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  describeRoute({
    description: 'Check Spelling (Russian)',
    operationId: 'checkSpellingRussian',
    responses: { '200': { description: '' } },
    summary: 'Check Spelling (Russian)',
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({ 'x-rapidapi-key': Type.Optional(Type.String({ examples: [''] })) }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        lang_code: Type.Optional(Type.String({ examples: ['ru'] })),
        text: Type.Optional(Type.String({ examples: ['Добрый вее!'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
