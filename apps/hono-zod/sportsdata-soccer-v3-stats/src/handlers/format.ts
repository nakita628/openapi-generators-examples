import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Areas',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScore/:gameid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), gameid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresByCompetition/:competition/:date',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        competition: z.string(),
        date: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:date/:minutes',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        date: z.string(),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaByCompetition/:competition/:date/:minutes',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        competition: z.string(),
        date: z.string(),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionDetails/:competition',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionHierarchy',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator('param', z.object({ format: z.enum(['json', 'xml']), date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        date: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:roundid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayer/:roundid/:playerid',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        roundid: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:roundid/:team',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        roundid: z.string(),
        team: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), days: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    sValidator('param', z.object({ format: z.enum(['json', 'xml']), competitionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Venues',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
