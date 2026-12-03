import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GameSchema,
  NewsSchema,
  PlayerSchema,
  RefereeSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
  TeamSchema,
  TeamDepthChartSchema,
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
          content: { 'application/json': { schema: resolver(z.array(TeamSchema)) } },
          description: '',
        },
      },
      summary: 'Teams (All)',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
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
          content: { 'application/json': { schema: resolver(z.boolean()) } },
          description: '',
        },
      },
      summary: 'Are Games In Progress',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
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
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DepthCharts',
    describeRoute({
      description: 'Returns the full list of NBA Referees.',
      operationId: 'DepthCharts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamDepthChartSchema)) } },
          description: '',
        },
      },
      summary: 'Depth Charts',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FreeAgents',
    describeRoute({
      operationId: 'PlayerDetailsByFreeAgent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Player Details by Free Agent',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Games/:season',
    describeRoute({
      operationId: 'Schedules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Schedules',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    describeRoute({
      operationId: 'News',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByDate/:date',
    describeRoute({
      operationId: 'NewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'NewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News by Player',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
    ),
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
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'PlayerDetailsByActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Player Details by Active',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    describeRoute({
      description: 'This endpoint provides active player details by team.',
      operationId: 'PlayersByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Players by Team',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Referees',
    describeRoute({
      description: 'Returns the full list of NBA Referees.',
      operationId: 'Referees',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(RefereeSchema)) } },
          description: '',
        },
      },
      summary: 'Referees',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
    describeRoute({
      operationId: 'Stadiums',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(StadiumSchema)) } },
          description: '',
        },
      },
      summary: 'Stadiums',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:season',
    describeRoute({
      operationId: 'Standings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(StandingSchema)) } },
          description: '',
        },
      },
      summary: 'Standings',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamGameSchema)) } },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    describeRoute({
      description: 'Game by game log of total team statistics.',
      operationId: 'TeamGameLogsBySeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamGameSchema)) } },
          description: '',
        },
      },
      summary: 'Team Game Logs By Season',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        teamid: z.string(),
        numberofgames: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/teams',
    describeRoute({
      operationId: 'TeamsActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSchema)) } },
          description: '',
        },
      },
      summary: 'Teams (Active)',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
