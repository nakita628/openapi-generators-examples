import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConferenceSchema,
  GameSchema,
  PlayerSchema,
  SeasonSchema,
  StadiumSchema,
  TeamSchema,
  TeamGameSchema,
  TeamSeasonSchema,
  TournamentSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/AreAnyGamesInProgress',
    describeRoute({
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
      operationId: 'AreGamesInProgress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.boolean()) } },
          description: '',
        },
      },
      summary: 'Are Games In Progress',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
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
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Games/:season',
    describeRoute({
      operationId: 'Schedules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Schedules',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    describeRoute({
      description:
        'This endpoint provides all currently injured college basketball players, along with injury details.',
      operationId: 'InjuredPlayers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Injured Players',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LeagueHierarchy',
    describeRoute({
      operationId: 'LeagueHierarchy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ConferenceSchema)) } },
          description: '',
        },
      },
      summary: 'League Hierarchy',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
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
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'PlayerDetailsByActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Player Details by Active',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    describeRoute({
      operationId: 'PlayerDetailsByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Player Details by Team',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
    describeRoute({
      operationId: 'Stadiums',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StadiumSchema)) } },
          description: '',
        },
      },
      summary: 'Stadiums',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamGameSchema)) } },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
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
          content: { 'application/json': { schema: resolver(v.array(TeamGameSchema)) } },
          description: '',
        },
      },
      summary: 'Team Game Logs By Season',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        teamid: v.string(),
        numberofgames: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSchedule/:season/:team',
    describeRoute({
      operationId: 'TeamSchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Team Schedule',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(TeamSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournament/:season',
    describeRoute({
      operationId: 'TournamentHierarchy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TournamentSchema) } },
          description: '',
        },
      },
      summary: 'Tournament Hierarchy',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/teams',
    describeRoute({
      operationId: 'Teams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamSchema)) } },
          description: '',
        },
      },
      summary: 'Teams',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
