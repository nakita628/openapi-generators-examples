import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IblSchema } from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    describeRoute({
      description: 'Get the list of all the channels TV & iPlayer.',
      operationId: 'Get_Channels_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the channels.',
      tags: ['Channels'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/broadcasts',
    describeRoute({
      description: 'Get broadcasts by channel',
      operationId: 'Get_Broadcasts by channel_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get broadcasts by channel',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String }))),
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
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          from: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/highlights',
    describeRoute({
      description: 'Get the editorial highlights of a given channel in TV & iPlayer.',
      operationId: 'Get_Highlights by channel_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List the highlights for a channel.',
      tags: ['Channels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String }))),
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
          live: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
    '/channels/:channel/programmes',
    describeRoute({
      description: 'Get programmes by channel',
      operationId: 'Get_Programmes by channel_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programmes by channel',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String }))),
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
  .get(
    '/channels/:channel/schedule/:date',
    describeRoute({
      description: 'Get schedule by channel',
      operationId: 'Get_Schedule by channel_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get schedule by channel',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String, date: Schema.String })),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
