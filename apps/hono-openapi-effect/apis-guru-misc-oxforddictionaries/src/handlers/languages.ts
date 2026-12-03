import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { LanguagesSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    description:
      'Returns a list of monolingual and bilingual language datasets available in the API\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LanguagesSchema)) },
        },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown sourceLanguage and/or targetLanguage.' },
      '500': { description: 'Internal Error. An error occurred while processing the data.' },
    },
    summary: 'Lists available dictionaries',
    tags: ['Utility'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceLanguage: Schema.optionalKey(
          Schema.Literals([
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
        ),
        targetLanguage: Schema.optionalKey(
          Schema.Literals([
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
          ]),
        ),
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
