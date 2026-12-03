import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  DfsSlateWithOwnershipProjectionSchema,
  FantasyDefenseGameProjectionSchema,
  FantasyDefenseSeasonProjectionSchema,
  PlayerSchema,
  PlayerGameProjectionSchema,
  PlayerSeasonProjectionSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlateOwnershipProjectionsBySlateID/:slateId',
    describeRoute({
      description:
        'Slate Ownership Projections for a specific slate. Projections are for GPP format ownership. Will return an empty list if the slate is not yet projected or not a slate we have projections for.',
      operationId: 'DfsSlateOwnershipProjectionsBySlateid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DfsSlateWithOwnershipProjectionSchema) },
          },
          description: '',
        },
      },
      summary: 'DFS Slate Ownership Projections by SlateID',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", slateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DfsSlateSchema).array()) } },
          description: '',
        },
      },
      summary: 'DFS Slates by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByWeek/:season/:week',
    describeRoute({
      operationId: 'DfsSlatesByWeek',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DfsSlateSchema).array()) } },
          description: '',
        },
      },
      summary: 'DFS Slates by Week',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseProjectionsByGame/:season/:week',
    describeRoute({
      operationId: 'ProjectedFantasyDefenseGameStatsWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(FantasyDefenseGameProjectionSchema).array()),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Fantasy Defense Game Stats (w/ DFS Salaries)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseProjectionsBySeason/:season',
    describeRoute({
      operationId: 'ProjectedFantasyDefenseSeasonStatsWAdp',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(FantasyDefenseSeasonProjectionSchema).array()),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Fantasy Defense Season Stats (w/ ADP)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    describeRoute({
      operationId: 'IdpProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalaries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerGameProjectionSchema) } },
          description: '',
        },
      },
      summary: 'IDP Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
    }),
    validator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByTeam/:season/:week/:team',
    describeRoute({
      operationId: 'IdpProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'IDP Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
    }),
    validator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByWeek/:season/:week',
    describeRoute({
      operationId: 'IdpProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'IDP Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    describeRoute({
      description:
        'This endpoint provides all currently injured NFL players, along with injury details.',
      operationId: 'InjuredPlayers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Injured Players',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalaries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerGameProjectionSchema) } },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
    }),
    validator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByTeam/:season/:week/:team',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
    }),
    validator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByWeek/:season/:week',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStatsWAdp',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerSeasonProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats (w/ ADP)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByPlayerID/:season/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStatsByPlayerWAdp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerSeasonProjectionSchema) } },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats by Player (w/ ADP)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStatsByTeamWAdp',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerSeasonProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats by Team (w/ ADP)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlateOwnershipProjections',
    describeRoute({
      description:
        'Grabs DFS Slates which have not yet started for which we have DFS Ownership projections. ',
      operationId: 'UpcomingDfsSlateOwnershipProjections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(DfsSlateWithOwnershipProjectionSchema).array()),
            },
          },
          description: '',
        },
      },
      summary: 'Upcoming DFS Slate Ownership Projections',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
