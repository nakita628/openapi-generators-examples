import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BoxScoreSchema,
  DfsSlateSchema,
  GameSchema,
  NewsSchema,
  PlayerSchema,
  PlayerGameSchema,
  PlayerSeasonSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
  TeamSchema,
  TeamGameSchema,
  TeamSeasonSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/AllTeams',
    describeRoute({
      operationId: 'TeamsAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
          description: '',
        },
      },
      summary: 'Teams (All)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/AreAnyGamesInProgress',
    describeRoute({
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
      operationId: 'AreGamesInProgress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('boolean')) } },
          description: '',
        },
      },
      summary: 'Are Games In Progress',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScore/:gameid',
    describeRoute({
      operationId: 'BoxScore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BoxScoreSchema) } },
          description: '',
        },
      },
      summary: 'Box Score',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", gameid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
    describeRoute({
      operationId: 'BoxScoresByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BoxScoreSchema).array()) } },
          description: '',
        },
      },
      summary: 'Box Scores by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:date/:minutes',
    describeRoute({
      operationId: 'BoxScoresByDateDelta',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BoxScoreSchema).array()) } },
          description: '',
        },
      },
      summary: 'Box Scores by Date Delta',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string', minutes: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeason',
    describeRoute({
      operationId: 'CurrentSeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeasonSchema) } },
          description: '',
        },
      },
      summary: 'Current Season',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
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
    '/:format/FreeAgents',
    describeRoute({
      operationId: 'PlayerDetailsByFreeAgents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Details by Free Agents',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Games/:season',
    describeRoute({
      operationId: 'Schedules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Schedules',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HitterVsPitcher/:hitterid/:pitcherid',
    describeRoute({
      operationId: 'BatterVsPitcherStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Batter vs. Pitcher Stats',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", hitterid: 'string', pitcherid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    describeRoute({
      operationId: 'News',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'News',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByDate/:date',
    describeRoute({
      operationId: 'NewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'News by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'NewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'News by Player',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    describeRoute({
      operationId: 'PlayerDetailsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerSchema) } },
          description: '',
        },
      },
      summary: 'Player Details by Player',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByDate/:date',
    describeRoute({
      operationId: 'PlayerGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerGameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Game Stats by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'PlayerGameStatsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerGameSchema) } },
          description: '',
        },
      },
      summary: 'Player Game Stats by Player',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    describeRoute({
      operationId: 'PlayerGameLogsBySeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerGameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Game Logs By Season',
    }),
    validator(
      'param',
      type({
        format: "'JSON' | 'XML'",
        season: 'string',
        playerid: 'string',
        numberofgames: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonAwayStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonAwayStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Season Away Stats',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonHomeStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonHomeStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Season Home Stats',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonSplitStats/:season/:split',
    describeRoute({
      operationId: 'PlayerSeasonSplitStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Season Split Stats',
    }),
    validator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', split: "'L' | 'R' | 'S'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Season Stats',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayer/:season/:playerid',
    describeRoute({
      operationId: 'PlayerSeasonStatsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerSeasonSchema) } },
          description: '',
        },
      },
      summary: 'Player Season Stats By Player',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
    describeRoute({
      operationId: 'PlayerSeasonStatsByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Season Stats by Team',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsSplitByTeam/:season',
    describeRoute({
      operationId: 'PlayerSeasonStatsSplitByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Season Stats Split By Team',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'PlayerDetailsByActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Details by Active',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    describeRoute({
      operationId: 'PlayersByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Players by Team',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
    describeRoute({
      operationId: 'Stadiums',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(StadiumSchema).array()) } },
          description: '',
        },
      },
      summary: 'Stadiums',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:season',
    describeRoute({
      operationId: 'Standings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(StandingSchema).array()) } },
          description: '',
        },
      },
      summary: 'Standings',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamGameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    describeRoute({
      description: 'Game by game log of total team statistics.',
      operationId: 'TeamGameLogsBySeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamGameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Game Logs By Season',
    }),
    validator(
      'param',
      type({
        format: "'JSON' | 'XML'",
        season: 'string',
        teamid: 'string',
        numberofgames: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamHittersVsPitcher/:gameid/:team',
    describeRoute({
      operationId: 'TeamHittingVsStartingPitcher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Hitting vs. Starting Pitcher',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", gameid: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/teams',
    describeRoute({
      operationId: 'TeamsActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
          description: '',
        },
      },
      summary: 'Teams (Active)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
