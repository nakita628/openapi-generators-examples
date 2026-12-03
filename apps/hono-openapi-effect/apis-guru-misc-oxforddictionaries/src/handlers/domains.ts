import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { UtilityLabelsSchema } from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains/:source_domains_language/:target_domains_language',
    describeRoute({
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given bilingual language dataset.\n',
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
      },
      summary: 'Lists available domains in a bilingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_domains_language: Schema.Literals(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
          target_domains_language: Schema.Literals([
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
    '/domains/:source_language',
    describeRoute({
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given monolingual language dataset.\n',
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
      },
      summary: 'Lists available domains in a monolingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals([
            'en',
            'es',
            'nso',
            'zu',
            'hi',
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
