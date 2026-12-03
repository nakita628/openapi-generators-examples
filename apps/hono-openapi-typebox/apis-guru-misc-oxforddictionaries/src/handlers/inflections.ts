import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LemmatronSchema } from '../components'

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

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  describeRoute({
    description:
      '\nUse this to check if a word exists in the dictionary, or what \'root\' form it links to (e.g., swimming > swim). The response tells you the possible [lemmas](documentation/glossary?term=lemma) for a given [inflected](documentation/glossary?term=inflection) word. This can then be combined with other endpoints to retrieve more information.\n\n  <div id="lemmatron"></div>\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(LemmatronSchema)) } },
        description: 'Successful response.',
      },
      '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
    },
    summary: 'Check a word exists in the dictionary and retrieve its root form',
    tags: ['Lemmatron'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        source_lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('hi'),
          Type.Literal('nso'),
          Type.Literal('tn'),
          Type.Literal('zu'),
          Type.Literal('de'),
          Type.Literal('pt'),
        ]),
        filters: Type.Optional(
          Type.String({ default: 'grammaticalFeatures=singular,past;lexicalCategory=noun' }),
        ),
        word_id: Type.Optional(Type.String({ default: 'swimming' })),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
