import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DfsSlateSchema,
  PlayerSchema,
  PlayerGameProjectionSchema,
  PlayerSeasonProjectionSchema,
  StartingLineupsSchema,
  TeamDepthChartSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const formatHandler = new Hono()
  .get(
    '/:format/DepthCharts',
    describeRoute({
      description: 'Returns Depth Charts for all active MLB teams.',
      operationId: 'DepthCharts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamDepthChartSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Depth Charts',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DfsSlateSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'DFS Slates by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    describeRoute({
      description:
        'This endpoint provides all currently injured MLB players, along with injury details.',
      operationId: 'InjuredPlayers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayerSchema))) },
          },
          description: '',
        },
      },
      summary: 'Injured Players',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByDateWInjuriesDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          date: Type.String(),
          playerid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStatsWithAdp',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerSeasonProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats (with ADP)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/StartingLineupsByDate/:date',
    describeRoute({
      operationId: 'StartingLineupsByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(StartingLineupsSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Starting Lineups by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
