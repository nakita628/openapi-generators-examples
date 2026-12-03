import { Type, type Static } from 'typebox'

export const AdvancedGameStatSchema = Type.Object(
  {
    defense: Type.Optional(
      Type.Object({
        drives: Type.Optional(Type.Integer()),
        explosiveness: Type.Optional(Type.Number()),
        lineYards: Type.Optional(Type.Number()),
        lineYardsTotal: Type.Optional(Type.Number()),
        openFieldYards: Type.Optional(Type.Number()),
        openFieldYardsTotal: Type.Optional(Type.Integer()),
        passingDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        passingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        plays: Type.Optional(Type.Integer()),
        powerSuccess: Type.Optional(Type.Number()),
        ppa: Type.Optional(Type.Number()),
        rushingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        secondLevelYards: Type.Optional(Type.Number()),
        secondLevelYardsTotal: Type.Optional(Type.Integer()),
        standardDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        stuffRate: Type.Optional(Type.Number()),
        successRate: Type.Optional(Type.Number()),
        totalPPA: Type.Optional(Type.Number()),
      }),
    ),
    gameId: Type.Optional(Type.Integer()),
    offense: Type.Optional(
      Type.Object({
        drives: Type.Optional(Type.Integer()),
        explosiveness: Type.Optional(Type.Number()),
        lineYards: Type.Optional(Type.Number()),
        lineYardsTotal: Type.Optional(Type.Number()),
        openFieldYards: Type.Optional(Type.Number()),
        openFieldYardsTotal: Type.Optional(Type.Integer()),
        passingDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        passingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        plays: Type.Optional(Type.Integer()),
        powerSuccess: Type.Optional(Type.Number()),
        ppa: Type.Optional(Type.Number()),
        rushingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        secondLevelYards: Type.Optional(Type.Number()),
        secondLevelYardsTotal: Type.Optional(Type.Integer()),
        standardDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        stuffRate: Type.Optional(Type.Number()),
        successRate: Type.Optional(Type.Number()),
        totalPPA: Type.Optional(Type.Number()),
      }),
    ),
    opponent: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'AdvancedGameStat' },
)

export type AdvancedGameStat = Static<typeof AdvancedGameStatSchema>

export const AdvancedSeasonStatSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    defense: Type.Optional(
      Type.Object({
        drives: Type.Optional(Type.Integer()),
        explosiveness: Type.Optional(Type.Number()),
        fieldPosition: Type.Optional(
          Type.Object({
            averagePredictedPoints: Type.Optional(Type.Number()),
            averageStart: Type.Optional(Type.Number()),
          }),
        ),
        havoc: Type.Optional(
          Type.Object({
            db: Type.Optional(Type.Number()),
            frontSeven: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Number()),
          }),
        ),
        lineYards: Type.Optional(Type.Number()),
        lineYardsTotal: Type.Optional(Type.Number()),
        openFieldYards: Type.Optional(Type.Number()),
        openFieldYardsTotal: Type.Optional(Type.Integer()),
        passingDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        passingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        plays: Type.Optional(Type.Integer()),
        pointsPerOpportunity: Type.Optional(Type.Number()),
        powerSuccess: Type.Optional(Type.Number()),
        ppa: Type.Optional(Type.Number()),
        rushingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        secondLevelYards: Type.Optional(Type.Number()),
        secondLevelYardsTotal: Type.Optional(Type.Integer()),
        standardDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        stuffRate: Type.Optional(Type.Number()),
        successRate: Type.Optional(Type.Number()),
        totalOpportunies: Type.Optional(Type.Integer()),
        totalPPA: Type.Optional(Type.Number()),
      }),
    ),
    offense: Type.Optional(
      Type.Object({
        drives: Type.Optional(Type.Integer()),
        explosiveness: Type.Optional(Type.Number()),
        fieldPosition: Type.Optional(
          Type.Object({
            averagePredictedPoints: Type.Optional(Type.Number()),
            averageStart: Type.Optional(Type.Number()),
          }),
        ),
        havoc: Type.Optional(
          Type.Object({
            db: Type.Optional(Type.Number()),
            frontSeven: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Number()),
          }),
        ),
        lineYards: Type.Optional(Type.Number()),
        lineYardsTotal: Type.Optional(Type.Number()),
        openFieldYards: Type.Optional(Type.Number()),
        openFieldYardsTotal: Type.Optional(Type.Integer()),
        passingDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        passingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        plays: Type.Optional(Type.Integer()),
        pointsPerOpportunity: Type.Optional(Type.Number()),
        powerSuccess: Type.Optional(Type.Number()),
        ppa: Type.Optional(Type.Number()),
        rushingPlays: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
            totalPPA: Type.Optional(Type.Number()),
          }),
        ),
        secondLevelYards: Type.Optional(Type.Number()),
        secondLevelYardsTotal: Type.Optional(Type.Integer()),
        standardDowns: Type.Optional(
          Type.Object({
            explosiveness: Type.Optional(Type.Number()),
            ppa: Type.Optional(Type.Number()),
            rate: Type.Optional(Type.Number()),
            successRate: Type.Optional(Type.Number()),
          }),
        ),
        stuffRate: Type.Optional(Type.Number()),
        successRate: Type.Optional(Type.Number()),
        totalOpportunies: Type.Optional(Type.Integer()),
        totalPPA: Type.Optional(Type.Number()),
      }),
    ),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
  },
  { ref: 'AdvancedSeasonStat' },
)

export type AdvancedSeasonStat = Static<typeof AdvancedSeasonStatSchema>

export const BoxScoreSchema = Type.Object(
  {
    players: Type.Optional(
      Type.Object({
        ppa: Type.Optional(
          Type.Array(
            Type.Object({
              average: Type.Optional(
                Type.Object({
                  passing: Type.Optional(Type.Number()),
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  rushing: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              cumulative: Type.Optional(
                Type.Object({
                  passing: Type.Optional(Type.Number()),
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  rushing: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              player: Type.Optional(Type.String()),
              position: Type.Optional(Type.String()),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
        usage: Type.Optional(
          Type.Array(
            Type.Object({
              passing: Type.Optional(Type.Number()),
              player: Type.Optional(Type.String()),
              position: Type.Optional(Type.String()),
              quarter1: Type.Optional(Type.Number()),
              quarter2: Type.Optional(Type.Number()),
              quarter3: Type.Optional(Type.Number()),
              quarter4: Type.Optional(Type.Number()),
              rushing: Type.Optional(Type.Number()),
              team: Type.Optional(Type.String()),
              total: Type.Optional(Type.Number()),
            }),
          ),
        ),
      }),
    ),
    teams: Type.Optional(
      Type.Object({
        cumulativePpa: Type.Optional(
          Type.Array(
            Type.Object({
              overall: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              passing: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              plays: Type.Optional(Type.Number()),
              rushing: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
        explosiveness: Type.Optional(
          Type.Array(
            Type.Object({
              overall: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
        fieldPosition: Type.Optional(
          Type.Array(
            Type.Object({
              averageStart: Type.Optional(Type.Number()),
              averageStartingPredictedPoints: Type.Optional(Type.Number()),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
        havoc: Type.Optional(
          Type.Array(
            Type.Object({
              db: Type.Optional(Type.Number()),
              frontSeven: Type.Optional(Type.Number()),
              team: Type.Optional(Type.String()),
              total: Type.Optional(Type.Number()),
            }),
          ),
        ),
        ppa: Type.Optional(
          Type.Array(
            Type.Object({
              overall: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              passing: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              plays: Type.Optional(Type.Number()),
              rushing: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
        rushing: Type.Optional(
          Type.Array(
            Type.Object({
              lineYards: Type.Optional(Type.Number()),
              lineYardsAverage: Type.Optional(Type.Number()),
              openFieldYards: Type.Optional(Type.Integer()),
              openFieldYardsAverage: Type.Optional(Type.Number()),
              powerSuccess: Type.Optional(Type.Number()),
              secondLevelYards: Type.Optional(Type.Integer()),
              secondLevelYardsAverage: Type.Optional(Type.Number()),
              stuffRate: Type.Optional(Type.Number()),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
        scoringOpportunities: Type.Optional(
          Type.Array(
            Type.Object({
              opportunities: Type.Optional(Type.Integer()),
              points: Type.Optional(Type.Integer()),
              pointsPerOpportunity: Type.Optional(Type.Number()),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
        successRates: Type.Optional(
          Type.Array(
            Type.Object({
              overall: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              passingDowns: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              standardDowns: Type.Optional(
                Type.Object({
                  quarter1: Type.Optional(Type.Number()),
                  quarter2: Type.Optional(Type.Number()),
                  quarter3: Type.Optional(Type.Number()),
                  quarter4: Type.Optional(Type.Number()),
                  total: Type.Optional(Type.Number()),
                }),
              ),
              team: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'BoxScore' },
)

export type BoxScore = Static<typeof BoxScoreSchema>

export const CoachSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String()),
    hire_date: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    seasons: Type.Optional(
      Type.Array(
        Type.Object({
          games: Type.Optional(Type.Integer()),
          losses: Type.Optional(Type.Integer()),
          postseason_rank: Type.Optional(
            Type.Integer({ description: 'Final ranking in the AP poll' }),
          ),
          preseason_rank: Type.Optional(
            Type.Integer({ description: 'Rank in the AP preseason poll' }),
          ),
          school: Type.Optional(Type.String()),
          sp_defense: Type.Optional(Type.Number({ description: 'Final SP+ defensive rating' })),
          sp_offense: Type.Optional(Type.Number({ description: 'Final SP+ offensive rating' })),
          sp_overall: Type.Optional(Type.Number({ description: 'Final overall SP+ rating' })),
          srs: Type.Optional(Type.Number({ description: 'Final SRS rankings' })),
          ties: Type.Optional(Type.Integer()),
          wins: Type.Optional(Type.Integer()),
          year: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'Coach' },
)

export type Coach = Static<typeof CoachSchema>

export const ConferenceSchema = Type.Object(
  {
    abbreviation: Type.Optional(Type.String()),
    classification: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    short_name: Type.Optional(Type.String()),
  },
  { ref: 'Conference' },
)

export type Conference = Static<typeof ConferenceSchema>

export const ConferenceSPRatingSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    defense: Type.Optional(
      Type.Object({
        explosiveness: Type.Optional(Type.Number()),
        havoc: Type.Optional(
          Type.Object({
            db: Type.Optional(Type.Number()),
            frontSeven: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Number()),
          }),
        ),
        pasing: Type.Optional(Type.Number()),
        passingDowns: Type.Optional(Type.Number()),
        rating: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        standardDowns: Type.Optional(Type.Number()),
        success: Type.Optional(Type.Number()),
      }),
    ),
    offense: Type.Optional(
      Type.Object({
        explosiveness: Type.Optional(Type.Number()),
        pace: Type.Optional(Type.Number()),
        passing: Type.Optional(Type.Number()),
        passingDowns: Type.Optional(Type.Number()),
        rating: Type.Optional(Type.Number()),
        runRate: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        standardDowns: Type.Optional(Type.Number()),
        success: Type.Optional(Type.Number()),
      }),
    ),
    rating: Type.Optional(Type.Number()),
    secondOrderWins: Type.Optional(Type.Number()),
    sos: Type.Optional(Type.Number()),
    specialTeams: Type.Optional(Type.Object({ rating: Type.Optional(Type.Number()) })),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'ConferenceSPRating' },
)

export type ConferenceSPRating = Static<typeof ConferenceSPRatingSchema>

export const DraftPickSchema = Type.Object(
  {
    collegeAthleteId: Type.Optional(Type.Integer()),
    collegeConference: Type.Optional(Type.String()),
    collegeId: Type.Optional(Type.Integer()),
    collegeTeam: Type.Optional(Type.String()),
    height: Type.Optional(Type.Integer()),
    hometownInfo: Type.Optional(
      Type.Object({
        city: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        countryFips: Type.Optional(Type.Integer()),
        latitude: Type.Optional(Type.Number()),
        longitude: Type.Optional(Type.Number()),
        state: Type.Optional(Type.String()),
      }),
    ),
    name: Type.Optional(Type.String()),
    nflAthleteId: Type.Optional(Type.Integer()),
    nflTeam: Type.Optional(Type.String()),
    overall: Type.Optional(Type.Integer()),
    pick: Type.Optional(Type.Integer()),
    position: Type.Optional(Type.String()),
    preDraftGrade: Type.Optional(Type.Integer()),
    preDraftPositionRanking: Type.Optional(Type.Integer()),
    preDraftRanking: Type.Optional(Type.Integer()),
    round: Type.Optional(Type.Integer()),
    weight: Type.Optional(Type.Integer()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'DraftPick' },
)

export type DraftPick = Static<typeof DraftPickSchema>

export const DraftPositionSchema = Type.Object(
  { abbreviation: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'DraftPosition' },
)

export type DraftPosition = Static<typeof DraftPositionSchema>

export const DraftTeamSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    logo: Type.Optional(Type.String()),
    nickname: Type.Optional(Type.String()),
  },
  { ref: 'DraftTeam' },
)

export type DraftTeam = Static<typeof DraftTeamSchema>

export const DriveSchema = Type.Object(
  {
    defense: Type.Optional(Type.String()),
    defense_conference: Type.Optional(Type.String()),
    drive_number: Type.Optional(Type.Integer()),
    drive_result: Type.Optional(Type.String()),
    end_defense_score: Type.Optional(Type.Integer()),
    end_offense_score: Type.Optional(Type.Integer()),
    end_period: Type.Optional(Type.Integer()),
    end_time: Type.Optional(
      Type.Object({
        minutes: Type.Optional(Type.Integer()),
        seconds: Type.Optional(Type.Integer()),
      }),
    ),
    end_yardline: Type.Optional(Type.Integer()),
    end_yards_to_goal: Type.Optional(Type.Integer()),
    game_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    is_home_offense: Type.Optional(Type.Boolean()),
    offense: Type.Optional(Type.String()),
    offense_conference: Type.Optional(Type.String()),
    plays: Type.Optional(Type.Integer()),
    scoring: Type.Optional(Type.Boolean()),
    start_defense_score: Type.Optional(Type.Integer()),
    start_offense_score: Type.Optional(Type.Integer()),
    start_period: Type.Optional(Type.Integer()),
    start_time: Type.Optional(
      Type.Object({
        minutes: Type.Optional(Type.Integer()),
        seconds: Type.Optional(Type.Integer()),
      }),
    ),
    start_yardline: Type.Optional(Type.Integer()),
    start_yards_to_goal: Type.Optional(Type.Integer()),
    yards: Type.Optional(Type.Integer()),
  },
  { ref: 'Drive' },
)

export type Drive = Static<typeof DriveSchema>

export const GameSchema = Type.Object(
  {
    attendance: Type.Optional(Type.Integer()),
    away_conference: Type.Optional(Type.String()),
    away_division: Type.Optional(Type.String()),
    away_id: Type.Optional(Type.Integer()),
    away_line_scores: Type.Optional(Type.Array(Type.Integer())),
    away_points: Type.Optional(Type.Integer()),
    away_post_win_prob: Type.Optional(Type.Number()),
    away_postgame_elo: Type.Optional(Type.Integer()),
    away_pregame_elo: Type.Optional(Type.Integer()),
    away_team: Type.Optional(Type.String()),
    completed: Type.Optional(Type.Boolean()),
    conference_game: Type.Optional(Type.Boolean()),
    excitement_index: Type.Optional(Type.Number()),
    highlights: Type.Optional(Type.String()),
    home_conference: Type.Optional(Type.String()),
    home_division: Type.Optional(Type.String()),
    home_id: Type.Optional(Type.Integer()),
    home_line_scores: Type.Optional(Type.Array(Type.Integer())),
    home_points: Type.Optional(Type.Integer()),
    home_post_win_prob: Type.Optional(Type.Number()),
    home_postgame_elo: Type.Optional(Type.Integer()),
    home_pregame_elo: Type.Optional(Type.Integer()),
    home_team: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    neutral_site: Type.Optional(Type.Boolean()),
    notes: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    season_type: Type.Optional(Type.String()),
    start_date: Type.Optional(Type.String()),
    start_time_tbd: Type.Optional(Type.Boolean()),
    venue: Type.Optional(Type.String()),
    venue_id: Type.Optional(Type.Integer()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const GameLinesSchema = Type.Object(
  {
    awayConference: Type.Optional(Type.String()),
    awayScore: Type.Optional(Type.Integer()),
    awayTeam: Type.Optional(Type.String()),
    homeConference: Type.Optional(Type.String()),
    homeScore: Type.Optional(Type.Integer()),
    homeTeam: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    lines: Type.Optional(
      Type.Array(
        Type.Object({
          awayMoneyline: Type.Optional(Type.Number()),
          formattedSpread: Type.Optional(Type.String()),
          homeMoneyline: Type.Optional(Type.Number()),
          overUnder: Type.Optional(Type.Number()),
          overUnderOpen: Type.Optional(Type.Number()),
          provider: Type.Optional(Type.String()),
          spread: Type.Optional(Type.Number()),
          spreadOpen: Type.Optional(Type.Number()),
        }),
      ),
    ),
    season: Type.Optional(Type.Integer()),
    seasonType: Type.Optional(Type.String()),
    startDate: Type.Optional(Type.String()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'GameLines' },
)

export type GameLines = Static<typeof GameLinesSchema>

export const GameMediaSchema = Type.Object(
  {
    awayConference: Type.Optional(Type.String()),
    awayTeam: Type.Optional(Type.String()),
    homeConference: Type.Optional(Type.String()),
    homeTeam: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    isStartTimeTBD: Type.Optional(Type.Boolean()),
    mediaType: Type.Optional(Type.String()),
    outlet: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    seasonType: Type.Optional(Type.String()),
    startTime: Type.Optional(Type.String()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'GameMedia' },
)

export type GameMedia = Static<typeof GameMediaSchema>

export const GamePPASchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    defense: Type.Optional(
      Type.Object({
        firstDown: Type.Optional(Type.Number()),
        overall: Type.Optional(Type.Number()),
        passing: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        secondDown: Type.Optional(Type.Number()),
        thirdDown: Type.Optional(Type.Number()),
      }),
    ),
    gameId: Type.Optional(Type.Integer()),
    offense: Type.Optional(
      Type.Object({
        firstDown: Type.Optional(Type.Number()),
        overall: Type.Optional(Type.Number()),
        passing: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        secondDown: Type.Optional(Type.Number()),
        thirdDown: Type.Optional(Type.Number()),
      }),
    ),
    opponent: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'GamePPA' },
)

export type GamePPA = Static<typeof GamePPASchema>

export const GameWeatherSchema = Type.Object(
  {
    awayConference: Type.Optional(Type.String()),
    awayTeam: Type.Optional(Type.String()),
    dewPoint: Type.Optional(Type.Number()),
    gameIndoors: Type.Optional(Type.Boolean()),
    homeConference: Type.Optional(Type.String()),
    homeTeam: Type.Optional(Type.String()),
    humidity: Type.Optional(Type.Number()),
    id: Type.Optional(Type.Integer()),
    precipitation: Type.Optional(Type.Number()),
    pressure: Type.Optional(Type.Number()),
    season: Type.Optional(Type.Integer()),
    seasonType: Type.Optional(Type.String()),
    snowfall: Type.Optional(Type.Number()),
    startTime: Type.Optional(Type.String()),
    temperature: Type.Optional(Type.Number()),
    venue: Type.Optional(Type.String()),
    venueId: Type.Optional(Type.Integer()),
    weatherCondition: Type.Optional(Type.String()),
    weatherConditionCode: Type.Optional(Type.Integer()),
    week: Type.Optional(Type.Integer()),
    windDirection: Type.Optional(Type.Number()),
    windSpeed: Type.Optional(Type.Number()),
  },
  { ref: 'GameWeather' },
)

export type GameWeather = Static<typeof GameWeatherSchema>

export const LivePlayByPlaySchema = Type.Object(
  {
    clock: Type.Optional(Type.String()),
    distance: Type.Optional(Type.Integer()),
    down: Type.Optional(Type.Integer()),
    drives: Type.Optional(
      Type.Array(
        Type.Object({
          defense: Type.Optional(Type.String()),
          defenseId: Type.Optional(Type.Integer()),
          duration: Type.Optional(Type.String()),
          endClock: Type.Optional(Type.String()),
          endPeriod: Type.Optional(Type.Integer()),
          endYardsToGoal: Type.Optional(Type.Integer()),
          id: Type.Optional(Type.Integer()),
          offense: Type.Optional(Type.String()),
          offenseId: Type.Optional(Type.Integer()),
          playCount: Type.Optional(Type.Integer()),
          plays: Type.Optional(
            Type.Array(
              Type.Object({
                awayScore: Type.Optional(Type.Integer()),
                clock: Type.Optional(Type.String()),
                distance: Type.Optional(Type.Integer()),
                down: Type.Optional(Type.Integer()),
                downType: Type.Optional(Type.String()),
                epa: Type.Optional(Type.Number()),
                garbageTime: Type.Optional(Type.Boolean()),
                homeScore: Type.Optional(Type.Integer()),
                id: Type.Optional(Type.Integer()),
                period: Type.Optional(Type.Integer()),
                playText: Type.Optional(Type.String()),
                playType: Type.Optional(Type.String()),
                playTypeId: Type.Optional(Type.Integer()),
                rushPass: Type.Optional(Type.String()),
                success: Type.Optional(Type.Boolean()),
                team: Type.Optional(Type.String()),
                teamId: Type.Optional(Type.Integer()),
                wallclock: Type.Optional(Type.String()),
                yardsGained: Type.Optional(Type.Integer()),
                yardsToGoal: Type.Optional(Type.Integer()),
              }),
            ),
          ),
          scoringOpportunity: Type.Optional(Type.Boolean()),
          startClock: Type.Optional(Type.String()),
          startPeriod: Type.Optional(Type.Integer()),
          startYardsToGoal: Type.Optional(Type.Integer()),
          yards: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    id: Type.Optional(Type.Integer()),
    period: Type.Optional(Type.Integer()),
    possession: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    teams: Type.Optional(
      Type.Array(
        Type.Object({
          drives: Type.Optional(Type.Integer()),
          epaPerPass: Type.Optional(Type.Number()),
          epaPerPlay: Type.Optional(Type.Number()),
          epaPerRush: Type.Optional(Type.Number()),
          explosiveness: Type.Optional(Type.Number()),
          homeAway: Type.Optional(Type.String()),
          lineYards: Type.Optional(Type.Integer()),
          lineYardsPerRush: Type.Optional(Type.Number()),
          openFieldYards: Type.Optional(Type.Integer()),
          openFieldYardsPerRush: Type.Optional(Type.Number()),
          passingDownSuccessRate: Type.Optional(Type.Number()),
          passingEpa: Type.Optional(Type.Number()),
          plays: Type.Optional(Type.Integer()),
          points: Type.Optional(Type.Integer()),
          pointsPerOpportunity: Type.Optional(Type.Number()),
          rushingEpa: Type.Optional(Type.Number()),
          scoringOpportunities: Type.Optional(Type.Integer()),
          secondLevelYards: Type.Optional(Type.Integer()),
          secondLevelYardsPerRush: Type.Optional(Type.Number()),
          standardDownSuccessRate: Type.Optional(Type.Number()),
          successRate: Type.Optional(Type.Number()),
          team: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.Integer()),
          totalEpa: Type.Optional(Type.Number()),
        }),
      ),
    ),
    yardsToGoal: Type.Optional(Type.Integer()),
  },
  { ref: 'LivePlayByPlay' },
)

export type LivePlayByPlay = Static<typeof LivePlayByPlaySchema>

export const PlaySchema = Type.Object(
  {
    away: Type.Optional(Type.String()),
    clock: Type.Optional(
      Type.Object({
        minutes: Type.Optional(Type.Integer()),
        seconds: Type.Optional(Type.Integer()),
      }),
    ),
    defense: Type.Optional(Type.String()),
    defense_conference: Type.Optional(Type.String()),
    defense_score: Type.Optional(Type.Integer()),
    defense_timeouts: Type.Optional(Type.Integer()),
    distance: Type.Optional(Type.Integer()),
    down: Type.Optional(Type.Integer()),
    drive_id: Type.Optional(Type.Integer()),
    drive_number: Type.Optional(Type.Integer()),
    game_id: Type.Optional(Type.Integer()),
    home: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    offense: Type.Optional(Type.String()),
    offense_conference: Type.Optional(Type.String()),
    offense_score: Type.Optional(Type.Integer()),
    offense_timeouts: Type.Optional(Type.Integer()),
    period: Type.Optional(Type.Integer()),
    play_number: Type.Optional(Type.Integer()),
    play_text: Type.Optional(Type.String()),
    play_type: Type.Optional(Type.String()),
    ppa: Type.Optional(Type.Number()),
    scoring: Type.Optional(Type.Boolean()),
    wallclock: Type.Optional(Type.String()),
    yard_line: Type.Optional(Type.Integer()),
    yards_gained: Type.Optional(Type.Integer()),
    yards_to_goal: Type.Optional(Type.Integer()),
  },
  { ref: 'Play' },
)

export type Play = Static<typeof PlaySchema>

export const PlayStatSchema = Type.Object(
  {
    athleteId: Type.Optional(Type.Integer()),
    athleteName: Type.Optional(Type.String()),
    clock: Type.Optional(
      Type.Object({
        minutes: Type.Optional(Type.Integer()),
        seconds: Type.Optional(Type.Integer()),
      }),
    ),
    conference: Type.Optional(Type.String()),
    distance: Type.Optional(Type.Integer()),
    down: Type.Optional(Type.Integer()),
    driveId: Type.Optional(Type.Integer()),
    gameId: Type.Optional(Type.Integer()),
    opponent: Type.Optional(Type.String()),
    opponentScore: Type.Optional(Type.Integer()),
    period: Type.Optional(Type.Integer()),
    playId: Type.Optional(Type.Integer()),
    season: Type.Optional(Type.Integer()),
    stat: Type.Optional(Type.Integer()),
    statType: Type.Optional(Type.String()),
    team: Type.Optional(Type.String()),
    teamScore: Type.Optional(Type.Integer()),
    week: Type.Optional(Type.Integer()),
    yardsToGoal: Type.Optional(Type.Integer()),
  },
  { ref: 'PlayStat' },
)

export type PlayStat = Static<typeof PlayStatSchema>

export const PlayStatTypeSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'PlayStatType' },
)

export type PlayStatType = Static<typeof PlayStatTypeSchema>

export const PlayTypeSchema = Type.Object(
  {
    abbreviation: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'PlayType' },
)

export type PlayType = Static<typeof PlayTypeSchema>

export const PlayWPSchema = Type.Object(
  {
    away: Type.Optional(Type.String()),
    awayId: Type.Optional(Type.Integer()),
    awayScore: Type.Optional(Type.Integer()),
    distance: Type.Optional(Type.Integer()),
    down: Type.Optional(Type.Integer()),
    gamesId: Type.Optional(Type.Integer()),
    home: Type.Optional(Type.String()),
    homeBall: Type.Optional(Type.Boolean()),
    homeId: Type.Optional(Type.Integer()),
    homeScore: Type.Optional(Type.Integer()),
    homeWinProb: Type.Optional(Type.Number()),
    playId: Type.Optional(Type.Integer()),
    playNumber: Type.Optional(Type.Integer()),
    playText: Type.Optional(Type.String()),
    spread: Type.Optional(Type.Number()),
    timeRemaining: Type.Optional(Type.Integer()),
    yardLine: Type.Optional(Type.Integer()),
  },
  { ref: 'PlayWP' },
)

export type PlayWP = Static<typeof PlayWPSchema>

export const PlayerSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String()),
    height: Type.Optional(Type.Integer()),
    home_city: Type.Optional(Type.String()),
    home_country: Type.Optional(Type.String()),
    home_county_fips: Type.Optional(Type.String()),
    home_latitude: Type.Optional(Type.Number()),
    home_longitude: Type.Optional(Type.Number()),
    home_state: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    jersey: Type.Optional(Type.Integer()),
    last_name: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    recruit_ids: Type.Optional(Type.Array(Type.Integer())),
    team: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Integer()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'Player' },
)

export type Player = Static<typeof PlayerSchema>

export const PlayerGameSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    teams: Type.Optional(
      Type.Array(
        Type.Object({
          categories: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String()),
                types: Type.Optional(
                  Type.Array(
                    Type.Object({
                      athletes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(Type.Integer()),
                            name: Type.Optional(Type.String()),
                            stat: Type.Optional(Type.String()),
                          }),
                        ),
                      ),
                      name: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              }),
            ),
          ),
          homeAway: Type.Optional(Type.Boolean()),
          points: Type.Optional(Type.Integer()),
          school: Type.Optional(
            Type.Object({
              conference: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'PlayerGame' },
)

export type PlayerGame = Static<typeof PlayerGameSchema>

export const PlayerGamePPASchema = Type.Object(
  {
    averagePPA: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.Number()),
        pass: Type.Optional(Type.Number()),
        rush: Type.Optional(Type.Number()),
      }),
    ),
    name: Type.Optional(Type.String()),
    opponent: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'PlayerGamePPA' },
)

export type PlayerGamePPA = Static<typeof PlayerGamePPASchema>

export const PlayerSearchResultSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    height: Type.Optional(Type.Integer()),
    hometown: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    jersey: Type.Optional(Type.Integer()),
    lastName: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    team: Type.Optional(Type.String()),
    teamColor: Type.Optional(Type.String()),
    teamColorSecondary: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Integer()),
  },
  { ref: 'PlayerSearchResult' },
)

export type PlayerSearchResult = Static<typeof PlayerSearchResultSchema>

export const PlayerSeasonPPASchema = Type.Object(
  {
    averagePPA: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.Number()),
        firstDown: Type.Optional(Type.Number()),
        pass: Type.Optional(Type.Number()),
        passingDowns: Type.Optional(Type.Number()),
        rush: Type.Optional(Type.Number()),
        secondDown: Type.Optional(Type.Number()),
        standardDowns: Type.Optional(Type.Number()),
        thirdDown: Type.Optional(Type.Number()),
      }),
    ),
    conference: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
    totalPPA: Type.Optional(
      Type.Object({
        all: Type.Optional(Type.Number()),
        firstDown: Type.Optional(Type.Number()),
        pass: Type.Optional(Type.Number()),
        passingDowns: Type.Optional(Type.Number()),
        rush: Type.Optional(Type.Number()),
        secondDown: Type.Optional(Type.Number()),
        standardDowns: Type.Optional(Type.Number()),
        thirdDown: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'PlayerSeasonPPA' },
)

export type PlayerSeasonPPA = Static<typeof PlayerSeasonPPASchema>

export const PlayerSeasonStatSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    conference: Type.Optional(Type.String()),
    player: Type.Optional(Type.String()),
    playerId: Type.Optional(Type.Integer()),
    season: Type.Optional(Type.Integer()),
    stat: Type.Optional(Type.Number()),
    statType: Type.Optional(Type.String()),
    team: Type.Optional(Type.String()),
  },
  { ref: 'PlayerSeasonStat' },
)

export type PlayerSeasonStat = Static<typeof PlayerSeasonStatSchema>

export const PlayerUsageSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
    usage: Type.Optional(
      Type.Object({
        firstDown: Type.Optional(Type.Number()),
        overall: Type.Optional(Type.Number()),
        pass: Type.Optional(Type.Number()),
        passingDowns: Type.Optional(Type.Number()),
        rush: Type.Optional(Type.Number()),
        secondDown: Type.Optional(Type.Number()),
        standardDowns: Type.Optional(Type.Number()),
        thirdDown: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'PlayerUsage' },
)

export type PlayerUsage = Static<typeof PlayerUsageSchema>

export const PortalPlayerSchema = Type.Object(
  {
    destination: Type.Optional(Type.String()),
    eligibility: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    rating: Type.Optional(Type.Number()),
    season: Type.Optional(Type.Integer()),
    stars: Type.Optional(Type.Integer()),
    transferDate: Type.Optional(Type.String()),
  },
  { ref: 'PortalPlayer' },
)

export type PortalPlayer = Static<typeof PortalPlayerSchema>

export const PositionGroupRecruitingRatingSchema = Type.Object(
  {
    averageRating: Type.Optional(Type.Number()),
    averageStars: Type.Optional(Type.Number()),
    commits: Type.Optional(Type.Number()),
    conference: Type.Optional(Type.String()),
    positionGroup: Type.Optional(Type.String()),
    team: Type.Optional(Type.String()),
    totalRating: Type.Optional(Type.Number()),
  },
  { ref: 'PositionGroupRecruitingRating' },
)

export type PositionGroupRecruitingRating = Static<typeof PositionGroupRecruitingRatingSchema>

export const PredictedPointsSchema = Type.Object(
  { predictedPoints: Type.Optional(Type.Number()), yardLine: Type.Optional(Type.Integer()) },
  { ref: 'PredictedPoints' },
)

export type PredictedPoints = Static<typeof PredictedPointsSchema>

export const PregameWPSchema = Type.Object(
  {
    awayTeam: Type.Optional(Type.String()),
    gameId: Type.Optional(Type.Integer()),
    homeTeam: Type.Optional(Type.String()),
    homeWinProb: Type.Optional(Type.Number()),
    season: Type.Optional(Type.Integer()),
    seasonType: Type.Optional(Type.String()),
    spread: Type.Optional(Type.Number()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'PregameWP' },
)

export type PregameWP = Static<typeof PregameWPSchema>

export const RankingWeekSchema = Type.Object(
  {
    polls: Type.Optional(
      Type.Array(
        Type.Object({
          poll: Type.Optional(Type.String()),
          ranks: Type.Optional(
            Type.Array(
              Type.Object({
                conference: Type.Optional(Type.String()),
                firstPlaceVotes: Type.Optional(Type.Integer()),
                points: Type.Optional(Type.Integer()),
                rank: Type.Optional(Type.Integer()),
                school: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ),
    ),
    season: Type.Optional(Type.Integer()),
    seasonType: Type.Optional(Type.String()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'RankingWeek' },
)

export type RankingWeek = Static<typeof RankingWeekSchema>

export const RecruitSchema = Type.Object(
  {
    athleteId: Type.Optional(Type.Integer()),
    city: Type.Optional(Type.String()),
    committedTo: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    height: Type.Optional(Type.Number()),
    hometownInfo: Type.Optional(
      Type.Object({
        countyFips: Type.Optional(Type.String()),
        latitude: Type.Optional(Type.Number()),
        longitude: Type.Optional(Type.Number()),
      }),
    ),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    position: Type.Optional(Type.String()),
    ranking: Type.Optional(Type.Integer()),
    rating: Type.Optional(Type.Number()),
    recruitType: Type.Optional(Type.String()),
    school: Type.Optional(Type.String()),
    stars: Type.Optional(Type.Integer()),
    stateProvince: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Integer()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'Recruit' },
)

export type Recruit = Static<typeof RecruitSchema>

export const ReturningProductionSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    passingUsage: Type.Optional(Type.Number()),
    percentPPA: Type.Optional(Type.Number()),
    percentPassingPPA: Type.Optional(Type.Number()),
    percentReceivingPPA: Type.Optional(Type.Number()),
    percentRushingPPA: Type.Optional(Type.Number()),
    receivingUsage: Type.Optional(Type.Number()),
    rushingUsage: Type.Optional(Type.Number()),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
    totalPPA: Type.Optional(Type.Number()),
    totalPassingPPA: Type.Optional(Type.Number()),
    totalReceivingPPA: Type.Optional(Type.Number()),
    totalRushingPPA: Type.Optional(Type.Number()),
    usage: Type.Optional(Type.Number()),
  },
  { ref: 'ReturningProduction' },
)

export type ReturningProduction = Static<typeof ReturningProductionSchema>

export const ScoreboardGameSchema = Type.Object(
  {
    awayTeam: Type.Optional(
      Type.Object({
        classification: Type.Optional(Type.String()),
        conference: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.String()),
        points: Type.Optional(Type.Integer()),
      }),
    ),
    betting: Type.Optional(
      Type.Object({
        awayMoneyline: Type.Optional(Type.Integer()),
        homeMoneyline: Type.Optional(Type.Integer()),
        overUnder: Type.Optional(Type.Number()),
        spread: Type.Optional(Type.Number()),
      }),
    ),
    clock: Type.Optional(Type.String()),
    conferenceGame: Type.Optional(Type.Boolean()),
    homeTeam: Type.Optional(
      Type.Object({
        classification: Type.Optional(Type.String()),
        conference: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.String()),
        points: Type.Optional(Type.Integer()),
      }),
    ),
    id: Type.Optional(Type.Integer()),
    neutralSite: Type.Optional(Type.Boolean()),
    period: Type.Optional(Type.Integer()),
    possession: Type.Optional(Type.String()),
    situation: Type.Optional(Type.String()),
    startDate: Type.Optional(Type.String()),
    startTimeTBD: Type.Optional(Type.Boolean()),
    status: Type.Optional(Type.String()),
    tv: Type.Optional(Type.String()),
    venue: Type.Optional(
      Type.Object({
        city: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
      }),
    ),
    weather: Type.Optional(
      Type.Object({
        description: Type.Optional(Type.String()),
        temperature: Type.Optional(Type.Number()),
        windDirection: Type.Optional(Type.Number()),
        windSpeed: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'ScoreboardGame' },
)

export type ScoreboardGame = Static<typeof ScoreboardGameSchema>

export const TeamSchema = Type.Object(
  {
    abbreviation: Type.Optional(Type.String()),
    alt_color: Type.Optional(Type.String()),
    alt_name_1: Type.Optional(Type.String()),
    alt_name_2: Type.Optional(Type.String()),
    alt_name_3: Type.Optional(Type.String()),
    classification: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    conference: Type.Optional(Type.String()),
    division: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    location: Type.Optional(
      Type.Object({
        capacity: Type.Optional(Type.Number()),
        city: Type.Optional(Type.String()),
        country_code: Type.Optional(Type.String()),
        dome: Type.Optional(Type.Boolean()),
        elevation: Type.Optional(Type.Number()),
        grass: Type.Optional(Type.Boolean()),
        latitude: Type.Optional(Type.Number()),
        longitude: Type.Optional(Type.Number()),
        name: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        timezone: Type.Optional(Type.String()),
        venue_id: Type.Optional(Type.Integer()),
        year_constructed: Type.Optional(Type.Number()),
        zip: Type.Optional(Type.String()),
      }),
    ),
    logos: Type.Optional(Type.Array(Type.String())),
    mascot: Type.Optional(Type.String()),
    school: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const TeamEloRatingSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    elo: Type.Optional(Type.Number()),
    team: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamEloRating' },
)

export type TeamEloRating = Static<typeof TeamEloRatingSchema>

export const TeamGameSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    teams: Type.Optional(
      Type.Array(
        Type.Object({
          conference: Type.Optional(Type.String()),
          homeAway: Type.Optional(Type.String()),
          points: Type.Optional(Type.Integer()),
          school: Type.Optional(Type.String()),
          stats: Type.Optional(
            Type.Array(
              Type.Object({
                category: Type.Optional(Type.String()),
                stat: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ),
    ),
  },
  { ref: 'TeamGame' },
)

export type TeamGame = Static<typeof TeamGameSchema>

export const TeamMatchupSchema = Type.Object(
  {
    endYear: Type.Optional(Type.Integer()),
    games: Type.Optional(
      Type.Array(
        Type.Object({
          awayScore: Type.Optional(Type.Integer()),
          awayTeam: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          homeScore: Type.Optional(Type.Integer()),
          homeTeam: Type.Optional(Type.String()),
          neutralSite: Type.Optional(Type.Boolean()),
          season: Type.Optional(Type.Integer()),
          season_type: Type.Optional(Type.String()),
          venue: Type.Optional(Type.String()),
          week: Type.Optional(Type.Integer()),
          winner: Type.Optional(Type.String()),
        }),
      ),
    ),
    startYear: Type.Optional(Type.Integer()),
    team1: Type.Optional(Type.String()),
    team1Wins: Type.Optional(Type.Integer()),
    team2: Type.Optional(Type.String()),
    team2Wins: Type.Optional(Type.Integer()),
    ties: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamMatchup' },
)

export type TeamMatchup = Static<typeof TeamMatchupSchema>

export const TeamPPASchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    defense: Type.Optional(
      Type.Object({
        cumulative: Type.Optional(
          Type.Object({
            passing: Type.Optional(Type.Number()),
            rushing: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Number()),
          }),
        ),
        firstDown: Type.Optional(Type.Number()),
        overall: Type.Optional(Type.Number()),
        passing: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        secondDown: Type.Optional(Type.Number()),
        thirdDown: Type.Optional(Type.Number()),
      }),
    ),
    offense: Type.Optional(
      Type.Object({
        cumulative: Type.Optional(
          Type.Object({
            passing: Type.Optional(Type.Number()),
            rushing: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Number()),
          }),
        ),
        firstDown: Type.Optional(Type.Number()),
        overall: Type.Optional(Type.Number()),
        passing: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        secondDown: Type.Optional(Type.Number()),
        thirdDown: Type.Optional(Type.Number()),
      }),
    ),
    season: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
  },
  { ref: 'TeamPPA' },
)

export type TeamPPA = Static<typeof TeamPPASchema>

export const TeamRecordSchema = Type.Object(
  {
    awayGames: Type.Optional(
      Type.Object({
        games: Type.Optional(Type.Integer()),
        losses: Type.Optional(Type.Integer()),
        ties: Type.Optional(Type.Integer()),
        wins: Type.Optional(Type.Integer()),
      }),
    ),
    conference: Type.Optional(Type.String()),
    conferenceGames: Type.Optional(
      Type.Object({
        games: Type.Optional(Type.Integer()),
        losses: Type.Optional(Type.Integer()),
        ties: Type.Optional(Type.Integer()),
        wins: Type.Optional(Type.Integer()),
      }),
    ),
    division: Type.Optional(Type.String()),
    expectedWins: Type.Optional(Type.Number()),
    homeGames: Type.Optional(
      Type.Object({
        games: Type.Optional(Type.Integer()),
        losses: Type.Optional(Type.Integer()),
        ties: Type.Optional(Type.Integer()),
        wins: Type.Optional(Type.Integer()),
      }),
    ),
    team: Type.Optional(Type.String()),
    total: Type.Optional(
      Type.Object({
        games: Type.Optional(Type.Integer()),
        losses: Type.Optional(Type.Integer()),
        ties: Type.Optional(Type.Integer()),
        wins: Type.Optional(Type.Integer()),
      }),
    ),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamRecord' },
)

export type TeamRecord = Static<typeof TeamRecordSchema>

export const TeamRecruitingRankSchema = Type.Object(
  {
    points: Type.Optional(Type.Number()),
    rank: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamRecruitingRank' },
)

export type TeamRecruitingRank = Static<typeof TeamRecruitingRankSchema>

export const TeamSPRatingSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    defense: Type.Optional(
      Type.Object({
        explosiveness: Type.Optional(Type.Number()),
        havoc: Type.Optional(
          Type.Object({
            db: Type.Optional(Type.Number()),
            frontSeven: Type.Optional(Type.Number()),
            total: Type.Optional(Type.Number()),
          }),
        ),
        pasing: Type.Optional(Type.Number()),
        passingDowns: Type.Optional(Type.Number()),
        ranking: Type.Optional(Type.Number()),
        rating: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        standardDowns: Type.Optional(Type.Number()),
        success: Type.Optional(Type.Number()),
      }),
    ),
    offense: Type.Optional(
      Type.Object({
        explosiveness: Type.Optional(Type.Number()),
        pace: Type.Optional(Type.Number()),
        passing: Type.Optional(Type.Number()),
        passingDowns: Type.Optional(Type.Number()),
        ranking: Type.Optional(Type.Number()),
        rating: Type.Optional(Type.Number()),
        runRate: Type.Optional(Type.Number()),
        rushing: Type.Optional(Type.Number()),
        standardDowns: Type.Optional(Type.Number()),
        success: Type.Optional(Type.Number()),
      }),
    ),
    ranking: Type.Optional(Type.Number()),
    rating: Type.Optional(Type.Number()),
    secondOrderWins: Type.Optional(Type.Number()),
    sos: Type.Optional(Type.Number()),
    specialTeams: Type.Optional(Type.Object({ rating: Type.Optional(Type.Number()) })),
    team: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamSPRating' },
)

export type TeamSPRating = Static<typeof TeamSPRatingSchema>

export const TeamSRSRatingSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    division: Type.Optional(Type.String()),
    ranking: Type.Optional(Type.Number()),
    rating: Type.Optional(Type.Number()),
    team: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamSRSRating' },
)

export type TeamSRSRating = Static<typeof TeamSRSRatingSchema>

export const TeamSeasonSchema = Type.Object(
  {
    games: Type.Optional(Type.Integer()),
    losses: Type.Optional(Type.Integer()),
    postseason_rank: Type.Optional(Type.Integer({ description: 'Final ranking in the AP poll' })),
    preseason_rank: Type.Optional(Type.Integer({ description: 'Rank in the AP preseason poll' })),
    school: Type.Optional(Type.String()),
    sp_defense: Type.Optional(Type.Number({ description: 'Final SP+ defensive rating' })),
    sp_offense: Type.Optional(Type.Number({ description: 'Final SP+ offensive rating' })),
    sp_overall: Type.Optional(Type.Number({ description: 'Final overall SP+ rating' })),
    srs: Type.Optional(Type.Number({ description: 'Final SRS rankings' })),
    ties: Type.Optional(Type.Integer()),
    wins: Type.Optional(Type.Integer()),
    year: Type.Optional(Type.String()),
  },
  { ref: 'TeamSeason' },
)

export type TeamSeason = Static<typeof TeamSeasonSchema>

export const TeamSeasonStatSchema = Type.Object(
  {
    conference: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    statName: Type.Optional(Type.String()),
    statValue: Type.Optional(Type.Integer()),
    team: Type.Optional(Type.String()),
  },
  { ref: 'TeamSeasonStat' },
)

export type TeamSeasonStat = Static<typeof TeamSeasonStatSchema>

export const TeamTalentSchema = Type.Object(
  {
    school: Type.Optional(Type.String()),
    talent: Type.Optional(Type.Number()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamTalent' },
)

export type TeamTalent = Static<typeof TeamTalentSchema>

export const VenueSchema = Type.Object(
  {
    capacity: Type.Optional(Type.Integer()),
    city: Type.Optional(Type.String()),
    country_code: Type.Optional(Type.String()),
    dome: Type.Optional(Type.Boolean()),
    elevation: Type.Optional(Type.Number()),
    grass: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    location: Type.Optional(
      Type.Object({ x: Type.Optional(Type.Number()), y: Type.Optional(Type.Number()) }),
    ),
    name: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    timezone: Type.Optional(Type.String()),
    year_constructed: Type.Optional(Type.Integer()),
    zip: Type.Optional(Type.String()),
  },
  { ref: 'Venue' },
)

export type Venue = Static<typeof VenueSchema>

export const WeekSchema = Type.Object(
  {
    firstGameStart: Type.Optional(Type.String()),
    lastGameStart: Type.Optional(Type.String()),
    season: Type.Optional(Type.Integer()),
    seasonType: Type.Optional(Type.String()),
    week: Type.Optional(Type.Integer()),
  },
  { ref: 'Week' },
)

export type Week = Static<typeof WeekSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
