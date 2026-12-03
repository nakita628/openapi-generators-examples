import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    describeRoute({
      description: 'List of NFL Draft picks',
      operationId: 'getDraftPicks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DraftPickSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL Draft picks',
      tags: ['draft'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          nflTeam: Schema.optionalKey(Schema.String),
          college: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft/positions',
    describeRoute({
      description: 'List of NFL positions',
      operationId: 'getNFLPositions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DraftPositionSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL positions',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft/teams',
    describeRoute({
      description: 'List of NFL teams',
      operationId: 'getNFLTeams',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DraftTeamSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL teams',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
