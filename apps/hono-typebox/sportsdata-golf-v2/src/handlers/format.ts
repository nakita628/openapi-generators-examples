import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formatHandler = new Hono()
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
    '/:format/DfsSlatesByTournament/:tournamentid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        tournamentid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries',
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
    '/:format/InjuriesByHistorical',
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
    '/:format/Leaderboard/:tournamentid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        tournamentid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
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
    '/:format/NewsByDate/:date',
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
    '/:format/NewsByPlayerID/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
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
    '/:format/PlayerTournamentProjectionStats/:tournamentid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        tournamentid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentStatsByPlayer/:tournamentid/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        tournamentid: Type.String(),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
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
    '/:format/Tournaments',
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
    '/:format/Tournaments/:season',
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
