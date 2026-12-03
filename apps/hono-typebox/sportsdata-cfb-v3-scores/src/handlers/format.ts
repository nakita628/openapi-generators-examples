import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formatHandler = new Hono()
  .get(
    '/:format/AreAnyGamesInProgress',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeason',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeasonDetails',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeasonType',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentWeek',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Games/:season',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        date: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByWeek/:season/:week',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LeagueHierarchy',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Union([Type.Literal('XML'), Type.Literal('JSON')]),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    tbValidator(
      'param',
      Type.Object({ format: Type.Union([Type.Literal('XML'), Type.Literal('JSON')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Union([Type.Literal('XML'), Type.Literal('JSON')]),
        team: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        teamid: Type.String(),
        numberofgames: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByWeek/:season/:week',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
