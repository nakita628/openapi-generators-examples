import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { PlayByPlaySchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:gameid',
    describeRoute({
      operationId: 'PlayByPlay',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlayByPlaySchema)) },
          },
          description: '',
        },
      },
      summary: 'Play By Play',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          gameid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:date/:minutes',
    describeRoute({
      operationId: 'PlayByPlayDelta',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayByPlaySchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Play By Play Delta',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          date: Schema.String,
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
