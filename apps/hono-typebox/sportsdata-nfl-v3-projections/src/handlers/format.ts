import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlateOwnershipProjectionsBySlateID/:slateId',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        slateId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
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
    '/:format/DfsSlatesByWeek/:season/:week',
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
    '/:format/FantasyDefenseProjectionsByGame/:season/:week',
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
    '/:format/FantasyDefenseProjectionsBySeason/:season',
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
    '/:format/IdpPlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByTeam/:season/:week/:team',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        team: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByWeek/:season/:week',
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
    '/:format/PlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByTeam/:season/:week/:team',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        team: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByWeek/:season/:week',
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
    '/:format/PlayerSeasonProjectionStats/:season',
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
    '/:format/PlayerSeasonProjectionStatsByPlayerID/:season/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        team: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlateOwnershipProjections',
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
