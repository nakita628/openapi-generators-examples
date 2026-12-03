import { t } from 'elysia'

export const AdvancedGameStatSchema = t.Object({
  defense: t.Optional(
    t.Object({
      drives: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      explosiveness: t.Optional(t.Number()),
      lineYards: t.Optional(t.Number()),
      lineYardsTotal: t.Optional(t.Number()),
      openFieldYards: t.Optional(t.Number()),
      openFieldYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      passingDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      passingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      plays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      powerSuccess: t.Optional(t.Number()),
      ppa: t.Optional(t.Number()),
      rushingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      secondLevelYards: t.Optional(t.Number()),
      secondLevelYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      standardDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      stuffRate: t.Optional(t.Number()),
      successRate: t.Optional(t.Number()),
      totalPPA: t.Optional(t.Number()),
    }),
  ),
  gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offense: t.Optional(
    t.Object({
      drives: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      explosiveness: t.Optional(t.Number()),
      lineYards: t.Optional(t.Number()),
      lineYardsTotal: t.Optional(t.Number()),
      openFieldYards: t.Optional(t.Number()),
      openFieldYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      passingDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      passingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      plays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      powerSuccess: t.Optional(t.Number()),
      ppa: t.Optional(t.Number()),
      rushingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      secondLevelYards: t.Optional(t.Number()),
      secondLevelYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      standardDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      stuffRate: t.Optional(t.Number()),
      successRate: t.Optional(t.Number()),
      totalPPA: t.Optional(t.Number()),
    }),
  ),
  opponent: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AdvancedSeasonStatSchema = t.Object({
  conference: t.Optional(t.String()),
  defense: t.Optional(
    t.Object({
      drives: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      explosiveness: t.Optional(t.Number()),
      fieldPosition: t.Optional(
        t.Object({
          averagePredictedPoints: t.Optional(t.Number()),
          averageStart: t.Optional(t.Number()),
        }),
      ),
      havoc: t.Optional(
        t.Object({
          db: t.Optional(t.Number()),
          frontSeven: t.Optional(t.Number()),
          total: t.Optional(t.Number()),
        }),
      ),
      lineYards: t.Optional(t.Number()),
      lineYardsTotal: t.Optional(t.Number()),
      openFieldYards: t.Optional(t.Number()),
      openFieldYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      passingDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      passingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      plays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      pointsPerOpportunity: t.Optional(t.Number()),
      powerSuccess: t.Optional(t.Number()),
      ppa: t.Optional(t.Number()),
      rushingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      secondLevelYards: t.Optional(t.Number()),
      secondLevelYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      standardDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      stuffRate: t.Optional(t.Number()),
      successRate: t.Optional(t.Number()),
      totalOpportunies: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      totalPPA: t.Optional(t.Number()),
    }),
  ),
  offense: t.Optional(
    t.Object({
      drives: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      explosiveness: t.Optional(t.Number()),
      fieldPosition: t.Optional(
        t.Object({
          averagePredictedPoints: t.Optional(t.Number()),
          averageStart: t.Optional(t.Number()),
        }),
      ),
      havoc: t.Optional(
        t.Object({
          db: t.Optional(t.Number()),
          frontSeven: t.Optional(t.Number()),
          total: t.Optional(t.Number()),
        }),
      ),
      lineYards: t.Optional(t.Number()),
      lineYardsTotal: t.Optional(t.Number()),
      openFieldYards: t.Optional(t.Number()),
      openFieldYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      passingDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      passingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      plays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      pointsPerOpportunity: t.Optional(t.Number()),
      powerSuccess: t.Optional(t.Number()),
      ppa: t.Optional(t.Number()),
      rushingPlays: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
          totalPPA: t.Optional(t.Number()),
        }),
      ),
      secondLevelYards: t.Optional(t.Number()),
      secondLevelYardsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      standardDowns: t.Optional(
        t.Object({
          explosiveness: t.Optional(t.Number()),
          ppa: t.Optional(t.Number()),
          rate: t.Optional(t.Number()),
          successRate: t.Optional(t.Number()),
        }),
      ),
      stuffRate: t.Optional(t.Number()),
      successRate: t.Optional(t.Number()),
      totalOpportunies: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      totalPPA: t.Optional(t.Number()),
    }),
  ),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
})

export const BoxScoreSchema = t.Object({
  players: t.Optional(
    t.Object({
      ppa: t.Optional(
        t.Array(
          t.Object({
            average: t.Optional(
              t.Object({
                passing: t.Optional(t.Number()),
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                rushing: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            cumulative: t.Optional(
              t.Object({
                passing: t.Optional(t.Number()),
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                rushing: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            player: t.Optional(t.String()),
            position: t.Optional(t.String()),
            team: t.Optional(t.String()),
          }),
        ),
      ),
      usage: t.Optional(
        t.Array(
          t.Object({
            passing: t.Optional(t.Number()),
            player: t.Optional(t.String()),
            position: t.Optional(t.String()),
            quarter1: t.Optional(t.Number()),
            quarter2: t.Optional(t.Number()),
            quarter3: t.Optional(t.Number()),
            quarter4: t.Optional(t.Number()),
            rushing: t.Optional(t.Number()),
            team: t.Optional(t.String()),
            total: t.Optional(t.Number()),
          }),
        ),
      ),
    }),
  ),
  teams: t.Optional(
    t.Object({
      cumulativePpa: t.Optional(
        t.Array(
          t.Object({
            overall: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            passing: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            plays: t.Optional(t.Number()),
            rushing: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            team: t.Optional(t.String()),
          }),
        ),
      ),
      explosiveness: t.Optional(
        t.Array(
          t.Object({
            overall: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            team: t.Optional(t.String()),
          }),
        ),
      ),
      fieldPosition: t.Optional(
        t.Array(
          t.Object({
            averageStart: t.Optional(t.Number()),
            averageStartingPredictedPoints: t.Optional(t.Number()),
            team: t.Optional(t.String()),
          }),
        ),
      ),
      havoc: t.Optional(
        t.Array(
          t.Object({
            db: t.Optional(t.Number()),
            frontSeven: t.Optional(t.Number()),
            team: t.Optional(t.String()),
            total: t.Optional(t.Number()),
          }),
        ),
      ),
      ppa: t.Optional(
        t.Array(
          t.Object({
            overall: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            passing: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            plays: t.Optional(t.Number()),
            rushing: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            team: t.Optional(t.String()),
          }),
        ),
      ),
      rushing: t.Optional(
        t.Array(
          t.Object({
            lineYards: t.Optional(t.Number()),
            lineYardsAverage: t.Optional(t.Number()),
            openFieldYards: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            openFieldYardsAverage: t.Optional(t.Number()),
            powerSuccess: t.Optional(t.Number()),
            secondLevelYards: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            secondLevelYardsAverage: t.Optional(t.Number()),
            stuffRate: t.Optional(t.Number()),
            team: t.Optional(t.String()),
          }),
        ),
      ),
      scoringOpportunities: t.Optional(
        t.Array(
          t.Object({
            opportunities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            pointsPerOpportunity: t.Optional(t.Number()),
            team: t.Optional(t.String()),
          }),
        ),
      ),
      successRates: t.Optional(
        t.Array(
          t.Object({
            overall: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            passingDowns: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            standardDowns: t.Optional(
              t.Object({
                quarter1: t.Optional(t.Number()),
                quarter2: t.Optional(t.Number()),
                quarter3: t.Optional(t.Number()),
                quarter4: t.Optional(t.Number()),
                total: t.Optional(t.Number()),
              }),
            ),
            team: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
})

export const CoachSchema = t.Object({
  first_name: t.Optional(t.String()),
  hire_date: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  seasons: t.Optional(
    t.Array(
      t.Object({
        games: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        losses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        postseason_rank: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Final ranking in the AP poll' }),
        ),
        preseason_rank: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Rank in the AP preseason poll' }),
        ),
        school: t.Optional(t.String()),
        sp_defense: t.Optional(t.Number({ description: 'Final SP+ defensive rating' })),
        sp_offense: t.Optional(t.Number({ description: 'Final SP+ offensive rating' })),
        sp_overall: t.Optional(t.Number({ description: 'Final overall SP+ rating' })),
        srs: t.Optional(t.Number({ description: 'Final SRS rankings' })),
        ties: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        year: t.Optional(t.String()),
      }),
    ),
  ),
})

export const ConferenceSchema = t.Object({
  abbreviation: t.Optional(t.String()),
  classification: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  short_name: t.Optional(t.String()),
})

export const ConferenceSPRatingSchema = t.Object({
  conference: t.Optional(t.String()),
  defense: t.Optional(
    t.Object({
      explosiveness: t.Optional(t.Number()),
      havoc: t.Optional(
        t.Object({
          db: t.Optional(t.Number()),
          frontSeven: t.Optional(t.Number()),
          total: t.Optional(t.Number()),
        }),
      ),
      pasing: t.Optional(t.Number()),
      passingDowns: t.Optional(t.Number()),
      rating: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      standardDowns: t.Optional(t.Number()),
      success: t.Optional(t.Number()),
    }),
  ),
  offense: t.Optional(
    t.Object({
      explosiveness: t.Optional(t.Number()),
      pace: t.Optional(t.Number()),
      passing: t.Optional(t.Number()),
      passingDowns: t.Optional(t.Number()),
      rating: t.Optional(t.Number()),
      runRate: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      standardDowns: t.Optional(t.Number()),
      success: t.Optional(t.Number()),
    }),
  ),
  rating: t.Optional(t.Number()),
  secondOrderWins: t.Optional(t.Number()),
  sos: t.Optional(t.Number()),
  specialTeams: t.Optional(t.Object({ rating: t.Optional(t.Number()) })),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DraftPickSchema = t.Object({
  collegeAthleteId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  collegeConference: t.Optional(t.String()),
  collegeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  collegeTeam: t.Optional(t.String()),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hometownInfo: t.Optional(
    t.Object({
      city: t.Optional(t.String()),
      country: t.Optional(t.String()),
      countryFips: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      latitude: t.Optional(t.Number()),
      longitude: t.Optional(t.Number()),
      state: t.Optional(t.String()),
    }),
  ),
  name: t.Optional(t.String()),
  nflAthleteId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nflTeam: t.Optional(t.String()),
  overall: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pick: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  position: t.Optional(t.String()),
  preDraftGrade: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  preDraftPositionRanking: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  preDraftRanking: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  round: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DraftPositionSchema = t.Object({
  abbreviation: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const DraftTeamSchema = t.Object({
  displayName: t.Optional(t.String()),
  location: t.Optional(t.String()),
  logo: t.Optional(t.String()),
  nickname: t.Optional(t.String()),
})

export const DriveSchema = t.Object({
  defense: t.Optional(t.String()),
  defense_conference: t.Optional(t.String()),
  drive_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  drive_result: t.Optional(t.String()),
  end_defense_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end_offense_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end_period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end_time: t.Optional(
    t.Object({
      minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  end_yardline: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end_yards_to_goal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  game_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_home_offense: t.Optional(t.Boolean()),
  offense: t.Optional(t.String()),
  offense_conference: t.Optional(t.String()),
  plays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  scoring: t.Optional(t.Boolean()),
  start_defense_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start_offense_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start_period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start_time: t.Optional(
    t.Object({
      minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  start_yardline: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  start_yards_to_goal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yards: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GameSchema = t.Object({
  attendance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  away_conference: t.Optional(t.String()),
  away_division: t.Optional(t.String()),
  away_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  away_line_scores: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  away_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  away_post_win_prob: t.Optional(t.Number()),
  away_postgame_elo: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  away_pregame_elo: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  away_team: t.Optional(t.String()),
  completed: t.Optional(t.Boolean()),
  conference_game: t.Optional(t.Boolean()),
  excitement_index: t.Optional(t.Number()),
  highlights: t.Optional(t.String()),
  home_conference: t.Optional(t.String()),
  home_division: t.Optional(t.String()),
  home_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  home_line_scores: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  home_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  home_post_win_prob: t.Optional(t.Number()),
  home_postgame_elo: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  home_pregame_elo: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  home_team: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  neutral_site: t.Optional(t.Boolean()),
  notes: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  season_type: t.Optional(t.String()),
  start_date: t.Optional(t.String()),
  start_time_tbd: t.Optional(t.Boolean()),
  venue: t.Optional(t.String()),
  venue_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GameLinesSchema = t.Object({
  awayConference: t.Optional(t.String()),
  awayScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  awayTeam: t.Optional(t.String()),
  homeConference: t.Optional(t.String()),
  homeScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  homeTeam: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lines: t.Optional(
    t.Array(
      t.Object({
        awayMoneyline: t.Optional(t.Number()),
        formattedSpread: t.Optional(t.String()),
        homeMoneyline: t.Optional(t.Number()),
        overUnder: t.Optional(t.Number()),
        overUnderOpen: t.Optional(t.Number()),
        provider: t.Optional(t.String()),
        spread: t.Optional(t.Number()),
        spreadOpen: t.Optional(t.Number()),
      }),
    ),
  ),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  seasonType: t.Optional(t.String()),
  startDate: t.Optional(t.String()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GameMediaSchema = t.Object({
  awayConference: t.Optional(t.String()),
  awayTeam: t.Optional(t.String()),
  homeConference: t.Optional(t.String()),
  homeTeam: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  isStartTimeTBD: t.Optional(t.Boolean()),
  mediaType: t.Optional(t.String()),
  outlet: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  seasonType: t.Optional(t.String()),
  startTime: t.Optional(t.String()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GamePPASchema = t.Object({
  conference: t.Optional(t.String()),
  defense: t.Optional(
    t.Object({
      firstDown: t.Optional(t.Number()),
      overall: t.Optional(t.Number()),
      passing: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      secondDown: t.Optional(t.Number()),
      thirdDown: t.Optional(t.Number()),
    }),
  ),
  gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offense: t.Optional(
    t.Object({
      firstDown: t.Optional(t.Number()),
      overall: t.Optional(t.Number()),
      passing: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      secondDown: t.Optional(t.Number()),
      thirdDown: t.Optional(t.Number()),
    }),
  ),
  opponent: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GameWeatherSchema = t.Object({
  awayConference: t.Optional(t.String()),
  awayTeam: t.Optional(t.String()),
  dewPoint: t.Optional(t.Number()),
  gameIndoors: t.Optional(t.Boolean()),
  homeConference: t.Optional(t.String()),
  homeTeam: t.Optional(t.String()),
  humidity: t.Optional(t.Number()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  precipitation: t.Optional(t.Number()),
  pressure: t.Optional(t.Number()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  seasonType: t.Optional(t.String()),
  snowfall: t.Optional(t.Number()),
  startTime: t.Optional(t.String()),
  temperature: t.Optional(t.Number()),
  venue: t.Optional(t.String()),
  venueId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  weatherCondition: t.Optional(t.String()),
  weatherConditionCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  windDirection: t.Optional(t.Number()),
  windSpeed: t.Optional(t.Number()),
})

export const LivePlayByPlaySchema = t.Object({
  clock: t.Optional(t.String()),
  distance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  down: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  drives: t.Optional(
    t.Array(
      t.Object({
        defense: t.Optional(t.String()),
        defenseId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        duration: t.Optional(t.String()),
        endClock: t.Optional(t.String()),
        endPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        endYardsToGoal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        offense: t.Optional(t.String()),
        offenseId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        playCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        plays: t.Optional(
          t.Array(
            t.Object({
              awayScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              clock: t.Optional(t.String()),
              distance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              down: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              downType: t.Optional(t.String()),
              epa: t.Optional(t.Number()),
              garbageTime: t.Optional(t.Boolean()),
              homeScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              playText: t.Optional(t.String()),
              playType: t.Optional(t.String()),
              playTypeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              rushPass: t.Optional(t.String()),
              success: t.Optional(t.Boolean()),
              team: t.Optional(t.String()),
              teamId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              wallclock: t.Optional(t.String()),
              yardsGained: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              yardsToGoal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
        scoringOpportunity: t.Optional(t.Boolean()),
        startClock: t.Optional(t.String()),
        startPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        startYardsToGoal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        yards: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  possession: t.Optional(t.String()),
  status: t.Optional(t.String()),
  teams: t.Optional(
    t.Array(
      t.Object({
        drives: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        epaPerPass: t.Optional(t.Number()),
        epaPerPlay: t.Optional(t.Number()),
        epaPerRush: t.Optional(t.Number()),
        explosiveness: t.Optional(t.Number()),
        homeAway: t.Optional(t.String()),
        lineYards: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        lineYardsPerRush: t.Optional(t.Number()),
        openFieldYards: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        openFieldYardsPerRush: t.Optional(t.Number()),
        passingDownSuccessRate: t.Optional(t.Number()),
        passingEpa: t.Optional(t.Number()),
        plays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        pointsPerOpportunity: t.Optional(t.Number()),
        rushingEpa: t.Optional(t.Number()),
        scoringOpportunities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        secondLevelYards: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        secondLevelYardsPerRush: t.Optional(t.Number()),
        standardDownSuccessRate: t.Optional(t.Number()),
        successRate: t.Optional(t.Number()),
        team: t.Optional(t.String()),
        teamId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalEpa: t.Optional(t.Number()),
      }),
    ),
  ),
  yardsToGoal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlaySchema = t.Object({
  away: t.Optional(t.String()),
  clock: t.Optional(
    t.Object({
      minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  defense: t.Optional(t.String()),
  defense_conference: t.Optional(t.String()),
  defense_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  defense_timeouts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  distance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  down: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  drive_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  drive_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  game_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  home: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offense: t.Optional(t.String()),
  offense_conference: t.Optional(t.String()),
  offense_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offense_timeouts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  play_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  play_text: t.Optional(t.String()),
  play_type: t.Optional(t.String()),
  ppa: t.Optional(t.Number()),
  scoring: t.Optional(t.Boolean()),
  wallclock: t.Optional(t.String()),
  yard_line: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yards_gained: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yards_to_goal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlayStatSchema = t.Object({
  athleteId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  athleteName: t.Optional(t.String()),
  clock: t.Optional(
    t.Object({
      minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  conference: t.Optional(t.String()),
  distance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  down: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  driveId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  opponent: t.Optional(t.String()),
  opponentScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  statType: t.Optional(t.String()),
  team: t.Optional(t.String()),
  teamScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yardsToGoal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlayStatTypeSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const PlayTypeSchema = t.Object({
  abbreviation: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  text: t.Optional(t.String()),
})

export const PlayWPSchema = t.Object({
  away: t.Optional(t.String()),
  awayId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  awayScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  distance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  down: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  gamesId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  home: t.Optional(t.String()),
  homeBall: t.Optional(t.Boolean()),
  homeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  homeScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  homeWinProb: t.Optional(t.Number()),
  playId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playText: t.Optional(t.String()),
  spread: t.Optional(t.Number()),
  timeRemaining: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yardLine: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlayerSchema = t.Object({
  first_name: t.Optional(t.String()),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  home_city: t.Optional(t.String()),
  home_country: t.Optional(t.String()),
  home_county_fips: t.Optional(t.String()),
  home_latitude: t.Optional(t.Number()),
  home_longitude: t.Optional(t.Number()),
  home_state: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  jersey: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_name: t.Optional(t.String()),
  position: t.Optional(t.String()),
  recruit_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  team: t.Optional(t.String()),
  weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlayerGameSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teams: t.Optional(
    t.Array(
      t.Object({
        categories: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String()),
              types: t.Optional(
                t.Array(
                  t.Object({
                    athletes: t.Optional(
                      t.Array(
                        t.Object({
                          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          name: t.Optional(t.String()),
                          stat: t.Optional(t.String()),
                        }),
                      ),
                    ),
                    name: t.Optional(t.String()),
                  }),
                ),
              ),
            }),
          ),
        ),
        homeAway: t.Optional(t.Boolean()),
        points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        school: t.Optional(
          t.Object({ conference: t.Optional(t.String()), name: t.Optional(t.String()) }),
        ),
      }),
    ),
  ),
})

export const PlayerGamePPASchema = t.Object({
  averagePPA: t.Optional(
    t.Object({
      all: t.Optional(t.Number()),
      pass: t.Optional(t.Number()),
      rush: t.Optional(t.Number()),
    }),
  ),
  name: t.Optional(t.String()),
  opponent: t.Optional(t.String()),
  position: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlayerSearchResultSchema = t.Object({
  firstName: t.Optional(t.String()),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hometown: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  jersey: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lastName: t.Optional(t.String()),
  name: t.Optional(t.String()),
  position: t.Optional(t.String()),
  team: t.Optional(t.String()),
  teamColor: t.Optional(t.String()),
  teamColorSecondary: t.Optional(t.String()),
  weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlayerSeasonPPASchema = t.Object({
  averagePPA: t.Optional(
    t.Object({
      all: t.Optional(t.Number()),
      firstDown: t.Optional(t.Number()),
      pass: t.Optional(t.Number()),
      passingDowns: t.Optional(t.Number()),
      rush: t.Optional(t.Number()),
      secondDown: t.Optional(t.Number()),
      standardDowns: t.Optional(t.Number()),
      thirdDown: t.Optional(t.Number()),
    }),
  ),
  conference: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  position: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  totalPPA: t.Optional(
    t.Object({
      all: t.Optional(t.Number()),
      firstDown: t.Optional(t.Number()),
      pass: t.Optional(t.Number()),
      passingDowns: t.Optional(t.Number()),
      rush: t.Optional(t.Number()),
      secondDown: t.Optional(t.Number()),
      standardDowns: t.Optional(t.Number()),
      thirdDown: t.Optional(t.Number()),
    }),
  ),
})

export const PlayerSeasonStatSchema = t.Object({
  category: t.Optional(t.String()),
  conference: t.Optional(t.String()),
  player: t.Optional(t.String()),
  playerId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stat: t.Optional(t.Number()),
  statType: t.Optional(t.String()),
  team: t.Optional(t.String()),
})

export const PlayerUsageSchema = t.Object({
  conference: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  position: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  usage: t.Optional(
    t.Object({
      firstDown: t.Optional(t.Number()),
      overall: t.Optional(t.Number()),
      pass: t.Optional(t.Number()),
      passingDowns: t.Optional(t.Number()),
      rush: t.Optional(t.Number()),
      secondDown: t.Optional(t.Number()),
      standardDowns: t.Optional(t.Number()),
      thirdDown: t.Optional(t.Number()),
    }),
  ),
})

export const PortalPlayerSchema = t.Object({
  destination: t.Optional(t.String()),
  eligibility: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  origin: t.Optional(t.String()),
  position: t.Optional(t.String()),
  rating: t.Optional(t.Number()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stars: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  transferDate: t.Optional(t.String()),
})

export const PositionGroupRecruitingRatingSchema = t.Object({
  averageRating: t.Optional(t.Number()),
  averageStars: t.Optional(t.Number()),
  commits: t.Optional(t.Number()),
  conference: t.Optional(t.String()),
  positionGroup: t.Optional(t.String()),
  team: t.Optional(t.String()),
  totalRating: t.Optional(t.Number()),
})

export const PredictedPointsSchema = t.Object({
  predictedPoints: t.Optional(t.Number()),
  yardLine: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PregameWPSchema = t.Object({
  awayTeam: t.Optional(t.String()),
  gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  homeTeam: t.Optional(t.String()),
  homeWinProb: t.Optional(t.Number()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  seasonType: t.Optional(t.String()),
  spread: t.Optional(t.Number()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const RankingWeekSchema = t.Object({
  polls: t.Optional(
    t.Array(
      t.Object({
        poll: t.Optional(t.String()),
        ranks: t.Optional(
          t.Array(
            t.Object({
              conference: t.Optional(t.String()),
              firstPlaceVotes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              school: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
  ),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  seasonType: t.Optional(t.String()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const RecruitSchema = t.Object({
  athleteId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  city: t.Optional(t.String()),
  committedTo: t.Optional(t.String()),
  country: t.Optional(t.String()),
  height: t.Optional(t.Number()),
  hometownInfo: t.Optional(
    t.Object({
      countyFips: t.Optional(t.String()),
      latitude: t.Optional(t.Number()),
      longitude: t.Optional(t.Number()),
    }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  position: t.Optional(t.String()),
  ranking: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rating: t.Optional(t.Number()),
  recruitType: t.Optional(t.String()),
  school: t.Optional(t.String()),
  stars: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stateProvince: t.Optional(t.String()),
  weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ReturningProductionSchema = t.Object({
  conference: t.Optional(t.String()),
  passingUsage: t.Optional(t.Number()),
  percentPPA: t.Optional(t.Number()),
  percentPassingPPA: t.Optional(t.Number()),
  percentReceivingPPA: t.Optional(t.Number()),
  percentRushingPPA: t.Optional(t.Number()),
  receivingUsage: t.Optional(t.Number()),
  rushingUsage: t.Optional(t.Number()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  totalPPA: t.Optional(t.Number()),
  totalPassingPPA: t.Optional(t.Number()),
  totalReceivingPPA: t.Optional(t.Number()),
  totalRushingPPA: t.Optional(t.Number()),
  usage: t.Optional(t.Number()),
})

export const ScoreboardGameSchema = t.Object({
  awayTeam: t.Optional(
    t.Object({
      classification: t.Optional(t.String()),
      conference: t.Optional(t.String()),
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      name: t.Optional(t.String()),
      points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  betting: t.Optional(
    t.Object({
      awayMoneyline: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      homeMoneyline: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      overUnder: t.Optional(t.Number()),
      spread: t.Optional(t.Number()),
    }),
  ),
  clock: t.Optional(t.String()),
  conferenceGame: t.Optional(t.Boolean()),
  homeTeam: t.Optional(
    t.Object({
      classification: t.Optional(t.String()),
      conference: t.Optional(t.String()),
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      name: t.Optional(t.String()),
      points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  neutralSite: t.Optional(t.Boolean()),
  period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  possession: t.Optional(t.String()),
  situation: t.Optional(t.String()),
  startDate: t.Optional(t.String()),
  startTimeTBD: t.Optional(t.Boolean()),
  status: t.Optional(t.String()),
  tv: t.Optional(t.String()),
  venue: t.Optional(
    t.Object({
      city: t.Optional(t.String()),
      name: t.Optional(t.String()),
      state: t.Optional(t.String()),
    }),
  ),
  weather: t.Optional(
    t.Object({
      description: t.Optional(t.String()),
      temperature: t.Optional(t.Number()),
      windDirection: t.Optional(t.Number()),
      windSpeed: t.Optional(t.Number()),
    }),
  ),
})

export const TeamSchema = t.Object({
  abbreviation: t.Optional(t.String()),
  alt_color: t.Optional(t.String()),
  alt_name_1: t.Optional(t.String()),
  alt_name_2: t.Optional(t.String()),
  alt_name_3: t.Optional(t.String()),
  classification: t.Optional(t.String()),
  color: t.Optional(t.String()),
  conference: t.Optional(t.String()),
  division: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  location: t.Optional(
    t.Object({
      capacity: t.Optional(t.Number()),
      city: t.Optional(t.String()),
      country_code: t.Optional(t.String()),
      dome: t.Optional(t.Boolean()),
      elevation: t.Optional(t.Number()),
      grass: t.Optional(t.Boolean()),
      latitude: t.Optional(t.Number()),
      longitude: t.Optional(t.Number()),
      name: t.Optional(t.String()),
      state: t.Optional(t.String()),
      timezone: t.Optional(t.String()),
      venue_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      year_constructed: t.Optional(t.Number()),
      zip: t.Optional(t.String()),
    }),
  ),
  logos: t.Optional(t.Array(t.String())),
  mascot: t.Optional(t.String()),
  school: t.Optional(t.String()),
  twitter: t.Optional(t.String()),
})

export const TeamEloRatingSchema = t.Object({
  conference: t.Optional(t.String()),
  elo: t.Optional(t.Number()),
  team: t.Optional(t.String()),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TeamGameSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teams: t.Optional(
    t.Array(
      t.Object({
        conference: t.Optional(t.String()),
        homeAway: t.Optional(t.String()),
        points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        school: t.Optional(t.String()),
        stats: t.Optional(
          t.Array(t.Object({ category: t.Optional(t.String()), stat: t.Optional(t.String()) })),
        ),
      }),
    ),
  ),
})

export const TeamMatchupSchema = t.Object({
  endYear: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  games: t.Optional(
    t.Array(
      t.Object({
        awayScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        awayTeam: t.Optional(t.String()),
        date: t.Optional(t.String()),
        homeScore: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        homeTeam: t.Optional(t.String()),
        neutralSite: t.Optional(t.Boolean()),
        season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        season_type: t.Optional(t.String()),
        venue: t.Optional(t.String()),
        week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        winner: t.Optional(t.String()),
      }),
    ),
  ),
  startYear: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team1: t.Optional(t.String()),
  team1Wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team2: t.Optional(t.String()),
  team2Wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ties: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TeamPPASchema = t.Object({
  conference: t.Optional(t.String()),
  defense: t.Optional(
    t.Object({
      cumulative: t.Optional(
        t.Object({
          passing: t.Optional(t.Number()),
          rushing: t.Optional(t.Number()),
          total: t.Optional(t.Number()),
        }),
      ),
      firstDown: t.Optional(t.Number()),
      overall: t.Optional(t.Number()),
      passing: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      secondDown: t.Optional(t.Number()),
      thirdDown: t.Optional(t.Number()),
    }),
  ),
  offense: t.Optional(
    t.Object({
      cumulative: t.Optional(
        t.Object({
          passing: t.Optional(t.Number()),
          rushing: t.Optional(t.Number()),
          total: t.Optional(t.Number()),
        }),
      ),
      firstDown: t.Optional(t.Number()),
      overall: t.Optional(t.Number()),
      passing: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      secondDown: t.Optional(t.Number()),
      thirdDown: t.Optional(t.Number()),
    }),
  ),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
})

export const TeamRecordSchema = t.Object({
  awayGames: t.Optional(
    t.Object({
      games: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      losses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      ties: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  conference: t.Optional(t.String()),
  conferenceGames: t.Optional(
    t.Object({
      games: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      losses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      ties: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  division: t.Optional(t.String()),
  expectedWins: t.Optional(t.Number()),
  homeGames: t.Optional(
    t.Object({
      games: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      losses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      ties: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  team: t.Optional(t.String()),
  total: t.Optional(
    t.Object({
      games: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      losses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      ties: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TeamRecruitingRankSchema = t.Object({
  points: t.Optional(t.Number()),
  rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TeamSPRatingSchema = t.Object({
  conference: t.Optional(t.String()),
  defense: t.Optional(
    t.Object({
      explosiveness: t.Optional(t.Number()),
      havoc: t.Optional(
        t.Object({
          db: t.Optional(t.Number()),
          frontSeven: t.Optional(t.Number()),
          total: t.Optional(t.Number()),
        }),
      ),
      pasing: t.Optional(t.Number()),
      passingDowns: t.Optional(t.Number()),
      ranking: t.Optional(t.Number()),
      rating: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      standardDowns: t.Optional(t.Number()),
      success: t.Optional(t.Number()),
    }),
  ),
  offense: t.Optional(
    t.Object({
      explosiveness: t.Optional(t.Number()),
      pace: t.Optional(t.Number()),
      passing: t.Optional(t.Number()),
      passingDowns: t.Optional(t.Number()),
      ranking: t.Optional(t.Number()),
      rating: t.Optional(t.Number()),
      runRate: t.Optional(t.Number()),
      rushing: t.Optional(t.Number()),
      standardDowns: t.Optional(t.Number()),
      success: t.Optional(t.Number()),
    }),
  ),
  ranking: t.Optional(t.Number()),
  rating: t.Optional(t.Number()),
  secondOrderWins: t.Optional(t.Number()),
  sos: t.Optional(t.Number()),
  specialTeams: t.Optional(t.Object({ rating: t.Optional(t.Number()) })),
  team: t.Optional(t.String()),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TeamSRSRatingSchema = t.Object({
  conference: t.Optional(t.String()),
  division: t.Optional(t.String()),
  ranking: t.Optional(t.Number()),
  rating: t.Optional(t.Number()),
  team: t.Optional(t.String()),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TeamSeasonSchema = t.Object({
  games: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  losses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  postseason_rank: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Final ranking in the AP poll' }),
  ),
  preseason_rank: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Rank in the AP preseason poll' }),
  ),
  school: t.Optional(t.String()),
  sp_defense: t.Optional(t.Number({ description: 'Final SP+ defensive rating' })),
  sp_offense: t.Optional(t.Number({ description: 'Final SP+ offensive rating' })),
  sp_overall: t.Optional(t.Number({ description: 'Final overall SP+ rating' })),
  srs: t.Optional(t.Number({ description: 'Final SRS rankings' })),
  ties: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  year: t.Optional(t.String()),
})

export const TeamSeasonStatSchema = t.Object({
  conference: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  statName: t.Optional(t.String()),
  statValue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
})

export const TeamTalentSchema = t.Object({
  school: t.Optional(t.String()),
  talent: t.Optional(t.Number()),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const VenueSchema = t.Object({
  capacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  city: t.Optional(t.String()),
  country_code: t.Optional(t.String()),
  dome: t.Optional(t.Boolean()),
  elevation: t.Optional(t.Number()),
  grass: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  location: t.Optional(t.Object({ x: t.Optional(t.Number()), y: t.Optional(t.Number()) })),
  name: t.Optional(t.String()),
  state: t.Optional(t.String()),
  timezone: t.Optional(t.String()),
  year_constructed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  zip: t.Optional(t.String()),
})

export const WeekSchema = t.Object({
  firstGameStart: t.Optional(t.String()),
  lastGameStart: t.Optional(t.String()),
  season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  seasonType: t.Optional(t.String()),
  week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})
