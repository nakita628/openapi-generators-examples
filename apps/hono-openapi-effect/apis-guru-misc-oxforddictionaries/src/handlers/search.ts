import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { WordlistSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    describeRoute({
      description:
        '\nUse this to retrieve possible [headword](documentation/glossary?term=headword) matches for a given string of text. The results are culculated using headword matching, fuzzy matching, and [lemmatization](documentation/glossary?term=lemma) \n\n  <div id="search"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WordlistSchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve possible matches to input',
      tags: ['Search'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('eye'))),
          prefix: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          regions: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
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
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    describeRoute({
      description:
        '\nUse this to find matches in our translation dictionaries.\n\n  <div id="search_translation"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WordlistSchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve possible translation matches to input',
      tags: ['Search'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_search_language: Schema.Literals([
            'en',
            'es',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ur',
            'de',
            'pt',
          ]),
          target_search_language: Schema.Literals([
            'es',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ro',
            'de',
            'pt',
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('eye'))),
          prefix: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          regions: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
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
