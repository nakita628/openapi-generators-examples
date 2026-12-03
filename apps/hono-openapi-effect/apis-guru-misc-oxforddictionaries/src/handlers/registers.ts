import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { UtilityLabelsSchema } from '../components'

export const registersHandler = new Hono()
  .get(
    '/registers/:source_language',
    describeRoute({
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given monolingual language dataset.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UtilityLabelsSchema)),
            },
          },
          description: 'Successful response.',
        },
        '404': { description: 'Unknown source_language.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available registers in a  monolingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals([
            'en',
            'es',
            'hi',
            'id',
            'lv',
            'ms',
            'sw',
            'ur',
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
  .get(
    '/registers/:source_register_language/:target_register_language',
    describeRoute({
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given bilingual language dataset.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UtilityLabelsSchema)),
            },
          },
          description: 'Successful response.',
        },
        '400': { description: 'source_language and target_language are same.' },
        '404': { description: 'Unknown source_language and/or target_language.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available registers in a bilingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_register_language: Schema.Literals(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
          target_register_language: Schema.Literals([
            'es',
            'en',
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
