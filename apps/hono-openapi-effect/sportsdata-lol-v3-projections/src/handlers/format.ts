import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { DfsSlateSchema, PlayerGameProjectionSchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Dfs Slates By Date',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.Literals(['json', 'xml']), date: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerGameProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          date: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerGameProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          date: Schema.String,
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
