import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  LeagueObjectResponseSchema,
  MatchObjectResponseSchema,
  TeamObjectResponseSchema,
} from '../components'

export const leaguesHandler = new Hono()
  .get(
    '/leagues',
    describeRoute({
      operationId: 'get_leagues',
      summary: 'GET /leagues',
      description: 'Get league data',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LeagueObjectResponseSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id',
    describeRoute({
      operationId: 'get_leagues_by_league_id',
      summary: 'GET /leagues/{league_id}',
      description: 'Get data for a league',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LeagueObjectResponseSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id/matches',
    describeRoute({
      operationId: 'get_leagues_by_league_id_select_matches',
      summary: 'GET /leagues/{league_id}/matches',
      description: 'Get matches for a league (excluding amateur leagues)',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(MatchObjectResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id/matchIds',
    describeRoute({
      operationId: 'get_leagues_by_league_id_select_match_ids',
      summary: 'GET /leagues/{league_id}/matchIds',
      description: 'Get match IDs for a league (including amateur leagues)',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id/teams',
    describeRoute({
      operationId: 'get_leagues_by_league_id_select_teams',
      summary: 'GET /leagues/{league_id}/teams',
      description: 'Get teams for a league',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(TeamObjectResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
