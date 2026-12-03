import { Schema } from 'effect'

export const AdvancedGameStatSchema = Schema.Struct({
  defense: Schema.optionalKey(
    Schema.Struct({
      drives: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      explosiveness: Schema.optionalKey(Schema.Number),
      lineYards: Schema.optionalKey(Schema.Number),
      lineYardsTotal: Schema.optionalKey(Schema.Number),
      openFieldYards: Schema.optionalKey(Schema.Number),
      openFieldYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      passingDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      passingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      plays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      powerSuccess: Schema.optionalKey(Schema.Number),
      ppa: Schema.optionalKey(Schema.Number),
      rushingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      secondLevelYards: Schema.optionalKey(Schema.Number),
      secondLevelYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      standardDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      stuffRate: Schema.optionalKey(Schema.Number),
      successRate: Schema.optionalKey(Schema.Number),
      totalPPA: Schema.optionalKey(Schema.Number),
    }),
  ),
  gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offense: Schema.optionalKey(
    Schema.Struct({
      drives: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      explosiveness: Schema.optionalKey(Schema.Number),
      lineYards: Schema.optionalKey(Schema.Number),
      lineYardsTotal: Schema.optionalKey(Schema.Number),
      openFieldYards: Schema.optionalKey(Schema.Number),
      openFieldYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      passingDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      passingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      plays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      powerSuccess: Schema.optionalKey(Schema.Number),
      ppa: Schema.optionalKey(Schema.Number),
      rushingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      secondLevelYards: Schema.optionalKey(Schema.Number),
      secondLevelYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      standardDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      stuffRate: Schema.optionalKey(Schema.Number),
      successRate: Schema.optionalKey(Schema.Number),
      totalPPA: Schema.optionalKey(Schema.Number),
    }),
  ),
  opponent: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'AdvancedGameStat' })

export type AdvancedGameStat = Schema.Schema.Type<typeof AdvancedGameStatSchema>

export const AdvancedSeasonStatSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  defense: Schema.optionalKey(
    Schema.Struct({
      drives: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      explosiveness: Schema.optionalKey(Schema.Number),
      fieldPosition: Schema.optionalKey(
        Schema.Struct({
          averagePredictedPoints: Schema.optionalKey(Schema.Number),
          averageStart: Schema.optionalKey(Schema.Number),
        }),
      ),
      havoc: Schema.optionalKey(
        Schema.Struct({
          db: Schema.optionalKey(Schema.Number),
          frontSeven: Schema.optionalKey(Schema.Number),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
      lineYards: Schema.optionalKey(Schema.Number),
      lineYardsTotal: Schema.optionalKey(Schema.Number),
      openFieldYards: Schema.optionalKey(Schema.Number),
      openFieldYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      passingDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      passingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      plays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      pointsPerOpportunity: Schema.optionalKey(Schema.Number),
      powerSuccess: Schema.optionalKey(Schema.Number),
      ppa: Schema.optionalKey(Schema.Number),
      rushingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      secondLevelYards: Schema.optionalKey(Schema.Number),
      secondLevelYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      standardDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      stuffRate: Schema.optionalKey(Schema.Number),
      successRate: Schema.optionalKey(Schema.Number),
      totalOpportunies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      totalPPA: Schema.optionalKey(Schema.Number),
    }),
  ),
  offense: Schema.optionalKey(
    Schema.Struct({
      drives: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      explosiveness: Schema.optionalKey(Schema.Number),
      fieldPosition: Schema.optionalKey(
        Schema.Struct({
          averagePredictedPoints: Schema.optionalKey(Schema.Number),
          averageStart: Schema.optionalKey(Schema.Number),
        }),
      ),
      havoc: Schema.optionalKey(
        Schema.Struct({
          db: Schema.optionalKey(Schema.Number),
          frontSeven: Schema.optionalKey(Schema.Number),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
      lineYards: Schema.optionalKey(Schema.Number),
      lineYardsTotal: Schema.optionalKey(Schema.Number),
      openFieldYards: Schema.optionalKey(Schema.Number),
      openFieldYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      passingDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      passingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      plays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      pointsPerOpportunity: Schema.optionalKey(Schema.Number),
      powerSuccess: Schema.optionalKey(Schema.Number),
      ppa: Schema.optionalKey(Schema.Number),
      rushingPlays: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
          totalPPA: Schema.optionalKey(Schema.Number),
        }),
      ),
      secondLevelYards: Schema.optionalKey(Schema.Number),
      secondLevelYardsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      standardDowns: Schema.optionalKey(
        Schema.Struct({
          explosiveness: Schema.optionalKey(Schema.Number),
          ppa: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          successRate: Schema.optionalKey(Schema.Number),
        }),
      ),
      stuffRate: Schema.optionalKey(Schema.Number),
      successRate: Schema.optionalKey(Schema.Number),
      totalOpportunies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      totalPPA: Schema.optionalKey(Schema.Number),
    }),
  ),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AdvancedSeasonStat' })

export type AdvancedSeasonStat = Schema.Schema.Type<typeof AdvancedSeasonStatSchema>

export const BoxScoreSchema = Schema.Struct({
  players: Schema.optionalKey(
    Schema.Struct({
      ppa: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            average: Schema.optionalKey(
              Schema.Struct({
                passing: Schema.optionalKey(Schema.Number),
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                rushing: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            cumulative: Schema.optionalKey(
              Schema.Struct({
                passing: Schema.optionalKey(Schema.Number),
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                rushing: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            player: Schema.optionalKey(Schema.String),
            position: Schema.optionalKey(Schema.String),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      usage: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            passing: Schema.optionalKey(Schema.Number),
            player: Schema.optionalKey(Schema.String),
            position: Schema.optionalKey(Schema.String),
            quarter1: Schema.optionalKey(Schema.Number),
            quarter2: Schema.optionalKey(Schema.Number),
            quarter3: Schema.optionalKey(Schema.Number),
            quarter4: Schema.optionalKey(Schema.Number),
            rushing: Schema.optionalKey(Schema.Number),
            team: Schema.optionalKey(Schema.String),
            total: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    }),
  ),
  teams: Schema.optionalKey(
    Schema.Struct({
      cumulativePpa: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            overall: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            passing: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            plays: Schema.optionalKey(Schema.Number),
            rushing: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      explosiveness: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            overall: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      fieldPosition: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            averageStart: Schema.optionalKey(Schema.Number),
            averageStartingPredictedPoints: Schema.optionalKey(Schema.Number),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      havoc: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            db: Schema.optionalKey(Schema.Number),
            frontSeven: Schema.optionalKey(Schema.Number),
            team: Schema.optionalKey(Schema.String),
            total: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      ppa: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            overall: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            passing: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            plays: Schema.optionalKey(Schema.Number),
            rushing: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      rushing: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            lineYards: Schema.optionalKey(Schema.Number),
            lineYardsAverage: Schema.optionalKey(Schema.Number),
            openFieldYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            openFieldYardsAverage: Schema.optionalKey(Schema.Number),
            powerSuccess: Schema.optionalKey(Schema.Number),
            secondLevelYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            secondLevelYardsAverage: Schema.optionalKey(Schema.Number),
            stuffRate: Schema.optionalKey(Schema.Number),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      scoringOpportunities: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            opportunities: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pointsPerOpportunity: Schema.optionalKey(Schema.Number),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      successRates: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            overall: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            passingDowns: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            standardDowns: Schema.optionalKey(
              Schema.Struct({
                quarter1: Schema.optionalKey(Schema.Number),
                quarter2: Schema.optionalKey(Schema.Number),
                quarter3: Schema.optionalKey(Schema.Number),
                quarter4: Schema.optionalKey(Schema.Number),
                total: Schema.optionalKey(Schema.Number),
              }),
            ),
            team: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
}).annotate({ identifier: 'BoxScore' })

export type BoxScore = Schema.Schema.Type<typeof BoxScoreSchema>

export const CoachSchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String),
  hire_date: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  seasons: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        postseason_rank: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Final ranking in the AP poll',
          }),
        ),
        preseason_rank: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Rank in the AP preseason poll',
          }),
        ),
        school: Schema.optionalKey(Schema.String),
        sp_defense: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Final SP+ defensive rating' }),
        ),
        sp_offense: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Final SP+ offensive rating' }),
        ),
        sp_overall: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Final overall SP+ rating' }),
        ),
        srs: Schema.optionalKey(Schema.Number.annotate({ description: 'Final SRS rankings' })),
        ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        year: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'Coach' })

export type Coach = Schema.Schema.Type<typeof CoachSchema>

export const ConferenceSchema = Schema.Struct({
  abbreviation: Schema.optionalKey(Schema.String),
  classification: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  short_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Conference' })

export type Conference = Schema.Schema.Type<typeof ConferenceSchema>

export const ConferenceSPRatingSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  defense: Schema.optionalKey(
    Schema.Struct({
      explosiveness: Schema.optionalKey(Schema.Number),
      havoc: Schema.optionalKey(
        Schema.Struct({
          db: Schema.optionalKey(Schema.Number),
          frontSeven: Schema.optionalKey(Schema.Number),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
      pasing: Schema.optionalKey(Schema.Number),
      passingDowns: Schema.optionalKey(Schema.Number),
      rating: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      standardDowns: Schema.optionalKey(Schema.Number),
      success: Schema.optionalKey(Schema.Number),
    }),
  ),
  offense: Schema.optionalKey(
    Schema.Struct({
      explosiveness: Schema.optionalKey(Schema.Number),
      pace: Schema.optionalKey(Schema.Number),
      passing: Schema.optionalKey(Schema.Number),
      passingDowns: Schema.optionalKey(Schema.Number),
      rating: Schema.optionalKey(Schema.Number),
      runRate: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      standardDowns: Schema.optionalKey(Schema.Number),
      success: Schema.optionalKey(Schema.Number),
    }),
  ),
  rating: Schema.optionalKey(Schema.Number),
  secondOrderWins: Schema.optionalKey(Schema.Number),
  sos: Schema.optionalKey(Schema.Number),
  specialTeams: Schema.optionalKey(Schema.Struct({ rating: Schema.optionalKey(Schema.Number) })),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ConferenceSPRating' })

export type ConferenceSPRating = Schema.Schema.Type<typeof ConferenceSPRatingSchema>

export const DraftPickSchema = Schema.Struct({
  collegeAthleteId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  collegeConference: Schema.optionalKey(Schema.String),
  collegeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  collegeTeam: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hometownInfo: Schema.optionalKey(
    Schema.Struct({
      city: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      countryFips: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      latitude: Schema.optionalKey(Schema.Number),
      longitude: Schema.optionalKey(Schema.Number),
      state: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  nflAthleteId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nflTeam: Schema.optionalKey(Schema.String),
  overall: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pick: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  position: Schema.optionalKey(Schema.String),
  preDraftGrade: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  preDraftPositionRanking: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  preDraftRanking: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  round: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DraftPick' })

export type DraftPick = Schema.Schema.Type<typeof DraftPickSchema>

export const DraftPositionSchema = Schema.Struct({
  abbreviation: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DraftPosition' })

export type DraftPosition = Schema.Schema.Type<typeof DraftPositionSchema>

export const DraftTeamSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  logo: Schema.optionalKey(Schema.String),
  nickname: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DraftTeam' })

export type DraftTeam = Schema.Schema.Type<typeof DraftTeamSchema>

export const DriveSchema = Schema.Struct({
  defense: Schema.optionalKey(Schema.String),
  defense_conference: Schema.optionalKey(Schema.String),
  drive_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  drive_result: Schema.optionalKey(Schema.String),
  end_defense_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_offense_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_time: Schema.optionalKey(
    Schema.Struct({
      minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  end_yardline: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_yards_to_goal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  game_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_home_offense: Schema.optionalKey(Schema.Boolean),
  offense: Schema.optionalKey(Schema.String),
  offense_conference: Schema.optionalKey(Schema.String),
  plays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  scoring: Schema.optionalKey(Schema.Boolean),
  start_defense_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start_offense_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start_period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start_time: Schema.optionalKey(
    Schema.Struct({
      minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  start_yardline: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start_yards_to_goal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Drive' })

export type Drive = Schema.Schema.Type<typeof DriveSchema>

export const GameSchema = Schema.Struct({
  attendance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  away_conference: Schema.optionalKey(Schema.String),
  away_division: Schema.optionalKey(Schema.String),
  away_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  away_line_scores: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  away_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  away_post_win_prob: Schema.optionalKey(Schema.Number),
  away_postgame_elo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  away_pregame_elo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  away_team: Schema.optionalKey(Schema.String),
  completed: Schema.optionalKey(Schema.Boolean),
  conference_game: Schema.optionalKey(Schema.Boolean),
  excitement_index: Schema.optionalKey(Schema.Number),
  highlights: Schema.optionalKey(Schema.String),
  home_conference: Schema.optionalKey(Schema.String),
  home_division: Schema.optionalKey(Schema.String),
  home_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  home_line_scores: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  home_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  home_post_win_prob: Schema.optionalKey(Schema.Number),
  home_postgame_elo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  home_pregame_elo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  home_team: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  neutral_site: Schema.optionalKey(Schema.Boolean),
  notes: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  season_type: Schema.optionalKey(Schema.String),
  start_date: Schema.optionalKey(Schema.String),
  start_time_tbd: Schema.optionalKey(Schema.Boolean),
  venue: Schema.optionalKey(Schema.String),
  venue_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Game' })

export type Game = Schema.Schema.Type<typeof GameSchema>

export const GameLinesSchema = Schema.Struct({
  awayConference: Schema.optionalKey(Schema.String),
  awayScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  awayTeam: Schema.optionalKey(Schema.String),
  homeConference: Schema.optionalKey(Schema.String),
  homeScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  homeTeam: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lines: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        awayMoneyline: Schema.optionalKey(Schema.Number),
        formattedSpread: Schema.optionalKey(Schema.String),
        homeMoneyline: Schema.optionalKey(Schema.Number),
        overUnder: Schema.optionalKey(Schema.Number),
        overUnderOpen: Schema.optionalKey(Schema.Number),
        provider: Schema.optionalKey(Schema.String),
        spread: Schema.optionalKey(Schema.Number),
        spreadOpen: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  seasonType: Schema.optionalKey(Schema.String),
  startDate: Schema.optionalKey(Schema.String),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'GameLines' })

export type GameLines = Schema.Schema.Type<typeof GameLinesSchema>

export const GameMediaSchema = Schema.Struct({
  awayConference: Schema.optionalKey(Schema.String),
  awayTeam: Schema.optionalKey(Schema.String),
  homeConference: Schema.optionalKey(Schema.String),
  homeTeam: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  isStartTimeTBD: Schema.optionalKey(Schema.Boolean),
  mediaType: Schema.optionalKey(Schema.String),
  outlet: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  seasonType: Schema.optionalKey(Schema.String),
  startTime: Schema.optionalKey(Schema.String),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'GameMedia' })

export type GameMedia = Schema.Schema.Type<typeof GameMediaSchema>

export const GamePPASchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  defense: Schema.optionalKey(
    Schema.Struct({
      firstDown: Schema.optionalKey(Schema.Number),
      overall: Schema.optionalKey(Schema.Number),
      passing: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      secondDown: Schema.optionalKey(Schema.Number),
      thirdDown: Schema.optionalKey(Schema.Number),
    }),
  ),
  gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offense: Schema.optionalKey(
    Schema.Struct({
      firstDown: Schema.optionalKey(Schema.Number),
      overall: Schema.optionalKey(Schema.Number),
      passing: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      secondDown: Schema.optionalKey(Schema.Number),
      thirdDown: Schema.optionalKey(Schema.Number),
    }),
  ),
  opponent: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'GamePPA' })

export type GamePPA = Schema.Schema.Type<typeof GamePPASchema>

export const GameWeatherSchema = Schema.Struct({
  awayConference: Schema.optionalKey(Schema.String),
  awayTeam: Schema.optionalKey(Schema.String),
  dewPoint: Schema.optionalKey(Schema.Number),
  gameIndoors: Schema.optionalKey(Schema.Boolean),
  homeConference: Schema.optionalKey(Schema.String),
  homeTeam: Schema.optionalKey(Schema.String),
  humidity: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  precipitation: Schema.optionalKey(Schema.Number),
  pressure: Schema.optionalKey(Schema.Number),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  seasonType: Schema.optionalKey(Schema.String),
  snowfall: Schema.optionalKey(Schema.Number),
  startTime: Schema.optionalKey(Schema.String),
  temperature: Schema.optionalKey(Schema.Number),
  venue: Schema.optionalKey(Schema.String),
  venueId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  weatherCondition: Schema.optionalKey(Schema.String),
  weatherConditionCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  windDirection: Schema.optionalKey(Schema.Number),
  windSpeed: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'GameWeather' })

export type GameWeather = Schema.Schema.Type<typeof GameWeatherSchema>

export const LivePlayByPlaySchema = Schema.Struct({
  clock: Schema.optionalKey(Schema.String),
  distance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  down: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  drives: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        defense: Schema.optionalKey(Schema.String),
        defenseId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        duration: Schema.optionalKey(Schema.String),
        endClock: Schema.optionalKey(Schema.String),
        endPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        endYardsToGoal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        offense: Schema.optionalKey(Schema.String),
        offenseId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        playCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        plays: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              awayScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              clock: Schema.optionalKey(Schema.String),
              distance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              down: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              downType: Schema.optionalKey(Schema.String),
              epa: Schema.optionalKey(Schema.Number),
              garbageTime: Schema.optionalKey(Schema.Boolean),
              homeScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              playText: Schema.optionalKey(Schema.String),
              playType: Schema.optionalKey(Schema.String),
              playTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              rushPass: Schema.optionalKey(Schema.String),
              success: Schema.optionalKey(Schema.Boolean),
              team: Schema.optionalKey(Schema.String),
              teamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              wallclock: Schema.optionalKey(Schema.String),
              yardsGained: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              yardsToGoal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        ),
        scoringOpportunity: Schema.optionalKey(Schema.Boolean),
        startClock: Schema.optionalKey(Schema.String),
        startPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        startYardsToGoal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        yards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  possession: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  teams: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        drives: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        epaPerPass: Schema.optionalKey(Schema.Number),
        epaPerPlay: Schema.optionalKey(Schema.Number),
        epaPerRush: Schema.optionalKey(Schema.Number),
        explosiveness: Schema.optionalKey(Schema.Number),
        homeAway: Schema.optionalKey(Schema.String),
        lineYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        lineYardsPerRush: Schema.optionalKey(Schema.Number),
        openFieldYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        openFieldYardsPerRush: Schema.optionalKey(Schema.Number),
        passingDownSuccessRate: Schema.optionalKey(Schema.Number),
        passingEpa: Schema.optionalKey(Schema.Number),
        plays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        pointsPerOpportunity: Schema.optionalKey(Schema.Number),
        rushingEpa: Schema.optionalKey(Schema.Number),
        scoringOpportunities: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        secondLevelYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        secondLevelYardsPerRush: Schema.optionalKey(Schema.Number),
        standardDownSuccessRate: Schema.optionalKey(Schema.Number),
        successRate: Schema.optionalKey(Schema.Number),
        team: Schema.optionalKey(Schema.String),
        teamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        totalEpa: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  yardsToGoal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'LivePlayByPlay' })

export type LivePlayByPlay = Schema.Schema.Type<typeof LivePlayByPlaySchema>

export const PlaySchema = Schema.Struct({
  away: Schema.optionalKey(Schema.String),
  clock: Schema.optionalKey(
    Schema.Struct({
      minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  defense: Schema.optionalKey(Schema.String),
  defense_conference: Schema.optionalKey(Schema.String),
  defense_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  defense_timeouts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  distance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  down: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  drive_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  drive_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  game_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  home: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offense: Schema.optionalKey(Schema.String),
  offense_conference: Schema.optionalKey(Schema.String),
  offense_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offense_timeouts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  play_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  play_text: Schema.optionalKey(Schema.String),
  play_type: Schema.optionalKey(Schema.String),
  ppa: Schema.optionalKey(Schema.Number),
  scoring: Schema.optionalKey(Schema.Boolean),
  wallclock: Schema.optionalKey(Schema.String),
  yard_line: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yards_gained: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yards_to_goal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Play' })

export type Play = Schema.Schema.Type<typeof PlaySchema>

export const PlayStatSchema = Schema.Struct({
  athleteId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  athleteName: Schema.optionalKey(Schema.String),
  clock: Schema.optionalKey(
    Schema.Struct({
      minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  conference: Schema.optionalKey(Schema.String),
  distance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  down: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  driveId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  opponent: Schema.optionalKey(Schema.String),
  opponentScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  statType: Schema.optionalKey(Schema.String),
  team: Schema.optionalKey(Schema.String),
  teamScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yardsToGoal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PlayStat' })

export type PlayStat = Schema.Schema.Type<typeof PlayStatSchema>

export const PlayStatTypeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PlayStatType' })

export type PlayStatType = Schema.Schema.Type<typeof PlayStatTypeSchema>

export const PlayTypeSchema = Schema.Struct({
  abbreviation: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  text: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PlayType' })

export type PlayType = Schema.Schema.Type<typeof PlayTypeSchema>

export const PlayWPSchema = Schema.Struct({
  away: Schema.optionalKey(Schema.String),
  awayId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  awayScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  distance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  down: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  gamesId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  home: Schema.optionalKey(Schema.String),
  homeBall: Schema.optionalKey(Schema.Boolean),
  homeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  homeScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  homeWinProb: Schema.optionalKey(Schema.Number),
  playId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playText: Schema.optionalKey(Schema.String),
  spread: Schema.optionalKey(Schema.Number),
  timeRemaining: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yardLine: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PlayWP' })

export type PlayWP = Schema.Schema.Type<typeof PlayWPSchema>

export const PlayerSchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  home_city: Schema.optionalKey(Schema.String),
  home_country: Schema.optionalKey(Schema.String),
  home_county_fips: Schema.optionalKey(Schema.String),
  home_latitude: Schema.optionalKey(Schema.Number),
  home_longitude: Schema.optionalKey(Schema.Number),
  home_state: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  jersey: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  recruit_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  team: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Player' })

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const PlayerGameSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teams: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        categories: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              types: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    athletes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          name: Schema.optionalKey(Schema.String),
                          stat: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
        ),
        homeAway: Schema.optionalKey(Schema.Boolean),
        points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        school: Schema.optionalKey(
          Schema.Struct({
            conference: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'PlayerGame' })

export type PlayerGame = Schema.Schema.Type<typeof PlayerGameSchema>

export const PlayerGamePPASchema = Schema.Struct({
  averagePPA: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.Number),
      pass: Schema.optionalKey(Schema.Number),
      rush: Schema.optionalKey(Schema.Number),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  opponent: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PlayerGamePPA' })

export type PlayerGamePPA = Schema.Schema.Type<typeof PlayerGamePPASchema>

export const PlayerSearchResultSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hometown: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  jersey: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lastName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  team: Schema.optionalKey(Schema.String),
  teamColor: Schema.optionalKey(Schema.String),
  teamColorSecondary: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PlayerSearchResult' })

export type PlayerSearchResult = Schema.Schema.Type<typeof PlayerSearchResultSchema>

export const PlayerSeasonPPASchema = Schema.Struct({
  averagePPA: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.Number),
      firstDown: Schema.optionalKey(Schema.Number),
      pass: Schema.optionalKey(Schema.Number),
      passingDowns: Schema.optionalKey(Schema.Number),
      rush: Schema.optionalKey(Schema.Number),
      secondDown: Schema.optionalKey(Schema.Number),
      standardDowns: Schema.optionalKey(Schema.Number),
      thirdDown: Schema.optionalKey(Schema.Number),
    }),
  ),
  conference: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  totalPPA: Schema.optionalKey(
    Schema.Struct({
      all: Schema.optionalKey(Schema.Number),
      firstDown: Schema.optionalKey(Schema.Number),
      pass: Schema.optionalKey(Schema.Number),
      passingDowns: Schema.optionalKey(Schema.Number),
      rush: Schema.optionalKey(Schema.Number),
      secondDown: Schema.optionalKey(Schema.Number),
      standardDowns: Schema.optionalKey(Schema.Number),
      thirdDown: Schema.optionalKey(Schema.Number),
    }),
  ),
}).annotate({ identifier: 'PlayerSeasonPPA' })

export type PlayerSeasonPPA = Schema.Schema.Type<typeof PlayerSeasonPPASchema>

export const PlayerSeasonStatSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  conference: Schema.optionalKey(Schema.String),
  player: Schema.optionalKey(Schema.String),
  playerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stat: Schema.optionalKey(Schema.Number),
  statType: Schema.optionalKey(Schema.String),
  team: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PlayerSeasonStat' })

export type PlayerSeasonStat = Schema.Schema.Type<typeof PlayerSeasonStatSchema>

export const PlayerUsageSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  usage: Schema.optionalKey(
    Schema.Struct({
      firstDown: Schema.optionalKey(Schema.Number),
      overall: Schema.optionalKey(Schema.Number),
      pass: Schema.optionalKey(Schema.Number),
      passingDowns: Schema.optionalKey(Schema.Number),
      rush: Schema.optionalKey(Schema.Number),
      secondDown: Schema.optionalKey(Schema.Number),
      standardDowns: Schema.optionalKey(Schema.Number),
      thirdDown: Schema.optionalKey(Schema.Number),
    }),
  ),
}).annotate({ identifier: 'PlayerUsage' })

export type PlayerUsage = Schema.Schema.Type<typeof PlayerUsageSchema>

export const PortalPlayerSchema = Schema.Struct({
  destination: Schema.optionalKey(Schema.String),
  eligibility: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  rating: Schema.optionalKey(Schema.Number),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stars: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  transferDate: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PortalPlayer' })

export type PortalPlayer = Schema.Schema.Type<typeof PortalPlayerSchema>

export const PositionGroupRecruitingRatingSchema = Schema.Struct({
  averageRating: Schema.optionalKey(Schema.Number),
  averageStars: Schema.optionalKey(Schema.Number),
  commits: Schema.optionalKey(Schema.Number),
  conference: Schema.optionalKey(Schema.String),
  positionGroup: Schema.optionalKey(Schema.String),
  team: Schema.optionalKey(Schema.String),
  totalRating: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'PositionGroupRecruitingRating' })

export type PositionGroupRecruitingRating = Schema.Schema.Type<
  typeof PositionGroupRecruitingRatingSchema
>

export const PredictedPointsSchema = Schema.Struct({
  predictedPoints: Schema.optionalKey(Schema.Number),
  yardLine: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PredictedPoints' })

export type PredictedPoints = Schema.Schema.Type<typeof PredictedPointsSchema>

export const PregameWPSchema = Schema.Struct({
  awayTeam: Schema.optionalKey(Schema.String),
  gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  homeTeam: Schema.optionalKey(Schema.String),
  homeWinProb: Schema.optionalKey(Schema.Number),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  seasonType: Schema.optionalKey(Schema.String),
  spread: Schema.optionalKey(Schema.Number),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PregameWP' })

export type PregameWP = Schema.Schema.Type<typeof PregameWPSchema>

export const RankingWeekSchema = Schema.Struct({
  polls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        poll: Schema.optionalKey(Schema.String),
        ranks: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              conference: Schema.optionalKey(Schema.String),
              firstPlaceVotes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              school: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ),
  ),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  seasonType: Schema.optionalKey(Schema.String),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'RankingWeek' })

export type RankingWeek = Schema.Schema.Type<typeof RankingWeekSchema>

export const RecruitSchema = Schema.Struct({
  athleteId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  city: Schema.optionalKey(Schema.String),
  committedTo: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number),
  hometownInfo: Schema.optionalKey(
    Schema.Struct({
      countyFips: Schema.optionalKey(Schema.String),
      latitude: Schema.optionalKey(Schema.Number),
      longitude: Schema.optionalKey(Schema.Number),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.String),
  ranking: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rating: Schema.optionalKey(Schema.Number),
  recruitType: Schema.optionalKey(Schema.String),
  school: Schema.optionalKey(Schema.String),
  stars: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stateProvince: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Recruit' })

export type Recruit = Schema.Schema.Type<typeof RecruitSchema>

export const ReturningProductionSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  passingUsage: Schema.optionalKey(Schema.Number),
  percentPPA: Schema.optionalKey(Schema.Number),
  percentPassingPPA: Schema.optionalKey(Schema.Number),
  percentReceivingPPA: Schema.optionalKey(Schema.Number),
  percentRushingPPA: Schema.optionalKey(Schema.Number),
  receivingUsage: Schema.optionalKey(Schema.Number),
  rushingUsage: Schema.optionalKey(Schema.Number),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  totalPPA: Schema.optionalKey(Schema.Number),
  totalPassingPPA: Schema.optionalKey(Schema.Number),
  totalReceivingPPA: Schema.optionalKey(Schema.Number),
  totalRushingPPA: Schema.optionalKey(Schema.Number),
  usage: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ReturningProduction' })

export type ReturningProduction = Schema.Schema.Type<typeof ReturningProductionSchema>

export const ScoreboardGameSchema = Schema.Struct({
  awayTeam: Schema.optionalKey(
    Schema.Struct({
      classification: Schema.optionalKey(Schema.String),
      conference: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      name: Schema.optionalKey(Schema.String),
      points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  betting: Schema.optionalKey(
    Schema.Struct({
      awayMoneyline: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      homeMoneyline: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      overUnder: Schema.optionalKey(Schema.Number),
      spread: Schema.optionalKey(Schema.Number),
    }),
  ),
  clock: Schema.optionalKey(Schema.String),
  conferenceGame: Schema.optionalKey(Schema.Boolean),
  homeTeam: Schema.optionalKey(
    Schema.Struct({
      classification: Schema.optionalKey(Schema.String),
      conference: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      name: Schema.optionalKey(Schema.String),
      points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  neutralSite: Schema.optionalKey(Schema.Boolean),
  period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  possession: Schema.optionalKey(Schema.String),
  situation: Schema.optionalKey(Schema.String),
  startDate: Schema.optionalKey(Schema.String),
  startTimeTBD: Schema.optionalKey(Schema.Boolean),
  status: Schema.optionalKey(Schema.String),
  tv: Schema.optionalKey(Schema.String),
  venue: Schema.optionalKey(
    Schema.Struct({
      city: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
    }),
  ),
  weather: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      temperature: Schema.optionalKey(Schema.Number),
      windDirection: Schema.optionalKey(Schema.Number),
      windSpeed: Schema.optionalKey(Schema.Number),
    }),
  ),
}).annotate({ identifier: 'ScoreboardGame' })

export type ScoreboardGame = Schema.Schema.Type<typeof ScoreboardGameSchema>

export const TeamSchema = Schema.Struct({
  abbreviation: Schema.optionalKey(Schema.String),
  alt_color: Schema.optionalKey(Schema.String),
  alt_name_1: Schema.optionalKey(Schema.String),
  alt_name_2: Schema.optionalKey(Schema.String),
  alt_name_3: Schema.optionalKey(Schema.String),
  classification: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(Schema.String),
  conference: Schema.optionalKey(Schema.String),
  division: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  location: Schema.optionalKey(
    Schema.Struct({
      capacity: Schema.optionalKey(Schema.Number),
      city: Schema.optionalKey(Schema.String),
      country_code: Schema.optionalKey(Schema.String),
      dome: Schema.optionalKey(Schema.Boolean),
      elevation: Schema.optionalKey(Schema.Number),
      grass: Schema.optionalKey(Schema.Boolean),
      latitude: Schema.optionalKey(Schema.Number),
      longitude: Schema.optionalKey(Schema.Number),
      name: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      timezone: Schema.optionalKey(Schema.String),
      venue_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      year_constructed: Schema.optionalKey(Schema.Number),
      zip: Schema.optionalKey(Schema.String),
    }),
  ),
  logos: Schema.optionalKey(Schema.Array(Schema.String)),
  mascot: Schema.optionalKey(Schema.String),
  school: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Team' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamEloRatingSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  elo: Schema.optionalKey(Schema.Number),
  team: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TeamEloRating' })

export type TeamEloRating = Schema.Schema.Type<typeof TeamEloRatingSchema>

export const TeamGameSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teams: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        conference: Schema.optionalKey(Schema.String),
        homeAway: Schema.optionalKey(Schema.String),
        points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        school: Schema.optionalKey(Schema.String),
        stats: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              category: Schema.optionalKey(Schema.String),
              stat: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'TeamGame' })

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const TeamMatchupSchema = Schema.Struct({
  endYear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  games: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        awayScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        awayTeam: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        homeScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        homeTeam: Schema.optionalKey(Schema.String),
        neutralSite: Schema.optionalKey(Schema.Boolean),
        season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        season_type: Schema.optionalKey(Schema.String),
        venue: Schema.optionalKey(Schema.String),
        week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        winner: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  startYear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team1: Schema.optionalKey(Schema.String),
  team1Wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team2: Schema.optionalKey(Schema.String),
  team2Wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TeamMatchup' })

export type TeamMatchup = Schema.Schema.Type<typeof TeamMatchupSchema>

export const TeamPPASchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  defense: Schema.optionalKey(
    Schema.Struct({
      cumulative: Schema.optionalKey(
        Schema.Struct({
          passing: Schema.optionalKey(Schema.Number),
          rushing: Schema.optionalKey(Schema.Number),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
      firstDown: Schema.optionalKey(Schema.Number),
      overall: Schema.optionalKey(Schema.Number),
      passing: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      secondDown: Schema.optionalKey(Schema.Number),
      thirdDown: Schema.optionalKey(Schema.Number),
    }),
  ),
  offense: Schema.optionalKey(
    Schema.Struct({
      cumulative: Schema.optionalKey(
        Schema.Struct({
          passing: Schema.optionalKey(Schema.Number),
          rushing: Schema.optionalKey(Schema.Number),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
      firstDown: Schema.optionalKey(Schema.Number),
      overall: Schema.optionalKey(Schema.Number),
      passing: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      secondDown: Schema.optionalKey(Schema.Number),
      thirdDown: Schema.optionalKey(Schema.Number),
    }),
  ),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TeamPPA' })

export type TeamPPA = Schema.Schema.Type<typeof TeamPPASchema>

export const TeamRecordSchema = Schema.Struct({
  awayGames: Schema.optionalKey(
    Schema.Struct({
      games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  conference: Schema.optionalKey(Schema.String),
  conferenceGames: Schema.optionalKey(
    Schema.Struct({
      games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  division: Schema.optionalKey(Schema.String),
  expectedWins: Schema.optionalKey(Schema.Number),
  homeGames: Schema.optionalKey(
    Schema.Struct({
      games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  team: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(
    Schema.Struct({
      games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TeamRecord' })

export type TeamRecord = Schema.Schema.Type<typeof TeamRecordSchema>

export const TeamRecruitingRankSchema = Schema.Struct({
  points: Schema.optionalKey(Schema.Number),
  rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TeamRecruitingRank' })

export type TeamRecruitingRank = Schema.Schema.Type<typeof TeamRecruitingRankSchema>

export const TeamSPRatingSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  defense: Schema.optionalKey(
    Schema.Struct({
      explosiveness: Schema.optionalKey(Schema.Number),
      havoc: Schema.optionalKey(
        Schema.Struct({
          db: Schema.optionalKey(Schema.Number),
          frontSeven: Schema.optionalKey(Schema.Number),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
      pasing: Schema.optionalKey(Schema.Number),
      passingDowns: Schema.optionalKey(Schema.Number),
      ranking: Schema.optionalKey(Schema.Number),
      rating: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      standardDowns: Schema.optionalKey(Schema.Number),
      success: Schema.optionalKey(Schema.Number),
    }),
  ),
  offense: Schema.optionalKey(
    Schema.Struct({
      explosiveness: Schema.optionalKey(Schema.Number),
      pace: Schema.optionalKey(Schema.Number),
      passing: Schema.optionalKey(Schema.Number),
      passingDowns: Schema.optionalKey(Schema.Number),
      ranking: Schema.optionalKey(Schema.Number),
      rating: Schema.optionalKey(Schema.Number),
      runRate: Schema.optionalKey(Schema.Number),
      rushing: Schema.optionalKey(Schema.Number),
      standardDowns: Schema.optionalKey(Schema.Number),
      success: Schema.optionalKey(Schema.Number),
    }),
  ),
  ranking: Schema.optionalKey(Schema.Number),
  rating: Schema.optionalKey(Schema.Number),
  secondOrderWins: Schema.optionalKey(Schema.Number),
  sos: Schema.optionalKey(Schema.Number),
  specialTeams: Schema.optionalKey(Schema.Struct({ rating: Schema.optionalKey(Schema.Number) })),
  team: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TeamSPRating' })

export type TeamSPRating = Schema.Schema.Type<typeof TeamSPRatingSchema>

export const TeamSRSRatingSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  division: Schema.optionalKey(Schema.String),
  ranking: Schema.optionalKey(Schema.Number),
  rating: Schema.optionalKey(Schema.Number),
  team: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TeamSRSRating' })

export type TeamSRSRating = Schema.Schema.Type<typeof TeamSRSRatingSchema>

export const TeamSeasonSchema = Schema.Struct({
  games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  postseason_rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Final ranking in the AP poll' }),
  ),
  preseason_rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Rank in the AP preseason poll' }),
  ),
  school: Schema.optionalKey(Schema.String),
  sp_defense: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Final SP+ defensive rating' }),
  ),
  sp_offense: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Final SP+ offensive rating' }),
  ),
  sp_overall: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Final overall SP+ rating' }),
  ),
  srs: Schema.optionalKey(Schema.Number.annotate({ description: 'Final SRS rankings' })),
  ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  year: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TeamSeason' })

export type TeamSeason = Schema.Schema.Type<typeof TeamSeasonSchema>

export const TeamSeasonStatSchema = Schema.Struct({
  conference: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  statName: Schema.optionalKey(Schema.String),
  statValue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TeamSeasonStat' })

export type TeamSeasonStat = Schema.Schema.Type<typeof TeamSeasonStatSchema>

export const TeamTalentSchema = Schema.Struct({
  school: Schema.optionalKey(Schema.String),
  talent: Schema.optionalKey(Schema.Number),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TeamTalent' })

export type TeamTalent = Schema.Schema.Type<typeof TeamTalentSchema>

export const VenueSchema = Schema.Struct({
  capacity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  city: Schema.optionalKey(Schema.String),
  country_code: Schema.optionalKey(Schema.String),
  dome: Schema.optionalKey(Schema.Boolean),
  elevation: Schema.optionalKey(Schema.Number),
  grass: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  location: Schema.optionalKey(
    Schema.Struct({ x: Schema.optionalKey(Schema.Number), y: Schema.optionalKey(Schema.Number) }),
  ),
  name: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  timezone: Schema.optionalKey(Schema.String),
  year_constructed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  zip: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Venue' })

export type Venue = Schema.Schema.Type<typeof VenueSchema>

export const WeekSchema = Schema.Struct({
  firstGameStart: Schema.optionalKey(Schema.String),
  lastGameStart: Schema.optionalKey(Schema.String),
  season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  seasonType: Schema.optionalKey(Schema.String),
  week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Week' })

export type Week = Schema.Schema.Type<typeof WeekSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
