import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { UtilityLabelsSchema } from '../components'

export const lexicalcategoriesHandler = new Hono().get(
  '/lexicalcategories/:language',
  describeRoute({
    description:
      'Returns a list of available [lexical categories](documentation/glossary?term=lexicalcategory) for a given language dataset.\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UtilityLabelsSchema)) },
        },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown language.' },
      '500': { description: 'Internal Error. An error occurred while processing the data.' },
    },
    summary: 'Lists available lexical categories in a dataset',
    tags: ['Utility'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        language: Schema.Literals([
          'es',
          'en',
          'lv',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'hi',
          'sw',
          'ro',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
        app_key: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
