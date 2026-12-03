import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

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

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
  describeRoute({
    deprecated: false,
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  calls_per_month: Type.Optional(Type.String()),
                  count_remaining: Type.Optional(Type.String()),
                  data: Type.Optional(
                    Type.Array(
                      Type.Object({
                        article: Type.Optional(ArticleSchema),
                        company: Type.Optional(ContentProCompanySchema),
                        snippets: Type.Optional(ContentProSnippetsSchema),
                      }),
                    ),
                  ),
                  renewal_date: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'A successful operation',
      },
      '400': {
        description:
          'Your request was not valid. Please refer to the API documentation https://api-specs.byautomata.io.',
      },
      '403': {
        description:
          'Invalid API Key. Please refer to the API documentation https://api-specs.byautomata.io.',
      },
      '501': {
        description:
          'There was a server error. Please try again later or contact support@byautomata.io',
      },
    },
    summary:
      'The /contentpro-similar-text endpoint accepts and arbitrary piece of text and returns similar articles and blogs written by companies.',
    tags: ['contentpro-similar-text'],
  }),
  validator(
    'json',
    toStandardSchemaV1(Type.Object({ text: Type.String({ description: 'Any piece of text' }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
