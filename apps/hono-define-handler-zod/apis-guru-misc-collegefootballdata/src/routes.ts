import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdvancedGameStatSchema = z.object({
  defense: z
    .object({
      drives: z.int().exactOptional(),
      explosiveness: z.number().exactOptional(),
      lineYards: z.number().exactOptional(),
      lineYardsTotal: z.number().exactOptional(),
      openFieldYards: z.number().exactOptional(),
      openFieldYardsTotal: z.int().exactOptional(),
      passingDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      passingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      plays: z.int().exactOptional(),
      powerSuccess: z.number().exactOptional(),
      ppa: z.number().exactOptional(),
      rushingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      secondLevelYards: z.number().exactOptional(),
      secondLevelYardsTotal: z.int().exactOptional(),
      standardDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      stuffRate: z.number().exactOptional(),
      successRate: z.number().exactOptional(),
      totalPPA: z.number().exactOptional(),
    })
    .exactOptional(),
  gameId: z.int().exactOptional(),
  offense: z
    .object({
      drives: z.int().exactOptional(),
      explosiveness: z.number().exactOptional(),
      lineYards: z.number().exactOptional(),
      lineYardsTotal: z.number().exactOptional(),
      openFieldYards: z.number().exactOptional(),
      openFieldYardsTotal: z.int().exactOptional(),
      passingDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      passingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      plays: z.int().exactOptional(),
      powerSuccess: z.number().exactOptional(),
      ppa: z.number().exactOptional(),
      rushingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      secondLevelYards: z.number().exactOptional(),
      secondLevelYardsTotal: z.int().exactOptional(),
      standardDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      stuffRate: z.number().exactOptional(),
      successRate: z.number().exactOptional(),
      totalPPA: z.number().exactOptional(),
    })
    .exactOptional(),
  opponent: z.string().exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
  week: z.int().exactOptional(),
})

export type AdvancedGameStat = z.infer<typeof AdvancedGameStatSchema>

export const AdvancedSeasonStatSchema = z.object({
  conference: z.string().exactOptional(),
  defense: z
    .object({
      drives: z.int().exactOptional(),
      explosiveness: z.number().exactOptional(),
      fieldPosition: z
        .object({
          averagePredictedPoints: z.number().exactOptional(),
          averageStart: z.number().exactOptional(),
        })
        .exactOptional(),
      havoc: z
        .object({
          db: z.number().exactOptional(),
          frontSeven: z.number().exactOptional(),
          total: z.number().exactOptional(),
        })
        .exactOptional(),
      lineYards: z.number().exactOptional(),
      lineYardsTotal: z.number().exactOptional(),
      openFieldYards: z.number().exactOptional(),
      openFieldYardsTotal: z.int().exactOptional(),
      passingDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      passingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      plays: z.int().exactOptional(),
      pointsPerOpportunity: z.number().exactOptional(),
      powerSuccess: z.number().exactOptional(),
      ppa: z.number().exactOptional(),
      rushingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      secondLevelYards: z.number().exactOptional(),
      secondLevelYardsTotal: z.int().exactOptional(),
      standardDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      stuffRate: z.number().exactOptional(),
      successRate: z.number().exactOptional(),
      totalOpportunies: z.int().exactOptional(),
      totalPPA: z.number().exactOptional(),
    })
    .exactOptional(),
  offense: z
    .object({
      drives: z.int().exactOptional(),
      explosiveness: z.number().exactOptional(),
      fieldPosition: z
        .object({
          averagePredictedPoints: z.number().exactOptional(),
          averageStart: z.number().exactOptional(),
        })
        .exactOptional(),
      havoc: z
        .object({
          db: z.number().exactOptional(),
          frontSeven: z.number().exactOptional(),
          total: z.number().exactOptional(),
        })
        .exactOptional(),
      lineYards: z.number().exactOptional(),
      lineYardsTotal: z.number().exactOptional(),
      openFieldYards: z.number().exactOptional(),
      openFieldYardsTotal: z.int().exactOptional(),
      passingDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      passingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      plays: z.int().exactOptional(),
      pointsPerOpportunity: z.number().exactOptional(),
      powerSuccess: z.number().exactOptional(),
      ppa: z.number().exactOptional(),
      rushingPlays: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
          totalPPA: z.number().exactOptional(),
        })
        .exactOptional(),
      secondLevelYards: z.number().exactOptional(),
      secondLevelYardsTotal: z.int().exactOptional(),
      standardDowns: z
        .object({
          explosiveness: z.number().exactOptional(),
          ppa: z.number().exactOptional(),
          rate: z.number().exactOptional(),
          successRate: z.number().exactOptional(),
        })
        .exactOptional(),
      stuffRate: z.number().exactOptional(),
      successRate: z.number().exactOptional(),
      totalOpportunies: z.int().exactOptional(),
      totalPPA: z.number().exactOptional(),
    })
    .exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
})

export type AdvancedSeasonStat = z.infer<typeof AdvancedSeasonStatSchema>

export const BoxScoreSchema = z.object({
  players: z
    .object({
      ppa: z
        .array(
          z.object({
            average: z
              .object({
                passing: z.number().exactOptional(),
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                rushing: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            cumulative: z
              .object({
                passing: z.number().exactOptional(),
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                rushing: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            player: z.string().exactOptional(),
            position: z.string().exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      usage: z
        .array(
          z.object({
            passing: z.number().exactOptional(),
            player: z.string().exactOptional(),
            position: z.string().exactOptional(),
            quarter1: z.number().exactOptional(),
            quarter2: z.number().exactOptional(),
            quarter3: z.number().exactOptional(),
            quarter4: z.number().exactOptional(),
            rushing: z.number().exactOptional(),
            team: z.string().exactOptional(),
            total: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  teams: z
    .object({
      cumulativePpa: z
        .array(
          z.object({
            overall: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            passing: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            plays: z.number().exactOptional(),
            rushing: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      explosiveness: z
        .array(
          z.object({
            overall: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      fieldPosition: z
        .array(
          z.object({
            averageStart: z.number().exactOptional(),
            averageStartingPredictedPoints: z.number().exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      havoc: z
        .array(
          z.object({
            db: z.number().exactOptional(),
            frontSeven: z.number().exactOptional(),
            team: z.string().exactOptional(),
            total: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      ppa: z
        .array(
          z.object({
            overall: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            passing: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            plays: z.number().exactOptional(),
            rushing: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      rushing: z
        .array(
          z.object({
            lineYards: z.number().exactOptional(),
            lineYardsAverage: z.number().exactOptional(),
            openFieldYards: z.int().exactOptional(),
            openFieldYardsAverage: z.number().exactOptional(),
            powerSuccess: z.number().exactOptional(),
            secondLevelYards: z.int().exactOptional(),
            secondLevelYardsAverage: z.number().exactOptional(),
            stuffRate: z.number().exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      scoringOpportunities: z
        .array(
          z.object({
            opportunities: z.int().exactOptional(),
            points: z.int().exactOptional(),
            pointsPerOpportunity: z.number().exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      successRates: z
        .array(
          z.object({
            overall: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            passingDowns: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            standardDowns: z
              .object({
                quarter1: z.number().exactOptional(),
                quarter2: z.number().exactOptional(),
                quarter3: z.number().exactOptional(),
                quarter4: z.number().exactOptional(),
                total: z.number().exactOptional(),
              })
              .exactOptional(),
            team: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type BoxScore = z.infer<typeof BoxScoreSchema>

export const CoachSchema = z.object({
  first_name: z.string().exactOptional(),
  hire_date: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  seasons: z
    .array(
      z.object({
        games: z.int().exactOptional(),
        losses: z.int().exactOptional(),
        postseason_rank: z
          .int()
          .meta({ description: 'Final ranking in the AP poll' })
          .exactOptional(),
        preseason_rank: z
          .int()
          .meta({ description: 'Rank in the AP preseason poll' })
          .exactOptional(),
        school: z.string().exactOptional(),
        sp_defense: z.number().meta({ description: 'Final SP+ defensive rating' }).exactOptional(),
        sp_offense: z.number().meta({ description: 'Final SP+ offensive rating' }).exactOptional(),
        sp_overall: z.number().meta({ description: 'Final overall SP+ rating' }).exactOptional(),
        srs: z.number().meta({ description: 'Final SRS rankings' }).exactOptional(),
        ties: z.int().exactOptional(),
        wins: z.int().exactOptional(),
        year: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Coach = z.infer<typeof CoachSchema>

export const ConferenceSchema = z.object({
  abbreviation: z.string().exactOptional(),
  classification: z.string().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  short_name: z.string().exactOptional(),
})

export type Conference = z.infer<typeof ConferenceSchema>

export const ConferenceSPRatingSchema = z.object({
  conference: z.string().exactOptional(),
  defense: z
    .object({
      explosiveness: z.number().exactOptional(),
      havoc: z
        .object({
          db: z.number().exactOptional(),
          frontSeven: z.number().exactOptional(),
          total: z.number().exactOptional(),
        })
        .exactOptional(),
      pasing: z.number().exactOptional(),
      passingDowns: z.number().exactOptional(),
      rating: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      standardDowns: z.number().exactOptional(),
      success: z.number().exactOptional(),
    })
    .exactOptional(),
  offense: z
    .object({
      explosiveness: z.number().exactOptional(),
      pace: z.number().exactOptional(),
      passing: z.number().exactOptional(),
      passingDowns: z.number().exactOptional(),
      rating: z.number().exactOptional(),
      runRate: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      standardDowns: z.number().exactOptional(),
      success: z.number().exactOptional(),
    })
    .exactOptional(),
  rating: z.number().exactOptional(),
  secondOrderWins: z.number().exactOptional(),
  sos: z.number().exactOptional(),
  specialTeams: z.object({ rating: z.number().exactOptional() }).exactOptional(),
  year: z.int().exactOptional(),
})

export type ConferenceSPRating = z.infer<typeof ConferenceSPRatingSchema>

export const DraftPickSchema = z.object({
  collegeAthleteId: z.int().exactOptional(),
  collegeConference: z.string().exactOptional(),
  collegeId: z.int().exactOptional(),
  collegeTeam: z.string().exactOptional(),
  height: z.int().exactOptional(),
  hometownInfo: z
    .object({
      city: z.string().exactOptional(),
      country: z.string().exactOptional(),
      countryFips: z.int().exactOptional(),
      latitude: z.number().exactOptional(),
      longitude: z.number().exactOptional(),
      state: z.string().exactOptional(),
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  nflAthleteId: z.int().exactOptional(),
  nflTeam: z.string().exactOptional(),
  overall: z.int().exactOptional(),
  pick: z.int().exactOptional(),
  position: z.string().exactOptional(),
  preDraftGrade: z.int().exactOptional(),
  preDraftPositionRanking: z.int().exactOptional(),
  preDraftRanking: z.int().exactOptional(),
  round: z.int().exactOptional(),
  weight: z.int().exactOptional(),
  year: z.int().exactOptional(),
})

export type DraftPick = z.infer<typeof DraftPickSchema>

export const DraftPositionSchema = z.object({
  abbreviation: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type DraftPosition = z.infer<typeof DraftPositionSchema>

export const DraftTeamSchema = z.object({
  displayName: z.string().exactOptional(),
  location: z.string().exactOptional(),
  logo: z.string().exactOptional(),
  nickname: z.string().exactOptional(),
})

export type DraftTeam = z.infer<typeof DraftTeamSchema>

export const DriveSchema = z.object({
  defense: z.string().exactOptional(),
  defense_conference: z.string().exactOptional(),
  drive_number: z.int().exactOptional(),
  drive_result: z.string().exactOptional(),
  end_defense_score: z.int().exactOptional(),
  end_offense_score: z.int().exactOptional(),
  end_period: z.int().exactOptional(),
  end_time: z
    .object({ minutes: z.int().exactOptional(), seconds: z.int().exactOptional() })
    .exactOptional(),
  end_yardline: z.int().exactOptional(),
  end_yards_to_goal: z.int().exactOptional(),
  game_id: z.int().exactOptional(),
  id: z.int().exactOptional(),
  is_home_offense: z.boolean().exactOptional(),
  offense: z.string().exactOptional(),
  offense_conference: z.string().exactOptional(),
  plays: z.int().exactOptional(),
  scoring: z.boolean().exactOptional(),
  start_defense_score: z.int().exactOptional(),
  start_offense_score: z.int().exactOptional(),
  start_period: z.int().exactOptional(),
  start_time: z
    .object({ minutes: z.int().exactOptional(), seconds: z.int().exactOptional() })
    .exactOptional(),
  start_yardline: z.int().exactOptional(),
  start_yards_to_goal: z.int().exactOptional(),
  yards: z.int().exactOptional(),
})

export type Drive = z.infer<typeof DriveSchema>

export const GameSchema = z.object({
  attendance: z.int().exactOptional(),
  away_conference: z.string().exactOptional(),
  away_division: z.string().exactOptional(),
  away_id: z.int().exactOptional(),
  away_line_scores: z.array(z.int()).exactOptional(),
  away_points: z.int().exactOptional(),
  away_post_win_prob: z.number().exactOptional(),
  away_postgame_elo: z.int().exactOptional(),
  away_pregame_elo: z.int().exactOptional(),
  away_team: z.string().exactOptional(),
  completed: z.boolean().exactOptional(),
  conference_game: z.boolean().exactOptional(),
  excitement_index: z.number().exactOptional(),
  highlights: z.string().exactOptional(),
  home_conference: z.string().exactOptional(),
  home_division: z.string().exactOptional(),
  home_id: z.int().exactOptional(),
  home_line_scores: z.array(z.int()).exactOptional(),
  home_points: z.int().exactOptional(),
  home_post_win_prob: z.number().exactOptional(),
  home_postgame_elo: z.int().exactOptional(),
  home_pregame_elo: z.int().exactOptional(),
  home_team: z.string().exactOptional(),
  id: z.int().exactOptional(),
  neutral_site: z.boolean().exactOptional(),
  notes: z.string().exactOptional(),
  season: z.int().exactOptional(),
  season_type: z.string().exactOptional(),
  start_date: z.string().exactOptional(),
  start_time_tbd: z.boolean().exactOptional(),
  venue: z.string().exactOptional(),
  venue_id: z.int().exactOptional(),
  week: z.int().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const GameLinesSchema = z.object({
  awayConference: z.string().exactOptional(),
  awayScore: z.int().exactOptional(),
  awayTeam: z.string().exactOptional(),
  homeConference: z.string().exactOptional(),
  homeScore: z.int().exactOptional(),
  homeTeam: z.string().exactOptional(),
  id: z.int().exactOptional(),
  lines: z
    .array(
      z.object({
        awayMoneyline: z.number().exactOptional(),
        formattedSpread: z.string().exactOptional(),
        homeMoneyline: z.number().exactOptional(),
        overUnder: z.number().exactOptional(),
        overUnderOpen: z.number().exactOptional(),
        provider: z.string().exactOptional(),
        spread: z.number().exactOptional(),
        spreadOpen: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
  season: z.int().exactOptional(),
  seasonType: z.string().exactOptional(),
  startDate: z.string().exactOptional(),
  week: z.int().exactOptional(),
})

export type GameLines = z.infer<typeof GameLinesSchema>

export const GameMediaSchema = z.object({
  awayConference: z.string().exactOptional(),
  awayTeam: z.string().exactOptional(),
  homeConference: z.string().exactOptional(),
  homeTeam: z.string().exactOptional(),
  id: z.int().exactOptional(),
  isStartTimeTBD: z.boolean().exactOptional(),
  mediaType: z.string().exactOptional(),
  outlet: z.string().exactOptional(),
  season: z.int().exactOptional(),
  seasonType: z.string().exactOptional(),
  startTime: z.string().exactOptional(),
  week: z.int().exactOptional(),
})

export type GameMedia = z.infer<typeof GameMediaSchema>

export const GamePPASchema = z.object({
  conference: z.string().exactOptional(),
  defense: z
    .object({
      firstDown: z.number().exactOptional(),
      overall: z.number().exactOptional(),
      passing: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      secondDown: z.number().exactOptional(),
      thirdDown: z.number().exactOptional(),
    })
    .exactOptional(),
  gameId: z.int().exactOptional(),
  offense: z
    .object({
      firstDown: z.number().exactOptional(),
      overall: z.number().exactOptional(),
      passing: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      secondDown: z.number().exactOptional(),
      thirdDown: z.number().exactOptional(),
    })
    .exactOptional(),
  opponent: z.string().exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
  week: z.int().exactOptional(),
})

export type GamePPA = z.infer<typeof GamePPASchema>

export const GameWeatherSchema = z.object({
  awayConference: z.string().exactOptional(),
  awayTeam: z.string().exactOptional(),
  dewPoint: z.number().exactOptional(),
  gameIndoors: z.boolean().exactOptional(),
  homeConference: z.string().exactOptional(),
  homeTeam: z.string().exactOptional(),
  humidity: z.number().exactOptional(),
  id: z.int().exactOptional(),
  precipitation: z.number().exactOptional(),
  pressure: z.number().exactOptional(),
  season: z.int().exactOptional(),
  seasonType: z.string().exactOptional(),
  snowfall: z.number().exactOptional(),
  startTime: z.string().exactOptional(),
  temperature: z.number().exactOptional(),
  venue: z.string().exactOptional(),
  venueId: z.int().exactOptional(),
  weatherCondition: z.string().exactOptional(),
  weatherConditionCode: z.int().exactOptional(),
  week: z.int().exactOptional(),
  windDirection: z.number().exactOptional(),
  windSpeed: z.number().exactOptional(),
})

export type GameWeather = z.infer<typeof GameWeatherSchema>

export const LivePlayByPlaySchema = z.object({
  clock: z.string().exactOptional(),
  distance: z.int().exactOptional(),
  down: z.int().exactOptional(),
  drives: z
    .array(
      z.object({
        defense: z.string().exactOptional(),
        defenseId: z.int().exactOptional(),
        duration: z.string().exactOptional(),
        endClock: z.string().exactOptional(),
        endPeriod: z.int().exactOptional(),
        endYardsToGoal: z.int().exactOptional(),
        id: z.int().exactOptional(),
        offense: z.string().exactOptional(),
        offenseId: z.int().exactOptional(),
        playCount: z.int().exactOptional(),
        plays: z
          .array(
            z.object({
              awayScore: z.int().exactOptional(),
              clock: z.string().exactOptional(),
              distance: z.int().exactOptional(),
              down: z.int().exactOptional(),
              downType: z.string().exactOptional(),
              epa: z.number().exactOptional(),
              garbageTime: z.boolean().exactOptional(),
              homeScore: z.int().exactOptional(),
              id: z.int().exactOptional(),
              period: z.int().exactOptional(),
              playText: z.string().exactOptional(),
              playType: z.string().exactOptional(),
              playTypeId: z.int().exactOptional(),
              rushPass: z.string().exactOptional(),
              success: z.boolean().exactOptional(),
              team: z.string().exactOptional(),
              teamId: z.int().exactOptional(),
              wallclock: z.string().exactOptional(),
              yardsGained: z.int().exactOptional(),
              yardsToGoal: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        scoringOpportunity: z.boolean().exactOptional(),
        startClock: z.string().exactOptional(),
        startPeriod: z.int().exactOptional(),
        startYardsToGoal: z.int().exactOptional(),
        yards: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  id: z.int().exactOptional(),
  period: z.int().exactOptional(),
  possession: z.string().exactOptional(),
  status: z.string().exactOptional(),
  teams: z
    .array(
      z.object({
        drives: z.int().exactOptional(),
        epaPerPass: z.number().exactOptional(),
        epaPerPlay: z.number().exactOptional(),
        epaPerRush: z.number().exactOptional(),
        explosiveness: z.number().exactOptional(),
        homeAway: z.string().exactOptional(),
        lineYards: z.int().exactOptional(),
        lineYardsPerRush: z.number().exactOptional(),
        openFieldYards: z.int().exactOptional(),
        openFieldYardsPerRush: z.number().exactOptional(),
        passingDownSuccessRate: z.number().exactOptional(),
        passingEpa: z.number().exactOptional(),
        plays: z.int().exactOptional(),
        points: z.int().exactOptional(),
        pointsPerOpportunity: z.number().exactOptional(),
        rushingEpa: z.number().exactOptional(),
        scoringOpportunities: z.int().exactOptional(),
        secondLevelYards: z.int().exactOptional(),
        secondLevelYardsPerRush: z.number().exactOptional(),
        standardDownSuccessRate: z.number().exactOptional(),
        successRate: z.number().exactOptional(),
        team: z.string().exactOptional(),
        teamId: z.int().exactOptional(),
        totalEpa: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
  yardsToGoal: z.int().exactOptional(),
})

export type LivePlayByPlay = z.infer<typeof LivePlayByPlaySchema>

export const PlaySchema = z.object({
  away: z.string().exactOptional(),
  clock: z
    .object({ minutes: z.int().exactOptional(), seconds: z.int().exactOptional() })
    .exactOptional(),
  defense: z.string().exactOptional(),
  defense_conference: z.string().exactOptional(),
  defense_score: z.int().exactOptional(),
  defense_timeouts: z.int().exactOptional(),
  distance: z.int().exactOptional(),
  down: z.int().exactOptional(),
  drive_id: z.int().exactOptional(),
  drive_number: z.int().exactOptional(),
  game_id: z.int().exactOptional(),
  home: z.string().exactOptional(),
  id: z.int().exactOptional(),
  offense: z.string().exactOptional(),
  offense_conference: z.string().exactOptional(),
  offense_score: z.int().exactOptional(),
  offense_timeouts: z.int().exactOptional(),
  period: z.int().exactOptional(),
  play_number: z.int().exactOptional(),
  play_text: z.string().exactOptional(),
  play_type: z.string().exactOptional(),
  ppa: z.number().exactOptional(),
  scoring: z.boolean().exactOptional(),
  wallclock: z.string().exactOptional(),
  yard_line: z.int().exactOptional(),
  yards_gained: z.int().exactOptional(),
  yards_to_goal: z.int().exactOptional(),
})

export type Play = z.infer<typeof PlaySchema>

export const PlayStatSchema = z.object({
  athleteId: z.int().exactOptional(),
  athleteName: z.string().exactOptional(),
  clock: z
    .object({ minutes: z.int().exactOptional(), seconds: z.int().exactOptional() })
    .exactOptional(),
  conference: z.string().exactOptional(),
  distance: z.int().exactOptional(),
  down: z.int().exactOptional(),
  driveId: z.int().exactOptional(),
  gameId: z.int().exactOptional(),
  opponent: z.string().exactOptional(),
  opponentScore: z.int().exactOptional(),
  period: z.int().exactOptional(),
  playId: z.int().exactOptional(),
  season: z.int().exactOptional(),
  stat: z.int().exactOptional(),
  statType: z.string().exactOptional(),
  team: z.string().exactOptional(),
  teamScore: z.int().exactOptional(),
  week: z.int().exactOptional(),
  yardsToGoal: z.int().exactOptional(),
})

export type PlayStat = z.infer<typeof PlayStatSchema>

export const PlayStatTypeSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type PlayStatType = z.infer<typeof PlayStatTypeSchema>

export const PlayTypeSchema = z.object({
  abbreviation: z.string().exactOptional(),
  id: z.int().exactOptional(),
  text: z.string().exactOptional(),
})

export type PlayType = z.infer<typeof PlayTypeSchema>

export const PlayWPSchema = z.object({
  away: z.string().exactOptional(),
  awayId: z.int().exactOptional(),
  awayScore: z.int().exactOptional(),
  distance: z.int().exactOptional(),
  down: z.int().exactOptional(),
  gamesId: z.int().exactOptional(),
  home: z.string().exactOptional(),
  homeBall: z.boolean().exactOptional(),
  homeId: z.int().exactOptional(),
  homeScore: z.int().exactOptional(),
  homeWinProb: z.number().exactOptional(),
  playId: z.int().exactOptional(),
  playNumber: z.int().exactOptional(),
  playText: z.string().exactOptional(),
  spread: z.number().exactOptional(),
  timeRemaining: z.int().exactOptional(),
  yardLine: z.int().exactOptional(),
})

export type PlayWP = z.infer<typeof PlayWPSchema>

export const PlayerSchema = z.object({
  first_name: z.string().exactOptional(),
  height: z.int().exactOptional(),
  home_city: z.string().exactOptional(),
  home_country: z.string().exactOptional(),
  home_county_fips: z.string().exactOptional(),
  home_latitude: z.number().exactOptional(),
  home_longitude: z.number().exactOptional(),
  home_state: z.string().exactOptional(),
  id: z.int().exactOptional(),
  jersey: z.int().exactOptional(),
  last_name: z.string().exactOptional(),
  position: z.string().exactOptional(),
  recruit_ids: z.array(z.int()).exactOptional(),
  team: z.string().exactOptional(),
  weight: z.int().exactOptional(),
  year: z.int().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const PlayerGameSchema = z.object({
  id: z.int().exactOptional(),
  teams: z
    .array(
      z.object({
        categories: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              types: z
                .array(
                  z.object({
                    athletes: z
                      .array(
                        z.object({
                          id: z.int().exactOptional(),
                          name: z.string().exactOptional(),
                          stat: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    name: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        homeAway: z.boolean().exactOptional(),
        points: z.int().exactOptional(),
        school: z
          .object({ conference: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type PlayerGame = z.infer<typeof PlayerGameSchema>

export const PlayerGamePPASchema = z.object({
  averagePPA: z
    .object({
      all: z.number().exactOptional(),
      pass: z.number().exactOptional(),
      rush: z.number().exactOptional(),
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  opponent: z.string().exactOptional(),
  position: z.string().exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
  week: z.int().exactOptional(),
})

export type PlayerGamePPA = z.infer<typeof PlayerGamePPASchema>

export const PlayerSearchResultSchema = z.object({
  firstName: z.string().exactOptional(),
  height: z.int().exactOptional(),
  hometown: z.string().exactOptional(),
  id: z.int().exactOptional(),
  jersey: z.int().exactOptional(),
  lastName: z.string().exactOptional(),
  name: z.string().exactOptional(),
  position: z.string().exactOptional(),
  team: z.string().exactOptional(),
  teamColor: z.string().exactOptional(),
  teamColorSecondary: z.string().exactOptional(),
  weight: z.int().exactOptional(),
})

export type PlayerSearchResult = z.infer<typeof PlayerSearchResultSchema>

export const PlayerSeasonPPASchema = z.object({
  averagePPA: z
    .object({
      all: z.number().exactOptional(),
      firstDown: z.number().exactOptional(),
      pass: z.number().exactOptional(),
      passingDowns: z.number().exactOptional(),
      rush: z.number().exactOptional(),
      secondDown: z.number().exactOptional(),
      standardDowns: z.number().exactOptional(),
      thirdDown: z.number().exactOptional(),
    })
    .exactOptional(),
  conference: z.string().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  position: z.string().exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
  totalPPA: z
    .object({
      all: z.number().exactOptional(),
      firstDown: z.number().exactOptional(),
      pass: z.number().exactOptional(),
      passingDowns: z.number().exactOptional(),
      rush: z.number().exactOptional(),
      secondDown: z.number().exactOptional(),
      standardDowns: z.number().exactOptional(),
      thirdDown: z.number().exactOptional(),
    })
    .exactOptional(),
})

export type PlayerSeasonPPA = z.infer<typeof PlayerSeasonPPASchema>

export const PlayerSeasonStatSchema = z.object({
  category: z.string().exactOptional(),
  conference: z.string().exactOptional(),
  player: z.string().exactOptional(),
  playerId: z.int().exactOptional(),
  season: z.int().exactOptional(),
  stat: z.number().exactOptional(),
  statType: z.string().exactOptional(),
  team: z.string().exactOptional(),
})

export type PlayerSeasonStat = z.infer<typeof PlayerSeasonStatSchema>

export const PlayerUsageSchema = z.object({
  conference: z.string().exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  position: z.string().exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
  usage: z
    .object({
      firstDown: z.number().exactOptional(),
      overall: z.number().exactOptional(),
      pass: z.number().exactOptional(),
      passingDowns: z.number().exactOptional(),
      rush: z.number().exactOptional(),
      secondDown: z.number().exactOptional(),
      standardDowns: z.number().exactOptional(),
      thirdDown: z.number().exactOptional(),
    })
    .exactOptional(),
})

export type PlayerUsage = z.infer<typeof PlayerUsageSchema>

export const PortalPlayerSchema = z.object({
  destination: z.string().exactOptional(),
  eligibility: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  origin: z.string().exactOptional(),
  position: z.string().exactOptional(),
  rating: z.number().exactOptional(),
  season: z.int().exactOptional(),
  stars: z.int().exactOptional(),
  transferDate: z.string().exactOptional(),
})

export type PortalPlayer = z.infer<typeof PortalPlayerSchema>

export const PositionGroupRecruitingRatingSchema = z.object({
  averageRating: z.number().exactOptional(),
  averageStars: z.number().exactOptional(),
  commits: z.number().exactOptional(),
  conference: z.string().exactOptional(),
  positionGroup: z.string().exactOptional(),
  team: z.string().exactOptional(),
  totalRating: z.number().exactOptional(),
})

export type PositionGroupRecruitingRating = z.infer<typeof PositionGroupRecruitingRatingSchema>

export const PredictedPointsSchema = z.object({
  predictedPoints: z.number().exactOptional(),
  yardLine: z.int().exactOptional(),
})

export type PredictedPoints = z.infer<typeof PredictedPointsSchema>

export const PregameWPSchema = z.object({
  awayTeam: z.string().exactOptional(),
  gameId: z.int().exactOptional(),
  homeTeam: z.string().exactOptional(),
  homeWinProb: z.number().exactOptional(),
  season: z.int().exactOptional(),
  seasonType: z.string().exactOptional(),
  spread: z.number().exactOptional(),
  week: z.int().exactOptional(),
})

export type PregameWP = z.infer<typeof PregameWPSchema>

export const RankingWeekSchema = z.object({
  polls: z
    .array(
      z.object({
        poll: z.string().exactOptional(),
        ranks: z
          .array(
            z.object({
              conference: z.string().exactOptional(),
              firstPlaceVotes: z.int().exactOptional(),
              points: z.int().exactOptional(),
              rank: z.int().exactOptional(),
              school: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
  season: z.int().exactOptional(),
  seasonType: z.string().exactOptional(),
  week: z.int().exactOptional(),
})

export type RankingWeek = z.infer<typeof RankingWeekSchema>

export const RecruitSchema = z.object({
  athleteId: z.int().exactOptional(),
  city: z.string().exactOptional(),
  committedTo: z.string().exactOptional(),
  country: z.string().exactOptional(),
  height: z.number().exactOptional(),
  hometownInfo: z
    .object({
      countyFips: z.string().exactOptional(),
      latitude: z.number().exactOptional(),
      longitude: z.number().exactOptional(),
    })
    .exactOptional(),
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  position: z.string().exactOptional(),
  ranking: z.int().exactOptional(),
  rating: z.number().exactOptional(),
  recruitType: z.string().exactOptional(),
  school: z.string().exactOptional(),
  stars: z.int().exactOptional(),
  stateProvince: z.string().exactOptional(),
  weight: z.int().exactOptional(),
  year: z.int().exactOptional(),
})

export type Recruit = z.infer<typeof RecruitSchema>

export const ReturningProductionSchema = z.object({
  conference: z.string().exactOptional(),
  passingUsage: z.number().exactOptional(),
  percentPPA: z.number().exactOptional(),
  percentPassingPPA: z.number().exactOptional(),
  percentReceivingPPA: z.number().exactOptional(),
  percentRushingPPA: z.number().exactOptional(),
  receivingUsage: z.number().exactOptional(),
  rushingUsage: z.number().exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
  totalPPA: z.number().exactOptional(),
  totalPassingPPA: z.number().exactOptional(),
  totalReceivingPPA: z.number().exactOptional(),
  totalRushingPPA: z.number().exactOptional(),
  usage: z.number().exactOptional(),
})

export type ReturningProduction = z.infer<typeof ReturningProductionSchema>

export const ScoreboardGameSchema = z.object({
  awayTeam: z
    .object({
      classification: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      id: z.int().exactOptional(),
      name: z.string().exactOptional(),
      points: z.int().exactOptional(),
    })
    .exactOptional(),
  betting: z
    .object({
      awayMoneyline: z.int().exactOptional(),
      homeMoneyline: z.int().exactOptional(),
      overUnder: z.number().exactOptional(),
      spread: z.number().exactOptional(),
    })
    .exactOptional(),
  clock: z.string().exactOptional(),
  conferenceGame: z.boolean().exactOptional(),
  homeTeam: z
    .object({
      classification: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      id: z.int().exactOptional(),
      name: z.string().exactOptional(),
      points: z.int().exactOptional(),
    })
    .exactOptional(),
  id: z.int().exactOptional(),
  neutralSite: z.boolean().exactOptional(),
  period: z.int().exactOptional(),
  possession: z.string().exactOptional(),
  situation: z.string().exactOptional(),
  startDate: z.string().exactOptional(),
  startTimeTBD: z.boolean().exactOptional(),
  status: z.string().exactOptional(),
  tv: z.string().exactOptional(),
  venue: z
    .object({
      city: z.string().exactOptional(),
      name: z.string().exactOptional(),
      state: z.string().exactOptional(),
    })
    .exactOptional(),
  weather: z
    .object({
      description: z.string().exactOptional(),
      temperature: z.number().exactOptional(),
      windDirection: z.number().exactOptional(),
      windSpeed: z.number().exactOptional(),
    })
    .exactOptional(),
})

export type ScoreboardGame = z.infer<typeof ScoreboardGameSchema>

export const TeamSchema = z.object({
  abbreviation: z.string().exactOptional(),
  alt_color: z.string().exactOptional(),
  alt_name_1: z.string().exactOptional(),
  alt_name_2: z.string().exactOptional(),
  alt_name_3: z.string().exactOptional(),
  classification: z.string().exactOptional(),
  color: z.string().exactOptional(),
  conference: z.string().exactOptional(),
  division: z.string().exactOptional(),
  id: z.int().exactOptional(),
  location: z
    .object({
      capacity: z.number().exactOptional(),
      city: z.string().exactOptional(),
      country_code: z.string().exactOptional(),
      dome: z.boolean().exactOptional(),
      elevation: z.number().exactOptional(),
      grass: z.boolean().exactOptional(),
      latitude: z.number().exactOptional(),
      longitude: z.number().exactOptional(),
      name: z.string().exactOptional(),
      state: z.string().exactOptional(),
      timezone: z.string().exactOptional(),
      venue_id: z.int().exactOptional(),
      year_constructed: z.number().exactOptional(),
      zip: z.string().exactOptional(),
    })
    .exactOptional(),
  logos: z.array(z.string()).exactOptional(),
  mascot: z.string().exactOptional(),
  school: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const TeamEloRatingSchema = z.object({
  conference: z.string().exactOptional(),
  elo: z.number().exactOptional(),
  team: z.string().exactOptional(),
  year: z.int().exactOptional(),
})

export type TeamEloRating = z.infer<typeof TeamEloRatingSchema>

export const TeamGameSchema = z.object({
  id: z.int().exactOptional(),
  teams: z
    .array(
      z.object({
        conference: z.string().exactOptional(),
        homeAway: z.string().exactOptional(),
        points: z.int().exactOptional(),
        school: z.string().exactOptional(),
        stats: z
          .array(
            z.object({ category: z.string().exactOptional(), stat: z.string().exactOptional() }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type TeamGame = z.infer<typeof TeamGameSchema>

export const TeamMatchupSchema = z.object({
  endYear: z.int().exactOptional(),
  games: z
    .array(
      z.object({
        awayScore: z.int().exactOptional(),
        awayTeam: z.string().exactOptional(),
        date: z.string().exactOptional(),
        homeScore: z.int().exactOptional(),
        homeTeam: z.string().exactOptional(),
        neutralSite: z.boolean().exactOptional(),
        season: z.int().exactOptional(),
        season_type: z.string().exactOptional(),
        venue: z.string().exactOptional(),
        week: z.int().exactOptional(),
        winner: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  startYear: z.int().exactOptional(),
  team1: z.string().exactOptional(),
  team1Wins: z.int().exactOptional(),
  team2: z.string().exactOptional(),
  team2Wins: z.int().exactOptional(),
  ties: z.int().exactOptional(),
})

export type TeamMatchup = z.infer<typeof TeamMatchupSchema>

export const TeamPPASchema = z.object({
  conference: z.string().exactOptional(),
  defense: z
    .object({
      cumulative: z
        .object({
          passing: z.number().exactOptional(),
          rushing: z.number().exactOptional(),
          total: z.number().exactOptional(),
        })
        .exactOptional(),
      firstDown: z.number().exactOptional(),
      overall: z.number().exactOptional(),
      passing: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      secondDown: z.number().exactOptional(),
      thirdDown: z.number().exactOptional(),
    })
    .exactOptional(),
  offense: z
    .object({
      cumulative: z
        .object({
          passing: z.number().exactOptional(),
          rushing: z.number().exactOptional(),
          total: z.number().exactOptional(),
        })
        .exactOptional(),
      firstDown: z.number().exactOptional(),
      overall: z.number().exactOptional(),
      passing: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      secondDown: z.number().exactOptional(),
      thirdDown: z.number().exactOptional(),
    })
    .exactOptional(),
  season: z.int().exactOptional(),
  team: z.string().exactOptional(),
})

export type TeamPPA = z.infer<typeof TeamPPASchema>

export const TeamRecordSchema = z.object({
  awayGames: z
    .object({
      games: z.int().exactOptional(),
      losses: z.int().exactOptional(),
      ties: z.int().exactOptional(),
      wins: z.int().exactOptional(),
    })
    .exactOptional(),
  conference: z.string().exactOptional(),
  conferenceGames: z
    .object({
      games: z.int().exactOptional(),
      losses: z.int().exactOptional(),
      ties: z.int().exactOptional(),
      wins: z.int().exactOptional(),
    })
    .exactOptional(),
  division: z.string().exactOptional(),
  expectedWins: z.number().exactOptional(),
  homeGames: z
    .object({
      games: z.int().exactOptional(),
      losses: z.int().exactOptional(),
      ties: z.int().exactOptional(),
      wins: z.int().exactOptional(),
    })
    .exactOptional(),
  team: z.string().exactOptional(),
  total: z
    .object({
      games: z.int().exactOptional(),
      losses: z.int().exactOptional(),
      ties: z.int().exactOptional(),
      wins: z.int().exactOptional(),
    })
    .exactOptional(),
  year: z.int().exactOptional(),
})

export type TeamRecord = z.infer<typeof TeamRecordSchema>

export const TeamRecruitingRankSchema = z.object({
  points: z.number().exactOptional(),
  rank: z.int().exactOptional(),
  team: z.string().exactOptional(),
  year: z.int().exactOptional(),
})

export type TeamRecruitingRank = z.infer<typeof TeamRecruitingRankSchema>

export const TeamSPRatingSchema = z.object({
  conference: z.string().exactOptional(),
  defense: z
    .object({
      explosiveness: z.number().exactOptional(),
      havoc: z
        .object({
          db: z.number().exactOptional(),
          frontSeven: z.number().exactOptional(),
          total: z.number().exactOptional(),
        })
        .exactOptional(),
      pasing: z.number().exactOptional(),
      passingDowns: z.number().exactOptional(),
      ranking: z.number().exactOptional(),
      rating: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      standardDowns: z.number().exactOptional(),
      success: z.number().exactOptional(),
    })
    .exactOptional(),
  offense: z
    .object({
      explosiveness: z.number().exactOptional(),
      pace: z.number().exactOptional(),
      passing: z.number().exactOptional(),
      passingDowns: z.number().exactOptional(),
      ranking: z.number().exactOptional(),
      rating: z.number().exactOptional(),
      runRate: z.number().exactOptional(),
      rushing: z.number().exactOptional(),
      standardDowns: z.number().exactOptional(),
      success: z.number().exactOptional(),
    })
    .exactOptional(),
  ranking: z.number().exactOptional(),
  rating: z.number().exactOptional(),
  secondOrderWins: z.number().exactOptional(),
  sos: z.number().exactOptional(),
  specialTeams: z.object({ rating: z.number().exactOptional() }).exactOptional(),
  team: z.string().exactOptional(),
  year: z.int().exactOptional(),
})

export type TeamSPRating = z.infer<typeof TeamSPRatingSchema>

export const TeamSRSRatingSchema = z.object({
  conference: z.string().exactOptional(),
  division: z.string().exactOptional(),
  ranking: z.number().exactOptional(),
  rating: z.number().exactOptional(),
  team: z.string().exactOptional(),
  year: z.int().exactOptional(),
})

export type TeamSRSRating = z.infer<typeof TeamSRSRatingSchema>

export const TeamSeasonSchema = z.object({
  games: z.int().exactOptional(),
  losses: z.int().exactOptional(),
  postseason_rank: z.int().meta({ description: 'Final ranking in the AP poll' }).exactOptional(),
  preseason_rank: z.int().meta({ description: 'Rank in the AP preseason poll' }).exactOptional(),
  school: z.string().exactOptional(),
  sp_defense: z.number().meta({ description: 'Final SP+ defensive rating' }).exactOptional(),
  sp_offense: z.number().meta({ description: 'Final SP+ offensive rating' }).exactOptional(),
  sp_overall: z.number().meta({ description: 'Final overall SP+ rating' }).exactOptional(),
  srs: z.number().meta({ description: 'Final SRS rankings' }).exactOptional(),
  ties: z.int().exactOptional(),
  wins: z.int().exactOptional(),
  year: z.string().exactOptional(),
})

export type TeamSeason = z.infer<typeof TeamSeasonSchema>

export const TeamSeasonStatSchema = z.object({
  conference: z.string().exactOptional(),
  season: z.int().exactOptional(),
  statName: z.string().exactOptional(),
  statValue: z.int().exactOptional(),
  team: z.string().exactOptional(),
})

export type TeamSeasonStat = z.infer<typeof TeamSeasonStatSchema>

export const TeamTalentSchema = z.object({
  school: z.string().exactOptional(),
  talent: z.number().exactOptional(),
  year: z.int().exactOptional(),
})

export type TeamTalent = z.infer<typeof TeamTalentSchema>

export const VenueSchema = z.object({
  capacity: z.int().exactOptional(),
  city: z.string().exactOptional(),
  country_code: z.string().exactOptional(),
  dome: z.boolean().exactOptional(),
  elevation: z.number().exactOptional(),
  grass: z.boolean().exactOptional(),
  id: z.int().exactOptional(),
  location: z
    .object({ x: z.number().exactOptional(), y: z.number().exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
  state: z.string().exactOptional(),
  timezone: z.string().exactOptional(),
  year_constructed: z.int().exactOptional(),
  zip: z.string().exactOptional(),
})

export type Venue = z.infer<typeof VenueSchema>

export const WeekSchema = z.object({
  firstGameStart: z.string().exactOptional(),
  lastGameStart: z.string().exactOptional(),
  season: z.int().exactOptional(),
  seasonType: z.string().exactOptional(),
  week: z.int().exactOptional(),
})

export type Week = z.infer<typeof WeekSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getCalendarHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(WeekSchema),
})

export const getCoachesHandler = defineHandler({
  query: z.object({
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    team: z.string().exactOptional(),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      )
      .exactOptional(),
    minYear: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      )
      .exactOptional(),
    maxYear: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      )
      .exactOptional(),
  }),
  response: z.array(CoachSchema),
})

export const getConferencesHandler = defineHandler({ response: z.array(ConferenceSchema) })

export const getDraftPicksHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    nflTeam: z.string().exactOptional(),
    college: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    position: z.string().exactOptional(),
  }),
  response: z.array(DraftPickSchema),
})

export const getDraftPositionsHandler = defineHandler({ response: z.array(DraftPositionSchema) })

export const getDraftTeamsHandler = defineHandler({ response: z.array(DraftTeamSchema) })

export const getDrivesHandler = defineHandler({
  query: z.object({
    seasonType: z.string().default('regular').exactOptional(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2001),
    ),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    offense: z.string().exactOptional(),
    defense: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    offenseConference: z.string().exactOptional(),
    defenseConference: z.string().exactOptional(),
    classification: z.string().exactOptional(),
  }),
  response: z.array(DriveSchema),
})

export const getGameBoxAdvancedHandler = defineHandler({
  query: z.object({
    gameId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BoxScoreSchema,
})

export const getGamesHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1869),
    ),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    seasonType: z.string().default('regular').exactOptional(),
    team: z.string().exactOptional(),
    home: z.string().exactOptional(),
    away: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    division: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(GameSchema),
})

export const getGamesMediaHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2001),
    ),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    seasonType: z.string().exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    mediaType: z.string().exactOptional(),
    classification: z.string().exactOptional(),
  }),
  response: z.array(GameMediaSchema),
})

export const getGamesPlayersHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2001),
    ),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    seasonType: z.string().default('regular').exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    category: z.string().exactOptional(),
    gameId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PlayerGameSchema),
})

export const getGamesTeamsHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2001),
    ),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    seasonType: z.string().default('regular').exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    gameId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    classification: z.string().exactOptional(),
  }),
  response: z.array(TeamGameSchema),
})

export const getGamesWeatherHandler = defineHandler({
  query: z.object({
    gameId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      )
      .exactOptional(),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    seasonType: z.string().exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    classification: z.string().exactOptional(),
  }),
  response: z.array(GameWeatherSchema),
})

export const getLinesHandler = defineHandler({
  query: z.object({
    gameId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2013),
      )
      .exactOptional(),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    seasonType: z.string().default('regular').exactOptional(),
    team: z.string().exactOptional(),
    home: z.string().exactOptional(),
    away: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(GameLinesSchema),
})

export const getLivePlaysHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: LivePlayByPlaySchema,
})

export const getMetricsWpHandler = defineHandler({
  query: z.object({
    gameId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(PlayWPSchema),
})

export const getMetricsWpPregameHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      )
      .exactOptional(),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    seasonType: z.string().exactOptional(),
  }),
  response: z.array(PregameWPSchema),
})

export const getPlayStatTypesHandler = defineHandler({ response: z.array(PlayStatTypeSchema) })

export const getPlayStatsHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2013),
      )
      .exactOptional(),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    gameId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    athleteId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    statTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    seasonType: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(PlayStatSchema),
})

export const getPlayTypesHandler = defineHandler({ response: z.array(PlayTypeSchema) })

export const getPlayerPortalHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(PortalPlayerSchema),
})

export const getPlayerReturningHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2014),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(ReturningProductionSchema),
})

export const getPlayerSearchHandler = defineHandler({
  query: z.object({
    searchTerm: z.string(),
    position: z.string().exactOptional(),
    team: z.string().exactOptional(),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      )
      .exactOptional(),
  }),
  response: z.array(PlayerSearchResultSchema),
})

export const getPlayerUsageHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2013),
      )
      .default(2022),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    position: z.string().exactOptional(),
    playerId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excludeGarbageTime: z.stringbool().exactOptional(),
  }),
  response: z.array(PlayerUsageSchema),
})

export const getPlaysHandler = defineHandler({
  query: z.object({
    seasonType: z.string().default('regular').exactOptional(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2001),
    ),
    week: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(16),
    ),
    team: z.string().exactOptional(),
    offense: z.string().exactOptional(),
    defense: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    offenseConference: z.string().exactOptional(),
    defenseConference: z.string().exactOptional(),
    playType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    classification: z.string().exactOptional(),
  }),
  response: z.array(PlaySchema),
})

export const getPpaGamesHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2001),
    ),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    excludeGarbageTime: z.stringbool().exactOptional(),
    seasonType: z.string().default('regular').exactOptional(),
  }),
  response: z.array(GamePPASchema),
})

export const getPpaPlayersGamesHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2013),
      )
      .exactOptional(),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    position: z.string().exactOptional(),
    playerId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    threshold: z.string().exactOptional(),
    excludeGarbageTime: z.stringbool().exactOptional(),
    seasonType: z.string().default('regular').exactOptional(),
  }),
  response: z.array(PlayerGamePPASchema),
})

export const getPpaPlayersSeasonHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2013),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    position: z.string().exactOptional(),
    playerId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    threshold: z.string().exactOptional(),
    excludeGarbageTime: z.stringbool().exactOptional(),
  }),
  response: z.array(PlayerSeasonPPASchema),
})

export const getPpaPredictedHandler = defineHandler({
  query: z.object({
    down: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(4),
    ),
    distance: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(99),
    ),
  }),
  response: z.array(PredictedPointsSchema),
})

export const getPpaTeamsHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    excludeGarbageTime: z.stringbool().exactOptional(),
  }),
  response: z.array(TeamPPASchema),
})

export const getRankingsHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1936),
    ),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    seasonType: z.string().default('regular').exactOptional(),
  }),
  response: z.array(RankingWeekSchema),
})

export const getRatingsEloHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(TeamEloRatingSchema),
})

export const getRatingsSpHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1970),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
  }),
  response: z.array(TeamSPRatingSchema),
})

export const getRatingsSpConferencesHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1970),
      )
      .exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(ConferenceSPRatingSchema),
})

export const getRatingsSrsHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1897),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(TeamSRSRatingSchema),
})

export const getRecordsHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(TeamRecordSchema),
})

export const getRecruitingGroupsHandler = defineHandler({
  query: z.object({
    startYear: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000),
      )
      .exactOptional(),
    endYear: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(PositionGroupRecruitingRatingSchema),
})

export const getRecruitingPlayersHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000),
      )
      .exactOptional(),
    classification: z.string().default('HighSchool').exactOptional(),
    position: z.string().exactOptional(),
    state: z.string().exactOptional(),
    team: z.string().exactOptional(),
  }),
  response: z.array(RecruitSchema),
})

export const getRecruitingTeamsHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
  }),
  response: z.array(TeamRecruitingRankSchema),
})

export const getRosterHandler = defineHandler({
  query: z.object({
    team: z.string().exactOptional(),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2009),
      )
      .exactOptional(),
  }),
  response: z.array(PlayerSchema),
})

export const getScoreboardHandler = defineHandler({
  query: z.object({
    classification: z.string().exactOptional(),
    conference: z.string().exactOptional(),
  }),
  response: z.array(ScoreboardGameSchema),
})

export const getStatsCategoriesHandler = defineHandler({ response: z.array(z.string()) })

export const getStatsGameAdvancedHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      )
      .exactOptional(),
    week: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    opponent: z.string().exactOptional(),
    excludeGarbageTime: z.stringbool().exactOptional(),
    seasonType: z.string().exactOptional(),
  }),
  response: z.array(AdvancedGameStatSchema),
})

export const getStatsPlayerSeasonHandler = defineHandler({
  query: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    startWeek: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    endWeek: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    seasonType: z.string().exactOptional(),
    category: z.string().exactOptional(),
  }),
  response: z.array(PlayerSeasonStatSchema),
})

export const getStatsSeasonHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    conference: z.string().exactOptional(),
    startWeek: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    endWeek: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
  }),
  response: z.array(TeamSeasonStatSchema),
})

export const getStatsSeasonAdvancedHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      )
      .exactOptional(),
    team: z.string().exactOptional(),
    excludeGarbageTime: z.stringbool().exactOptional(),
    startWeek: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
    endWeek: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      )
      .exactOptional(),
  }),
  response: z.array(AdvancedSeasonStatSchema),
})

export const getTalentHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2015),
      )
      .exactOptional(),
  }),
  response: z.array(TeamTalentSchema),
})

export const getTeamsHandler = defineHandler({
  query: z.object({ conference: z.string().exactOptional() }),
  response: z.array(TeamSchema),
})

export const getTeamsFbsHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      )
      .exactOptional(),
  }),
  response: z.array(TeamSchema),
})

export const getTeamsMatchupHandler = defineHandler({
  query: z.object({
    team1: z.string(),
    team2: z.string(),
    minYear: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      )
      .exactOptional(),
    maxYear: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      )
      .exactOptional(),
  }),
  response: TeamMatchupSchema,
})

export const getVenuesHandler = defineHandler({ response: z.array(VenueSchema) })
