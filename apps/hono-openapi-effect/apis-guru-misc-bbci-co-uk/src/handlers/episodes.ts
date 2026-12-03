import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

export const episodesHandler = new Hono()
  .get(
    '/episodes/:pid',
    describeRoute({
      description: 'Get the episode for a given episode identifier.',
      operationId: 'Get_Programme by PID_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Episode for a given pid.',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/episodes/:pid/next',
    describeRoute({
      description: 'Get Onward Journey (next programme)',
      operationId: 'Get_Onward_Journey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Onward Journey',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/episodes/:pid/postrolls',
    describeRoute({
      description: 'Get Follow-ups (post-rolls)',
      operationId: 'getPostRolls',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Follow-ups (post-rolls)',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/episodes/:pid/prerolls',
    describeRoute({
      description: 'Get Trailers (pre-rolls)',
      operationId: 'Get_Trailers (pre-rolls)_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Trailers (pre-rolls)',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/episodes/:pid/recommendations',
    describeRoute({
      description: 'Get programme recommendations',
      operationId: 'Get_Programme recommendations_',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) },
          },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programme recommendations',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
