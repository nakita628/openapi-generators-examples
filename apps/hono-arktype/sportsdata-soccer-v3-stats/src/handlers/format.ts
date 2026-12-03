import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    sValidator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Areas', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/BoxScore/:gameid',
    sValidator('param', type({ format: "'xml' | 'json'", gameid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresByCompetition/:competition/:date',
    sValidator('param', type({ format: "'xml' | 'json'", competition: 'string', date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:date/:minutes',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string', minutes: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaByCompetition/:competition/:date/:minutes',
    sValidator(
      'param',
      type({ format: "'xml' | 'json'", competition: 'string', date: 'string', minutes: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionDetails/:competition',
    sValidator('param', type({ format: "'xml' | 'json'", competition: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionHierarchy',
    sValidator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Competitions', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator('param', type({ format: "'json' | 'xml'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    sValidator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    sValidator('param', type({ format: "'xml' | 'json'", competition: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    sValidator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    sValidator('param', type({ format: "'xml' | 'json'", competition: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    sValidator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator('param', type({ format: "'xml' | 'json'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByDate/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:roundid',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayer/:roundid/:playerid',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:roundid/:team',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Players', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/PlayersByTeam/:teamid',
    sValidator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    sValidator('param', type({ format: "'xml' | 'json'", days: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    sValidator('param', type({ format: "'xml' | 'json'", seasonid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Teams', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    sValidator('param', type({ format: "'json' | 'xml'", competitionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    sValidator('param', type({ format: "'xml' | 'json'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Venues', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
