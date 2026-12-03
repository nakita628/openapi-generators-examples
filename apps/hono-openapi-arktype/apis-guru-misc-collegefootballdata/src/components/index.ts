import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AdvancedGameStatSchema = type({
  'defense?': type({
    'drives?': 'number.integer',
    'explosiveness?': 'number',
    'lineYards?': 'number',
    'lineYardsTotal?': 'number',
    'openFieldYards?': 'number',
    'openFieldYardsTotal?': 'number.integer',
    'passingDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
    }),
    'passingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'plays?': 'number.integer',
    'powerSuccess?': 'number',
    'ppa?': 'number',
    'rushingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'secondLevelYards?': 'number',
    'secondLevelYardsTotal?': 'number.integer',
    'standardDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
    }),
    'stuffRate?': 'number',
    'successRate?': 'number',
    'totalPPA?': 'number',
  }),
  'gameId?': 'number.integer',
  'offense?': type({
    'drives?': 'number.integer',
    'explosiveness?': 'number',
    'lineYards?': 'number',
    'lineYardsTotal?': 'number',
    'openFieldYards?': 'number',
    'openFieldYardsTotal?': 'number.integer',
    'passingDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
    }),
    'passingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'plays?': 'number.integer',
    'powerSuccess?': 'number',
    'ppa?': 'number',
    'rushingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'secondLevelYards?': 'number',
    'secondLevelYardsTotal?': 'number.integer',
    'standardDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'successRate?': 'number',
    }),
    'stuffRate?': 'number',
    'successRate?': 'number',
    'totalPPA?': 'number',
  }),
  'opponent?': 'string',
  'season?': 'number.integer',
  'team?': 'string',
  'week?': 'number.integer',
}).configure({ ref: 'AdvancedGameStat' })

export type AdvancedGameStat = typeof AdvancedGameStatSchema.infer

export const AdvancedSeasonStatSchema = type({
  'conference?': 'string',
  'defense?': type({
    'drives?': 'number.integer',
    'explosiveness?': 'number',
    'fieldPosition?': type({ 'averagePredictedPoints?': 'number', 'averageStart?': 'number' }),
    'havoc?': type({ 'db?': 'number', 'frontSeven?': 'number', 'total?': 'number' }),
    'lineYards?': 'number',
    'lineYardsTotal?': 'number',
    'openFieldYards?': 'number',
    'openFieldYardsTotal?': 'number.integer',
    'passingDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
    }),
    'passingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'plays?': 'number.integer',
    'pointsPerOpportunity?': 'number',
    'powerSuccess?': 'number',
    'ppa?': 'number',
    'rushingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'secondLevelYards?': 'number',
    'secondLevelYardsTotal?': 'number.integer',
    'standardDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
    }),
    'stuffRate?': 'number',
    'successRate?': 'number',
    'totalOpportunies?': 'number.integer',
    'totalPPA?': 'number',
  }),
  'offense?': type({
    'drives?': 'number.integer',
    'explosiveness?': 'number',
    'fieldPosition?': type({ 'averagePredictedPoints?': 'number', 'averageStart?': 'number' }),
    'havoc?': type({ 'db?': 'number', 'frontSeven?': 'number', 'total?': 'number' }),
    'lineYards?': 'number',
    'lineYardsTotal?': 'number',
    'openFieldYards?': 'number',
    'openFieldYardsTotal?': 'number.integer',
    'passingDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
    }),
    'passingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'plays?': 'number.integer',
    'pointsPerOpportunity?': 'number',
    'powerSuccess?': 'number',
    'ppa?': 'number',
    'rushingPlays?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
      'totalPPA?': 'number',
    }),
    'secondLevelYards?': 'number',
    'secondLevelYardsTotal?': 'number.integer',
    'standardDowns?': type({
      'explosiveness?': 'number',
      'ppa?': 'number',
      'rate?': 'number',
      'successRate?': 'number',
    }),
    'stuffRate?': 'number',
    'successRate?': 'number',
    'totalOpportunies?': 'number.integer',
    'totalPPA?': 'number',
  }),
  'season?': 'number.integer',
  'team?': 'string',
}).configure({ ref: 'AdvancedSeasonStat' })

export type AdvancedSeasonStat = typeof AdvancedSeasonStatSchema.infer

export const BoxScoreSchema = type({
  'players?': type({
    'ppa?': type(
      type({
        'average?': type({
          'passing?': 'number',
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'rushing?': 'number',
          'total?': 'number',
        }),
        'cumulative?': type({
          'passing?': 'number',
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'rushing?': 'number',
          'total?': 'number',
        }),
        'player?': 'string',
        'position?': 'string',
        'team?': 'string',
      }),
    ).array(),
    'usage?': type(
      type({
        'passing?': 'number',
        'player?': 'string',
        'position?': 'string',
        'quarter1?': 'number',
        'quarter2?': 'number',
        'quarter3?': 'number',
        'quarter4?': 'number',
        'rushing?': 'number',
        'team?': 'string',
        'total?': 'number',
      }),
    ).array(),
  }),
  'teams?': type({
    'cumulativePpa?': type(
      type({
        'overall?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'passing?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'plays?': 'number',
        'rushing?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'team?': 'string',
      }),
    ).array(),
    'explosiveness?': type(
      type({
        'overall?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'team?': 'string',
      }),
    ).array(),
    'fieldPosition?': type(
      type({
        'averageStart?': 'number',
        'averageStartingPredictedPoints?': 'number',
        'team?': 'string',
      }),
    ).array(),
    'havoc?': type(
      type({ 'db?': 'number', 'frontSeven?': 'number', 'team?': 'string', 'total?': 'number' }),
    ).array(),
    'ppa?': type(
      type({
        'overall?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'passing?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'plays?': 'number',
        'rushing?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'team?': 'string',
      }),
    ).array(),
    'rushing?': type(
      type({
        'lineYards?': 'number',
        'lineYardsAverage?': 'number',
        'openFieldYards?': 'number.integer',
        'openFieldYardsAverage?': 'number',
        'powerSuccess?': 'number',
        'secondLevelYards?': 'number.integer',
        'secondLevelYardsAverage?': 'number',
        'stuffRate?': 'number',
        'team?': 'string',
      }),
    ).array(),
    'scoringOpportunities?': type(
      type({
        'opportunities?': 'number.integer',
        'points?': 'number.integer',
        'pointsPerOpportunity?': 'number',
        'team?': 'string',
      }),
    ).array(),
    'successRates?': type(
      type({
        'overall?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'passingDowns?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'standardDowns?': type({
          'quarter1?': 'number',
          'quarter2?': 'number',
          'quarter3?': 'number',
          'quarter4?': 'number',
          'total?': 'number',
        }),
        'team?': 'string',
      }),
    ).array(),
  }),
}).configure({ ref: 'BoxScore' })

export type BoxScore = typeof BoxScoreSchema.infer

export const CoachSchema = type({
  'first_name?': 'string',
  'hire_date?': 'string',
  'last_name?': 'string',
  'seasons?': type(
    type({
      'games?': 'number.integer',
      'losses?': 'number.integer',
      'postseason_rank?': type('number.integer').describe('Final ranking in the AP poll'),
      'preseason_rank?': type('number.integer').describe('Rank in the AP preseason poll'),
      'school?': 'string',
      'sp_defense?': type('number').describe('Final SP+ defensive rating'),
      'sp_offense?': type('number').describe('Final SP+ offensive rating'),
      'sp_overall?': type('number').describe('Final overall SP+ rating'),
      'srs?': type('number').describe('Final SRS rankings'),
      'ties?': 'number.integer',
      'wins?': 'number.integer',
      'year?': 'string',
    }),
  ).array(),
}).configure({ ref: 'Coach' })

export type Coach = typeof CoachSchema.infer

export const ConferenceSchema = type({
  'abbreviation?': 'string',
  'classification?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
  'short_name?': 'string',
}).configure({ ref: 'Conference' })

export type Conference = typeof ConferenceSchema.infer

export const ConferenceSPRatingSchema = type({
  'conference?': 'string',
  'defense?': type({
    'explosiveness?': 'number',
    'havoc?': type({ 'db?': 'number', 'frontSeven?': 'number', 'total?': 'number' }),
    'pasing?': 'number',
    'passingDowns?': 'number',
    'rating?': 'number',
    'rushing?': 'number',
    'standardDowns?': 'number',
    'success?': 'number',
  }),
  'offense?': type({
    'explosiveness?': 'number',
    'pace?': 'number',
    'passing?': 'number',
    'passingDowns?': 'number',
    'rating?': 'number',
    'runRate?': 'number',
    'rushing?': 'number',
    'standardDowns?': 'number',
    'success?': 'number',
  }),
  'rating?': 'number',
  'secondOrderWins?': 'number',
  'sos?': 'number',
  'specialTeams?': type({ 'rating?': 'number' }),
  'year?': 'number.integer',
}).configure({ ref: 'ConferenceSPRating' })

export type ConferenceSPRating = typeof ConferenceSPRatingSchema.infer

export const DraftPickSchema = type({
  'collegeAthleteId?': 'number.integer',
  'collegeConference?': 'string',
  'collegeId?': 'number.integer',
  'collegeTeam?': 'string',
  'height?': 'number.integer',
  'hometownInfo?': type({
    'city?': 'string',
    'country?': 'string',
    'countryFips?': 'number.integer',
    'latitude?': 'number',
    'longitude?': 'number',
    'state?': 'string',
  }),
  'name?': 'string',
  'nflAthleteId?': 'number.integer',
  'nflTeam?': 'string',
  'overall?': 'number.integer',
  'pick?': 'number.integer',
  'position?': 'string',
  'preDraftGrade?': 'number.integer',
  'preDraftPositionRanking?': 'number.integer',
  'preDraftRanking?': 'number.integer',
  'round?': 'number.integer',
  'weight?': 'number.integer',
  'year?': 'number.integer',
}).configure({ ref: 'DraftPick' })

export type DraftPick = typeof DraftPickSchema.infer

export const DraftPositionSchema = type({ 'abbreviation?': 'string', 'name?': 'string' }).configure(
  { ref: 'DraftPosition' },
)

export type DraftPosition = typeof DraftPositionSchema.infer

export const DraftTeamSchema = type({
  'displayName?': 'string',
  'location?': 'string',
  'logo?': 'string',
  'nickname?': 'string',
}).configure({ ref: 'DraftTeam' })

export type DraftTeam = typeof DraftTeamSchema.infer

export const DriveSchema = type({
  'defense?': 'string',
  'defense_conference?': 'string',
  'drive_number?': 'number.integer',
  'drive_result?': 'string',
  'end_defense_score?': 'number.integer',
  'end_offense_score?': 'number.integer',
  'end_period?': 'number.integer',
  'end_time?': type({ 'minutes?': 'number.integer', 'seconds?': 'number.integer' }),
  'end_yardline?': 'number.integer',
  'end_yards_to_goal?': 'number.integer',
  'game_id?': 'number.integer',
  'id?': 'number.integer',
  'is_home_offense?': 'boolean',
  'offense?': 'string',
  'offense_conference?': 'string',
  'plays?': 'number.integer',
  'scoring?': 'boolean',
  'start_defense_score?': 'number.integer',
  'start_offense_score?': 'number.integer',
  'start_period?': 'number.integer',
  'start_time?': type({ 'minutes?': 'number.integer', 'seconds?': 'number.integer' }),
  'start_yardline?': 'number.integer',
  'start_yards_to_goal?': 'number.integer',
  'yards?': 'number.integer',
}).configure({ ref: 'Drive' })

export type Drive = typeof DriveSchema.infer

export const GameSchema = type({
  'attendance?': 'number.integer',
  'away_conference?': 'string',
  'away_division?': 'string',
  'away_id?': 'number.integer',
  'away_line_scores?': 'number.integer[]',
  'away_points?': 'number.integer',
  'away_post_win_prob?': 'number',
  'away_postgame_elo?': 'number.integer',
  'away_pregame_elo?': 'number.integer',
  'away_team?': 'string',
  'completed?': 'boolean',
  'conference_game?': 'boolean',
  'excitement_index?': 'number',
  'highlights?': 'string',
  'home_conference?': 'string',
  'home_division?': 'string',
  'home_id?': 'number.integer',
  'home_line_scores?': 'number.integer[]',
  'home_points?': 'number.integer',
  'home_post_win_prob?': 'number',
  'home_postgame_elo?': 'number.integer',
  'home_pregame_elo?': 'number.integer',
  'home_team?': 'string',
  'id?': 'number.integer',
  'neutral_site?': 'boolean',
  'notes?': 'string',
  'season?': 'number.integer',
  'season_type?': 'string',
  'start_date?': 'string',
  'start_time_tbd?': 'boolean',
  'venue?': 'string',
  'venue_id?': 'number.integer',
  'week?': 'number.integer',
}).configure({ ref: 'Game' })

export type Game = typeof GameSchema.infer

export const GameLinesSchema = type({
  'awayConference?': 'string',
  'awayScore?': 'number.integer',
  'awayTeam?': 'string',
  'homeConference?': 'string',
  'homeScore?': 'number.integer',
  'homeTeam?': 'string',
  'id?': 'number.integer',
  'lines?': type(
    type({
      'awayMoneyline?': 'number',
      'formattedSpread?': 'string',
      'homeMoneyline?': 'number',
      'overUnder?': 'number',
      'overUnderOpen?': 'number',
      'provider?': 'string',
      'spread?': 'number',
      'spreadOpen?': 'number',
    }),
  ).array(),
  'season?': 'number.integer',
  'seasonType?': 'string',
  'startDate?': 'string',
  'week?': 'number.integer',
}).configure({ ref: 'GameLines' })

export type GameLines = typeof GameLinesSchema.infer

export const GameMediaSchema = type({
  'awayConference?': 'string',
  'awayTeam?': 'string',
  'homeConference?': 'string',
  'homeTeam?': 'string',
  'id?': 'number.integer',
  'isStartTimeTBD?': 'boolean',
  'mediaType?': 'string',
  'outlet?': 'string',
  'season?': 'number.integer',
  'seasonType?': 'string',
  'startTime?': 'string',
  'week?': 'number.integer',
}).configure({ ref: 'GameMedia' })

export type GameMedia = typeof GameMediaSchema.infer

export const GamePPASchema = type({
  'conference?': 'string',
  'defense?': type({
    'firstDown?': 'number',
    'overall?': 'number',
    'passing?': 'number',
    'rushing?': 'number',
    'secondDown?': 'number',
    'thirdDown?': 'number',
  }),
  'gameId?': 'number.integer',
  'offense?': type({
    'firstDown?': 'number',
    'overall?': 'number',
    'passing?': 'number',
    'rushing?': 'number',
    'secondDown?': 'number',
    'thirdDown?': 'number',
  }),
  'opponent?': 'string',
  'season?': 'number.integer',
  'team?': 'string',
  'week?': 'number.integer',
}).configure({ ref: 'GamePPA' })

export type GamePPA = typeof GamePPASchema.infer

export const GameWeatherSchema = type({
  'awayConference?': 'string',
  'awayTeam?': 'string',
  'dewPoint?': 'number',
  'gameIndoors?': 'boolean',
  'homeConference?': 'string',
  'homeTeam?': 'string',
  'humidity?': 'number',
  'id?': 'number.integer',
  'precipitation?': 'number',
  'pressure?': 'number',
  'season?': 'number.integer',
  'seasonType?': 'string',
  'snowfall?': 'number',
  'startTime?': 'string',
  'temperature?': 'number',
  'venue?': 'string',
  'venueId?': 'number.integer',
  'weatherCondition?': 'string',
  'weatherConditionCode?': 'number.integer',
  'week?': 'number.integer',
  'windDirection?': 'number',
  'windSpeed?': 'number',
}).configure({ ref: 'GameWeather' })

export type GameWeather = typeof GameWeatherSchema.infer

export const LivePlayByPlaySchema = type({
  'clock?': 'string',
  'distance?': 'number.integer',
  'down?': 'number.integer',
  'drives?': type(
    type({
      'defense?': 'string',
      'defenseId?': 'number.integer',
      'duration?': 'string',
      'endClock?': 'string',
      'endPeriod?': 'number.integer',
      'endYardsToGoal?': 'number.integer',
      'id?': 'number.integer',
      'offense?': 'string',
      'offenseId?': 'number.integer',
      'playCount?': 'number.integer',
      'plays?': type(
        type({
          'awayScore?': 'number.integer',
          'clock?': 'string',
          'distance?': 'number.integer',
          'down?': 'number.integer',
          'downType?': 'string',
          'epa?': 'number',
          'garbageTime?': 'boolean',
          'homeScore?': 'number.integer',
          'id?': 'number.integer',
          'period?': 'number.integer',
          'playText?': 'string',
          'playType?': 'string',
          'playTypeId?': 'number.integer',
          'rushPass?': 'string',
          'success?': 'boolean',
          'team?': 'string',
          'teamId?': 'number.integer',
          'wallclock?': 'string',
          'yardsGained?': 'number.integer',
          'yardsToGoal?': 'number.integer',
        }),
      ).array(),
      'scoringOpportunity?': 'boolean',
      'startClock?': 'string',
      'startPeriod?': 'number.integer',
      'startYardsToGoal?': 'number.integer',
      'yards?': 'number.integer',
    }),
  ).array(),
  'id?': 'number.integer',
  'period?': 'number.integer',
  'possession?': 'string',
  'status?': 'string',
  'teams?': type(
    type({
      'drives?': 'number.integer',
      'epaPerPass?': 'number',
      'epaPerPlay?': 'number',
      'epaPerRush?': 'number',
      'explosiveness?': 'number',
      'homeAway?': 'string',
      'lineYards?': 'number.integer',
      'lineYardsPerRush?': 'number',
      'openFieldYards?': 'number.integer',
      'openFieldYardsPerRush?': 'number',
      'passingDownSuccessRate?': 'number',
      'passingEpa?': 'number',
      'plays?': 'number.integer',
      'points?': 'number.integer',
      'pointsPerOpportunity?': 'number',
      'rushingEpa?': 'number',
      'scoringOpportunities?': 'number.integer',
      'secondLevelYards?': 'number.integer',
      'secondLevelYardsPerRush?': 'number',
      'standardDownSuccessRate?': 'number',
      'successRate?': 'number',
      'team?': 'string',
      'teamId?': 'number.integer',
      'totalEpa?': 'number',
    }),
  ).array(),
  'yardsToGoal?': 'number.integer',
}).configure({ ref: 'LivePlayByPlay' })

export type LivePlayByPlay = typeof LivePlayByPlaySchema.infer

export const PlaySchema = type({
  'away?': 'string',
  'clock?': type({ 'minutes?': 'number.integer', 'seconds?': 'number.integer' }),
  'defense?': 'string',
  'defense_conference?': 'string',
  'defense_score?': 'number.integer',
  'defense_timeouts?': 'number.integer',
  'distance?': 'number.integer',
  'down?': 'number.integer',
  'drive_id?': 'number.integer',
  'drive_number?': 'number.integer',
  'game_id?': 'number.integer',
  'home?': 'string',
  'id?': 'number.integer',
  'offense?': 'string',
  'offense_conference?': 'string',
  'offense_score?': 'number.integer',
  'offense_timeouts?': 'number.integer',
  'period?': 'number.integer',
  'play_number?': 'number.integer',
  'play_text?': 'string',
  'play_type?': 'string',
  'ppa?': 'number',
  'scoring?': 'boolean',
  'wallclock?': 'string',
  'yard_line?': 'number.integer',
  'yards_gained?': 'number.integer',
  'yards_to_goal?': 'number.integer',
}).configure({ ref: 'Play' })

export type Play = typeof PlaySchema.infer

export const PlayStatSchema = type({
  'athleteId?': 'number.integer',
  'athleteName?': 'string',
  'clock?': type({ 'minutes?': 'number.integer', 'seconds?': 'number.integer' }),
  'conference?': 'string',
  'distance?': 'number.integer',
  'down?': 'number.integer',
  'driveId?': 'number.integer',
  'gameId?': 'number.integer',
  'opponent?': 'string',
  'opponentScore?': 'number.integer',
  'period?': 'number.integer',
  'playId?': 'number.integer',
  'season?': 'number.integer',
  'stat?': 'number.integer',
  'statType?': 'string',
  'team?': 'string',
  'teamScore?': 'number.integer',
  'week?': 'number.integer',
  'yardsToGoal?': 'number.integer',
}).configure({ ref: 'PlayStat' })

export type PlayStat = typeof PlayStatSchema.infer

export const PlayStatTypeSchema = type({ 'id?': 'number.integer', 'name?': 'string' }).configure({
  ref: 'PlayStatType',
})

export type PlayStatType = typeof PlayStatTypeSchema.infer

export const PlayTypeSchema = type({
  'abbreviation?': 'string',
  'id?': 'number.integer',
  'text?': 'string',
}).configure({ ref: 'PlayType' })

export type PlayType = typeof PlayTypeSchema.infer

export const PlayWPSchema = type({
  'away?': 'string',
  'awayId?': 'number.integer',
  'awayScore?': 'number.integer',
  'distance?': 'number.integer',
  'down?': 'number.integer',
  'gamesId?': 'number.integer',
  'home?': 'string',
  'homeBall?': 'boolean',
  'homeId?': 'number.integer',
  'homeScore?': 'number.integer',
  'homeWinProb?': 'number',
  'playId?': 'number.integer',
  'playNumber?': 'number.integer',
  'playText?': 'string',
  'spread?': 'number',
  'timeRemaining?': 'number.integer',
  'yardLine?': 'number.integer',
}).configure({ ref: 'PlayWP' })

export type PlayWP = typeof PlayWPSchema.infer

export const PlayerSchema = type({
  'first_name?': 'string',
  'height?': 'number.integer',
  'home_city?': 'string',
  'home_country?': 'string',
  'home_county_fips?': 'string',
  'home_latitude?': 'number',
  'home_longitude?': 'number',
  'home_state?': 'string',
  'id?': 'number.integer',
  'jersey?': 'number.integer',
  'last_name?': 'string',
  'position?': 'string',
  'recruit_ids?': 'number.integer[]',
  'team?': 'string',
  'weight?': 'number.integer',
  'year?': 'number.integer',
}).configure({ ref: 'Player' })

export type Player = typeof PlayerSchema.infer

export const PlayerGameSchema = type({
  'id?': 'number.integer',
  'teams?': type(
    type({
      'categories?': type(
        type({
          'name?': 'string',
          'types?': type(
            type({
              'athletes?': type(
                type({ 'id?': 'number.integer', 'name?': 'string', 'stat?': 'string' }),
              ).array(),
              'name?': 'string',
            }),
          ).array(),
        }),
      ).array(),
      'homeAway?': 'boolean',
      'points?': 'number.integer',
      'school?': type({ 'conference?': 'string', 'name?': 'string' }),
    }),
  ).array(),
}).configure({ ref: 'PlayerGame' })

export type PlayerGame = typeof PlayerGameSchema.infer

export const PlayerGamePPASchema = type({
  'averagePPA?': type({ 'all?': 'number', 'pass?': 'number', 'rush?': 'number' }),
  'name?': 'string',
  'opponent?': 'string',
  'position?': 'string',
  'season?': 'number.integer',
  'team?': 'string',
  'week?': 'number.integer',
}).configure({ ref: 'PlayerGamePPA' })

export type PlayerGamePPA = typeof PlayerGamePPASchema.infer

export const PlayerSearchResultSchema = type({
  'firstName?': 'string',
  'height?': 'number.integer',
  'hometown?': 'string',
  'id?': 'number.integer',
  'jersey?': 'number.integer',
  'lastName?': 'string',
  'name?': 'string',
  'position?': 'string',
  'team?': 'string',
  'teamColor?': 'string',
  'teamColorSecondary?': 'string',
  'weight?': 'number.integer',
}).configure({ ref: 'PlayerSearchResult' })

export type PlayerSearchResult = typeof PlayerSearchResultSchema.infer

export const PlayerSeasonPPASchema = type({
  'averagePPA?': type({
    'all?': 'number',
    'firstDown?': 'number',
    'pass?': 'number',
    'passingDowns?': 'number',
    'rush?': 'number',
    'secondDown?': 'number',
    'standardDowns?': 'number',
    'thirdDown?': 'number',
  }),
  'conference?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
  'position?': 'string',
  'season?': 'number.integer',
  'team?': 'string',
  'totalPPA?': type({
    'all?': 'number',
    'firstDown?': 'number',
    'pass?': 'number',
    'passingDowns?': 'number',
    'rush?': 'number',
    'secondDown?': 'number',
    'standardDowns?': 'number',
    'thirdDown?': 'number',
  }),
}).configure({ ref: 'PlayerSeasonPPA' })

export type PlayerSeasonPPA = typeof PlayerSeasonPPASchema.infer

export const PlayerSeasonStatSchema = type({
  'category?': 'string',
  'conference?': 'string',
  'player?': 'string',
  'playerId?': 'number.integer',
  'season?': 'number.integer',
  'stat?': 'number',
  'statType?': 'string',
  'team?': 'string',
}).configure({ ref: 'PlayerSeasonStat' })

export type PlayerSeasonStat = typeof PlayerSeasonStatSchema.infer

export const PlayerUsageSchema = type({
  'conference?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
  'position?': 'string',
  'season?': 'number.integer',
  'team?': 'string',
  'usage?': type({
    'firstDown?': 'number',
    'overall?': 'number',
    'pass?': 'number',
    'passingDowns?': 'number',
    'rush?': 'number',
    'secondDown?': 'number',
    'standardDowns?': 'number',
    'thirdDown?': 'number',
  }),
}).configure({ ref: 'PlayerUsage' })

export type PlayerUsage = typeof PlayerUsageSchema.infer

export const PortalPlayerSchema = type({
  'destination?': 'string',
  'eligibility?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'origin?': 'string',
  'position?': 'string',
  'rating?': 'number',
  'season?': 'number.integer',
  'stars?': 'number.integer',
  'transferDate?': 'string',
}).configure({ ref: 'PortalPlayer' })

export type PortalPlayer = typeof PortalPlayerSchema.infer

export const PositionGroupRecruitingRatingSchema = type({
  'averageRating?': 'number',
  'averageStars?': 'number',
  'commits?': 'number',
  'conference?': 'string',
  'positionGroup?': 'string',
  'team?': 'string',
  'totalRating?': 'number',
}).configure({ ref: 'PositionGroupRecruitingRating' })

export type PositionGroupRecruitingRating = typeof PositionGroupRecruitingRatingSchema.infer

export const PredictedPointsSchema = type({
  'predictedPoints?': 'number',
  'yardLine?': 'number.integer',
}).configure({ ref: 'PredictedPoints' })

export type PredictedPoints = typeof PredictedPointsSchema.infer

export const PregameWPSchema = type({
  'awayTeam?': 'string',
  'gameId?': 'number.integer',
  'homeTeam?': 'string',
  'homeWinProb?': 'number',
  'season?': 'number.integer',
  'seasonType?': 'string',
  'spread?': 'number',
  'week?': 'number.integer',
}).configure({ ref: 'PregameWP' })

export type PregameWP = typeof PregameWPSchema.infer

export const RankingWeekSchema = type({
  'polls?': type(
    type({
      'poll?': 'string',
      'ranks?': type(
        type({
          'conference?': 'string',
          'firstPlaceVotes?': 'number.integer',
          'points?': 'number.integer',
          'rank?': 'number.integer',
          'school?': 'string',
        }),
      ).array(),
    }),
  ).array(),
  'season?': 'number.integer',
  'seasonType?': 'string',
  'week?': 'number.integer',
}).configure({ ref: 'RankingWeek' })

export type RankingWeek = typeof RankingWeekSchema.infer

export const RecruitSchema = type({
  'athleteId?': 'number.integer',
  'city?': 'string',
  'committedTo?': 'string',
  'country?': 'string',
  'height?': 'number',
  'hometownInfo?': type({ 'countyFips?': 'string', 'latitude?': 'number', 'longitude?': 'number' }),
  'id?': 'number.integer',
  'name?': 'string',
  'position?': 'string',
  'ranking?': 'number.integer',
  'rating?': 'number',
  'recruitType?': 'string',
  'school?': 'string',
  'stars?': 'number.integer',
  'stateProvince?': 'string',
  'weight?': 'number.integer',
  'year?': 'number.integer',
}).configure({ ref: 'Recruit' })

export type Recruit = typeof RecruitSchema.infer

export const ReturningProductionSchema = type({
  'conference?': 'string',
  'passingUsage?': 'number',
  'percentPPA?': 'number',
  'percentPassingPPA?': 'number',
  'percentReceivingPPA?': 'number',
  'percentRushingPPA?': 'number',
  'receivingUsage?': 'number',
  'rushingUsage?': 'number',
  'season?': 'number.integer',
  'team?': 'string',
  'totalPPA?': 'number',
  'totalPassingPPA?': 'number',
  'totalReceivingPPA?': 'number',
  'totalRushingPPA?': 'number',
  'usage?': 'number',
}).configure({ ref: 'ReturningProduction' })

export type ReturningProduction = typeof ReturningProductionSchema.infer

export const ScoreboardGameSchema = type({
  'awayTeam?': type({
    'classification?': 'string',
    'conference?': 'string',
    'id?': 'number.integer',
    'name?': 'string',
    'points?': 'number.integer',
  }),
  'betting?': type({
    'awayMoneyline?': 'number.integer',
    'homeMoneyline?': 'number.integer',
    'overUnder?': 'number',
    'spread?': 'number',
  }),
  'clock?': 'string',
  'conferenceGame?': 'boolean',
  'homeTeam?': type({
    'classification?': 'string',
    'conference?': 'string',
    'id?': 'number.integer',
    'name?': 'string',
    'points?': 'number.integer',
  }),
  'id?': 'number.integer',
  'neutralSite?': 'boolean',
  'period?': 'number.integer',
  'possession?': 'string',
  'situation?': 'string',
  'startDate?': 'string',
  'startTimeTBD?': 'boolean',
  'status?': 'string',
  'tv?': 'string',
  'venue?': type({ 'city?': 'string', 'name?': 'string', 'state?': 'string' }),
  'weather?': type({
    'description?': 'string',
    'temperature?': 'number',
    'windDirection?': 'number',
    'windSpeed?': 'number',
  }),
}).configure({ ref: 'ScoreboardGame' })

export type ScoreboardGame = typeof ScoreboardGameSchema.infer

export const TeamSchema = type({
  'abbreviation?': 'string',
  'alt_color?': 'string',
  'alt_name_1?': 'string',
  'alt_name_2?': 'string',
  'alt_name_3?': 'string',
  'classification?': 'string',
  'color?': 'string',
  'conference?': 'string',
  'division?': 'string',
  'id?': 'number.integer',
  'location?': type({
    'capacity?': 'number',
    'city?': 'string',
    'country_code?': 'string',
    'dome?': 'boolean',
    'elevation?': 'number',
    'grass?': 'boolean',
    'latitude?': 'number',
    'longitude?': 'number',
    'name?': 'string',
    'state?': 'string',
    'timezone?': 'string',
    'venue_id?': 'number.integer',
    'year_constructed?': 'number',
    'zip?': 'string',
  }),
  'logos?': 'string[]',
  'mascot?': 'string',
  'school?': 'string',
  'twitter?': 'string',
}).configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const TeamEloRatingSchema = type({
  'conference?': 'string',
  'elo?': 'number',
  'team?': 'string',
  'year?': 'number.integer',
}).configure({ ref: 'TeamEloRating' })

export type TeamEloRating = typeof TeamEloRatingSchema.infer

export const TeamGameSchema = type({
  'id?': 'number.integer',
  'teams?': type(
    type({
      'conference?': 'string',
      'homeAway?': 'string',
      'points?': 'number.integer',
      'school?': 'string',
      'stats?': type(type({ 'category?': 'string', 'stat?': 'string' })).array(),
    }),
  ).array(),
}).configure({ ref: 'TeamGame' })

export type TeamGame = typeof TeamGameSchema.infer

export const TeamMatchupSchema = type({
  'endYear?': 'number.integer',
  'games?': type(
    type({
      'awayScore?': 'number.integer',
      'awayTeam?': 'string',
      'date?': 'string',
      'homeScore?': 'number.integer',
      'homeTeam?': 'string',
      'neutralSite?': 'boolean',
      'season?': 'number.integer',
      'season_type?': 'string',
      'venue?': 'string',
      'week?': 'number.integer',
      'winner?': 'string',
    }),
  ).array(),
  'startYear?': 'number.integer',
  'team1?': 'string',
  'team1Wins?': 'number.integer',
  'team2?': 'string',
  'team2Wins?': 'number.integer',
  'ties?': 'number.integer',
}).configure({ ref: 'TeamMatchup' })

export type TeamMatchup = typeof TeamMatchupSchema.infer

export const TeamPPASchema = type({
  'conference?': 'string',
  'defense?': type({
    'cumulative?': type({ 'passing?': 'number', 'rushing?': 'number', 'total?': 'number' }),
    'firstDown?': 'number',
    'overall?': 'number',
    'passing?': 'number',
    'rushing?': 'number',
    'secondDown?': 'number',
    'thirdDown?': 'number',
  }),
  'offense?': type({
    'cumulative?': type({ 'passing?': 'number', 'rushing?': 'number', 'total?': 'number' }),
    'firstDown?': 'number',
    'overall?': 'number',
    'passing?': 'number',
    'rushing?': 'number',
    'secondDown?': 'number',
    'thirdDown?': 'number',
  }),
  'season?': 'number.integer',
  'team?': 'string',
}).configure({ ref: 'TeamPPA' })

export type TeamPPA = typeof TeamPPASchema.infer

export const TeamRecordSchema = type({
  'awayGames?': type({
    'games?': 'number.integer',
    'losses?': 'number.integer',
    'ties?': 'number.integer',
    'wins?': 'number.integer',
  }),
  'conference?': 'string',
  'conferenceGames?': type({
    'games?': 'number.integer',
    'losses?': 'number.integer',
    'ties?': 'number.integer',
    'wins?': 'number.integer',
  }),
  'division?': 'string',
  'expectedWins?': 'number',
  'homeGames?': type({
    'games?': 'number.integer',
    'losses?': 'number.integer',
    'ties?': 'number.integer',
    'wins?': 'number.integer',
  }),
  'team?': 'string',
  'total?': type({
    'games?': 'number.integer',
    'losses?': 'number.integer',
    'ties?': 'number.integer',
    'wins?': 'number.integer',
  }),
  'year?': 'number.integer',
}).configure({ ref: 'TeamRecord' })

export type TeamRecord = typeof TeamRecordSchema.infer

export const TeamRecruitingRankSchema = type({
  'points?': 'number',
  'rank?': 'number.integer',
  'team?': 'string',
  'year?': 'number.integer',
}).configure({ ref: 'TeamRecruitingRank' })

export type TeamRecruitingRank = typeof TeamRecruitingRankSchema.infer

export const TeamSPRatingSchema = type({
  'conference?': 'string',
  'defense?': type({
    'explosiveness?': 'number',
    'havoc?': type({ 'db?': 'number', 'frontSeven?': 'number', 'total?': 'number' }),
    'pasing?': 'number',
    'passingDowns?': 'number',
    'ranking?': 'number',
    'rating?': 'number',
    'rushing?': 'number',
    'standardDowns?': 'number',
    'success?': 'number',
  }),
  'offense?': type({
    'explosiveness?': 'number',
    'pace?': 'number',
    'passing?': 'number',
    'passingDowns?': 'number',
    'ranking?': 'number',
    'rating?': 'number',
    'runRate?': 'number',
    'rushing?': 'number',
    'standardDowns?': 'number',
    'success?': 'number',
  }),
  'ranking?': 'number',
  'rating?': 'number',
  'secondOrderWins?': 'number',
  'sos?': 'number',
  'specialTeams?': type({ 'rating?': 'number' }),
  'team?': 'string',
  'year?': 'number.integer',
}).configure({ ref: 'TeamSPRating' })

export type TeamSPRating = typeof TeamSPRatingSchema.infer

export const TeamSRSRatingSchema = type({
  'conference?': 'string',
  'division?': 'string',
  'ranking?': 'number',
  'rating?': 'number',
  'team?': 'string',
  'year?': 'number.integer',
}).configure({ ref: 'TeamSRSRating' })

export type TeamSRSRating = typeof TeamSRSRatingSchema.infer

export const TeamSeasonSchema = type({
  'games?': 'number.integer',
  'losses?': 'number.integer',
  'postseason_rank?': type('number.integer').describe('Final ranking in the AP poll'),
  'preseason_rank?': type('number.integer').describe('Rank in the AP preseason poll'),
  'school?': 'string',
  'sp_defense?': type('number').describe('Final SP+ defensive rating'),
  'sp_offense?': type('number').describe('Final SP+ offensive rating'),
  'sp_overall?': type('number').describe('Final overall SP+ rating'),
  'srs?': type('number').describe('Final SRS rankings'),
  'ties?': 'number.integer',
  'wins?': 'number.integer',
  'year?': 'string',
}).configure({ ref: 'TeamSeason' })

export type TeamSeason = typeof TeamSeasonSchema.infer

export const TeamSeasonStatSchema = type({
  'conference?': 'string',
  'season?': 'number.integer',
  'statName?': 'string',
  'statValue?': 'number.integer',
  'team?': 'string',
}).configure({ ref: 'TeamSeasonStat' })

export type TeamSeasonStat = typeof TeamSeasonStatSchema.infer

export const TeamTalentSchema = type({
  'school?': 'string',
  'talent?': 'number',
  'year?': 'number.integer',
}).configure({ ref: 'TeamTalent' })

export type TeamTalent = typeof TeamTalentSchema.infer

export const VenueSchema = type({
  'capacity?': 'number.integer',
  'city?': 'string',
  'country_code?': 'string',
  'dome?': 'boolean',
  'elevation?': 'number',
  'grass?': 'boolean',
  'id?': 'number.integer',
  'location?': type({ 'x?': 'number', 'y?': 'number' }),
  'name?': 'string',
  'state?': 'string',
  'timezone?': 'string',
  'year_constructed?': 'number.integer',
  'zip?': 'string',
}).configure({ ref: 'Venue' })

export type Venue = typeof VenueSchema.infer

export const WeekSchema = type({
  'firstGameStart?': 'string',
  'lastGameStart?': 'string',
  'season?': 'number.integer',
  'seasonType?': 'string',
  'week?': 'number.integer',
}).configure({ ref: 'Week' })

export type Week = typeof WeekSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
