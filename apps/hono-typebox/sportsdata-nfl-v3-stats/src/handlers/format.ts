import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveBoxScores',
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
  .get('/:format/AllTeams', tbValidator('param', Type.Object({ format: Type.String() })), (c) => { throw new Error('Not implemented') })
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
    '/:format/BoxScore/:season/:week/:hometeam',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        hometeam: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreByScoreIDV3/:scoreid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        scoreid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreV3/:season/:week/:hometeam',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        hometeam: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:season/:week',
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
    '/:format/BoxScoresDelta/:season/:week/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        minutes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaV3/:season/:week/:playerstoinclude/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        playerstoinclude: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('fantasy'), Type.Literal('idp')], {
            default: 'all',
          }),
        ),
        minutes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Byes/:season',
    tbValidator('param', Type.Object({ format: Type.String(), season: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeason',
    tbValidator('param', Type.Object({ format: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentWeek',
    tbValidator('param', Type.Object({ format: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DailyFantasyPlayers/:date',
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
    '/:format/DailyFantasyPoints/:date',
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
    '/:format/FantasyDefenseByGame/:season/:week',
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
    '/:format/FantasyDefenseByGameByTeam/:season/:week/:team',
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
    '/:format/FantasyDefenseBySeason/:season',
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
    '/:format/FantasyDefenseBySeasonByTeam/:season/:team',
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
    '/:format/FantasyPlayers',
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
    '/:format/FantasyPlayersIDP',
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
    '/:format/FinalBoxScores',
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
    '/:format/FreeAgents',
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
    '/:format/GameLeagueLeaders/:season/:week/:position/:column',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        position: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('OFFENSE'),
              Type.Literal('QB'),
              Type.Literal('RB'),
              Type.Literal('WR'),
              Type.Literal('TE'),
              Type.Literal('DEFENSE'),
              Type.Literal('DL'),
              Type.Literal('LB'),
              Type.Literal('DB'),
              Type.Literal('K'),
            ],
            { default: 'ALL' },
          ),
        ),
        column: Type.Union([
          Type.Literal('FantasyPoints'),
          Type.Literal('PassingYards'),
          Type.Literal('RushingYards'),
          Type.Literal('Receptions'),
          Type.Literal('Sacks'),
          Type.Literal('Interceptions'),
          Type.Literal('Touchdowns'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameStats/:season',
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
    '/:format/GameStatsByWeek/:season/:week',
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
    '/:format/Injuries/:season/:week',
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
    '/:format/Injuries/:season/:week/:team',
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
    '/:format/LastCompletedSeason',
    tbValidator('param', Type.Object({ format: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LastCompletedWeek',
    tbValidator('param', Type.Object({ format: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LiveBoxScores',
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
  .get('/:format/News', tbValidator('param', Type.Object({ format: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/NewsByDate/:date',
    tbValidator('param', Type.Object({ format: Type.String(), date: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    tbValidator('param', Type.Object({ format: Type.String(), playerid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByTeam/:team',
    tbValidator('param', Type.Object({ format: Type.String(), team: Type.String() })),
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
    '/:format/PlayerGameRedZoneInsideFiveStats/:season/:week',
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
    '/:format/PlayerGameRedZoneInsideTenStats/:season/:week',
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
    '/:format/PlayerGameRedZoneStats/:season/:week',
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
    '/:format/PlayerGameStatsByPlayerID/:season/:week/:playerid',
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
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Union([Type.Literal('JSON'), Type.Literal('XML')]),
        season: Type.String(),
        playerid: Type.String(),
        numberofgames: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByTeam/:season/:week/:team',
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
    '/:format/PlayerGameStatsByWeek/:season/:week',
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
    '/:format/PlayerGameStatsByWeekDelta/:season/:week/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        week: Type.String(),
        minutes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsDelta/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        minutes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerOwnership/:season/:week',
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
    '/:format/PlayerSeasonRedZoneInsideFiveStats/:season',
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
    '/:format/PlayerSeasonRedZoneInsideTenStats/:season',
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
    '/:format/PlayerSeasonRedZoneStats/:season',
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
    '/:format/PlayerSeasonStatsByPlayerID/:season/:playerid',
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
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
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
    '/:format/PlayerSeasonThirdDownStats/:season',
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
    '/:format/Players/:team',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        team: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ProBowlers/:season',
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
    '/:format/RecentlyUpdatedBoxScores/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        minutes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Rookies/:season',
    tbValidator('param', Type.Object({ format: Type.String(), season: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedules/:season',
    tbValidator('param', Type.Object({ format: Type.String(), season: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Scores/:season',
    tbValidator('param', Type.Object({ format: Type.String(), season: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByDate/:date',
    tbValidator('param', Type.Object({ format: Type.String(), date: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByWeek/:season/:week',
    tbValidator(
      'param',
      Type.Object({ format: Type.String(), season: Type.String(), week: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonLeagueLeaders/:season/:position/:column',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        season: Type.String(),
        position: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('OFFENSE'),
              Type.Literal('QB'),
              Type.Literal('RB'),
              Type.Literal('WR'),
              Type.Literal('TE'),
              Type.Literal('DEFENSE'),
              Type.Literal('DL'),
              Type.Literal('LB'),
              Type.Literal('DB'),
              Type.Literal('K'),
            ],
            { default: 'ALL' },
          ),
        ),
        column: Type.Union([
          Type.Literal('FantasyPoints'),
          Type.Literal('PassingYards'),
          Type.Literal('RushingYards'),
          Type.Literal('Receptions'),
          Type.Literal('Sacks'),
          Type.Literal('Interceptions'),
          Type.Literal('Touchdowns'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedBoxScoresV3/:numberofplays',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        numberofplays: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedScores/:numberofplays',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        numberofplays: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Stadiums', tbValidator('param', Type.Object({ format: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Standings/:season',
    tbValidator('param', Type.Object({ format: Type.String(), season: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStats/:season/:week',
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
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Union([Type.Literal('JSON'), Type.Literal('XML')]),
        season: Type.String(),
        teamid: Type.String(),
        numberofgames: Type.String(),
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
  .get('/:format/Teams', tbValidator('param', Type.Object({ format: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Teams/:season',
    tbValidator('param', Type.Object({ format: Type.String(), season: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Timeframes/:type',
    tbValidator('param', Type.Object({ format: Type.String(), type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingSeason',
    tbValidator('param', Type.Object({ format: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingWeek',
    tbValidator('param', Type.Object({ format: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
