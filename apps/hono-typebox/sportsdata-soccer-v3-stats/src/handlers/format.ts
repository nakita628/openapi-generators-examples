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
    '/:format/BoxScore/:gameid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        gameid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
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
    '/:format/BoxScoresByCompetition/:competition/:date',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        competition: Type.String(),
        date: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:date/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        date: Type.String(),
        minutes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaByCompetition/:competition/:date/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        competition: Type.String(),
        date: Type.String(),
        minutes: Type.String(),
      }),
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
    '/:format/DfsSlatesByDate/:date',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
        date: Type.String(),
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
    '/:format/PlayerGameStatsByDate/:date',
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
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        date: Type.String(),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:roundid',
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
    '/:format/PlayerSeasonStatsByPlayer/:roundid/:playerid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        roundid: Type.String(),
        playerid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:roundid/:team',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        roundid: Type.String(),
        team: Type.String(),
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
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
        competitionId: Type.String(),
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
