import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description: 'Get the list of all the categories in TV & iPlayer.',
      operationId: 'Get_Categories_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get categories',
      tags: ['Categories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    describeRoute({
      description: 'Get sub-categories',
      operationId: 'Get_Sub-categories_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get sub-categories',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/episodes',
    describeRoute({
      description: 'Get the list of all the episodes for a given category in TV & iPlayer.',
      operationId: 'Get_Episodes by category_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the episodes for a category.',
      tags: ['Episodes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['recent', 'popular'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/highlights',
    describeRoute({
      description: 'Get the editorial highlights of a given category in TV & iPlayer.',
      operationId: 'Get_Highlights by category_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List the highlights for a category.',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
          mixin: Schema.optionalKey(
            Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/programmes',
    describeRoute({
      description:
        'Get the list of all the Programmes (TLEOs) for a given category in TV & iPlayer.',
      operationId: 'Get_Programmes by category_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the programmes for a category.',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
