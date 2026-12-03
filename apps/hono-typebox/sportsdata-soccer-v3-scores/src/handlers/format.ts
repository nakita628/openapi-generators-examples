import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Areas',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CanceledMemberships',
    tbValidator(
      'param',
      Type.Object({ format: Type.Union([Type.Literal('xml'), Type.Literal('json')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionDetails/:competition',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        competition: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionHierarchy',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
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
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        date: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        competition: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        teamid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        competition: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        teamid: Type.String(),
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
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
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
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        teamid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        days: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        roundid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        seasonid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        roundid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        date: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        roundid: Type.String(),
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
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Venues',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
