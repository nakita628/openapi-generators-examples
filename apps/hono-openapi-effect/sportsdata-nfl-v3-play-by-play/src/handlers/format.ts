import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { PlayByPlaySchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:season/:week/:hometeam',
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
          season: Schema.String,
          week: Schema.String,
          hometeam: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:season/:week/:minutes',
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
          season: Schema.String,
          week: Schema.String,
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedPlayByPlay/:numberofplays',
    describeRoute({
      description:
        'Gets simulated live play-by-play of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'PlayByPlaySimulation',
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
      summary: 'Play By Play Simulation',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          numberofplays: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
