import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArenaStatusNameSchema,
  ArenaTournamentFullSchema,
  ArenaTournamentsSchema,
  BroadcastByUserSchema,
  BroadcastPgnPushSchema,
  BroadcastRoundSchema,
  BroadcastTopSchema,
  BroadcastWithLastRoundSchema,
  BroadcastWithRoundsAndFullGroupSchema,
  BulkPairingSchema,
  ChallengeJsonSchema,
  ChallengeOpenJsonSchema,
  CloudEvalSchema,
  CrosstableSchema,
  ExternalEngineRegistrationSchema,
  ExternalEngineSchema,
  ExternalEngineWorkSchema,
  FIDEPlayerRatingsSchema,
  FIDEPlayerSchema,
  FlairSchema,
  GameColorSchema,
  GameJsonSchema,
  GamePgnSchema,
  GameSourceSchema,
  GameStatusSchema,
  LeaderboardSchema,
  LightUserOnlineSchema,
  LightUserSchema,
  OkSchema,
  PatronColorSchema,
  PatronSchema,
  PerfStatSchema,
  PerfTypeSchema,
  PlayerGameChatSchema,
  PuzzleAndGameSchema,
  PuzzleBatchSelectSchema,
  PuzzleBatchSolveResponseSchema,
  PuzzleDashboardSchema,
  PuzzleRaceResultsSchema,
  PuzzleRacerSchema,
  PuzzleReplaySchema,
  PuzzleStormDashboardSchema,
  RatingHistorySchema,
  SimulSchema,
  SpectatorGameChatSchema,
  SpeedSchema,
  StudyImportPgnChaptersSchema,
  SwissStatusSchema,
  SwissTournamentSchema,
  TeamPaginatorJsonSchema,
  TeamRequestWithUserSchema,
  TeamSchema,
  TitleSchema,
  Top10sSchema,
  TvGameSchema,
  UciVariantSchema,
  UserActivitySchema,
  UserExtendedSchema,
  UserNoteSchema,
  UserPreferencesSchema,
  UserSchema,
  VariantKeySchema,
  VariantSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiUsersStatus: t.procedure
    .input(
      type({
        ids: 'string',
        'withSignal?': 'boolean',
        'withGameIds?': 'boolean',
        'withGameMetas?': 'boolean',
      }),
    )
    .output(
      type(
        type({
          id: 'string',
          name: 'string',
          'flair?': FlairSchema,
          'title?': TitleSchema,
          'online?': 'boolean',
          'playing?': 'boolean',
          'streaming?': 'boolean',
          'patron?': PatronSchema,
          'patronColor?': PatronColorSchema,
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPlayer: t.procedure.output(Top10sSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPlayerTopNbPerfType: t.procedure
    .input(
      type({
        nb: 'number.integer >= 1 & number.integer <= 100',
        perfType:
          "'ultraBullet' | 'bullet' | 'blitz' | 'rapid' | 'classical' | 'chess960' | 'crazyhouse' | 'antichess' | 'atomic' | 'horde' | 'kingOfTheHill' | 'racingKings' | 'threeCheck'",
      }),
    )
    .output(LeaderboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(
      type({
        username: 'string',
        'trophies?': 'boolean',
        'profile?': 'boolean',
        'rank?': 'boolean',
        'fideId?': 'boolean',
      }),
    )
    .output(UserExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameRatingHistory: t.procedure
    .input(type({ username: 'string' }))
    .output(RatingHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernamePerfPerf: t.procedure
    .input(type({ username: 'string', perf: PerfTypeSchema }))
    .output(PerfStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameActivity: t.procedure
    .input(type({ username: 'string' }))
    .output(type(UserActivitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDaily: t.procedure.output(PuzzleAndGameSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPuzzleId: t.procedure
    .input(type({ id: 'string' }))
    .output(PuzzleAndGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleNext: t.procedure
    .input(
      type({
        'angle?': 'string',
        'difficulty?': "'easiest' | 'easier' | 'normal' | 'harder' | 'hardest'",
        'color?': "'white' | 'black'",
      }),
    )
    .output(PuzzleAndGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleBatchAngle: t.procedure
    .input(
      type({
        angle: 'string',
        'difficulty?': "'easiest' | 'easier' | 'normal' | 'harder' | 'hardest'",
        'nb?': 'number.integer >= 1 & number.integer <= 50',
        'color?': "'white' | 'black'",
      }),
    )
    .output(PuzzleBatchSelectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPuzzleBatchAngle: t.procedure
    .input(
      type({
        angle: 'string',
        'nb?': 'number.integer >= 0 & number.integer <= 50',
        'solutions?': type(
          type({ 'id?': 'string', 'win?': 'boolean', 'rated?': 'boolean' }),
        ).array(),
      }),
    )
    .output(PuzzleBatchSolveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleActivity: t.procedure
    .input(
      type({
        'max?': 'number.integer >= 1',
        'before?': 'number.integer >= 1356998400070',
        'since?': 'number.integer >= 1356998400070',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleReplayDaysTheme: t.procedure
    .input(type({ days: 'number.integer', theme: 'string' }))
    .output(PuzzleReplaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPuzzleDashboardDays: t.procedure
    .input(type({ days: 'number.integer >= 1' }))
    .output(PuzzleDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStormDashboardUsername: t.procedure
    .input(type({ username: 'string', 'days?': 'number.integer >= 0 & number.integer <= 365' }))
    .output(PuzzleStormDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRacer: t.procedure.output(PuzzleRacerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRacerId: t.procedure
    .input(type({ id: 'string' }))
    .output(PuzzleRaceResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(type({ 'profile?': 'boolean', 'rank?': 'boolean' }))
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccount: t.procedure.output(UserExtendedSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountEmail: t.procedure.output(type({ 'email?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountPreferences: t.procedure
    .output(type({ 'prefs?': UserPreferencesSchema, 'language?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountKid: t.procedure.output(type({ 'kid?': 'boolean' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountKid: t.procedure
    .input(type({ v: 'boolean' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGameGameIdChat: t.procedure
    .input(type({ gameId: 'string' }))
    .output(SpectatorGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameCurrentGame: t.procedure
    .input(
      type({
        username: 'string',
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
        'literate?': 'boolean',
      }),
    )
    .output(type(GamePgnSchema).or(GameJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGamesUserUsername: t.procedure
    .input(
      type({
        username: 'string',
        'since?': 'number.integer >= 1356998400070',
        'until?': 'number.integer >= 1356998400070',
        'max?': 'number.integer >= 1',
        'vs?': 'string',
        'rated?': 'boolean',
        'perfType?': PerfTypeSchema,
        'color?': "'white' | 'black'",
        'analysed?': 'boolean',
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
        'ongoing?': 'boolean',
        'finished?': 'boolean',
        'literate?': 'boolean',
        'lastFen?': 'boolean',
        'withBookmarked?': 'boolean',
        'sort?': "'dateAsc' | 'dateDesc'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGamesExportIds: t.procedure
    .input(
      type({
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
        'literate?': 'boolean',
      }),
    )
    .output(type(GamePgnSchema).or(GameJsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesByUsers: t.procedure
    .input(type({ 'withCurrentGames?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamId: t.procedure
    .input(
      type({
        streamId: type('string').describe(
          'Arbitrary stream ID that you can later use to add game IDs to the stream.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamGamesStreamIdAdd: t.procedure
    .input(
      type({
        streamId: type('string').describe(
          'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
        ),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountPlaying: t.procedure
    .input(type({ 'nb?': 'number.integer >= 1 & number.integer <= 50' }))
    .output(
      type({
        nbMyTurn: type('number.integer').describe('Number of games where it is my turn to play'),
        nowPlaying: type(
          type({
            fullId: 'string',
            gameId: 'string',
            fen: 'string',
            color: GameColorSchema,
            lastMove: 'string',
            source: GameSourceSchema,
            'status?': GameStatusSchema,
            variant: VariantSchema,
            speed: SpeedSchema,
            perf: PerfTypeSchema,
            rated: 'boolean',
            rating: 'number.integer',
            hasMoved: 'boolean',
            opponent: type(
              type(
                type({
                  id: 'string',
                  username: 'string',
                  'rating?': 'number.integer',
                  'ratingDiff?': 'number.integer',
                  '+': 'reject',
                }),
              ).or(type({ id: 'null', username: 'string', '+': 'reject' })),
            ).or(
              type({
                id: 'null',
                username: 'string',
                ai: type('number.integer').describe('AI level, from 1 to 8.'),
                '+': 'reject',
              }),
            ),
            isMyTurn: 'boolean',
            secondsLeft: 'number.integer',
            'tournamentId?': 'string',
            'swissId?': 'string',
            'winner?': GameColorSchema,
            'ratingDiff?': 'number.integer',
          }),
        )
          .array()
          .describe("Games I'm currently playing"),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamGameId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiImport: t.procedure
    .output(
      type({
        'id?': type('string').describe('The game ID'),
        'url?': type('string.url').describe('The game URL'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGamesExportImports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGamesExportBookmarks: t.procedure
    .input(
      type({
        'since?': 'number.integer >= 1356998400070',
        'until?': 'number.integer >= 1356998400070',
        'max?': 'number.integer >= 1',
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
        'literate?': 'boolean',
        'lastFen?': 'boolean',
        'sort?': "'dateAsc' | 'dateDesc'",
      }),
    )
    .output(type(GamePgnSchema).or(GameJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVersion: t.procedure
    .output(
      type({
        server: type({
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the deployed server was built'),
          commit: type('string').describe('Git commit hash of the deployed lila version'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvChannels: t.procedure
    .output(
      type({
        bot: TvGameSchema,
        blitz: TvGameSchema,
        racingKings: TvGameSchema,
        ultraBullet: TvGameSchema,
        bullet: TvGameSchema,
        classical: TvGameSchema,
        threeCheck: TvGameSchema,
        antichess: TvGameSchema,
        computer: TvGameSchema,
        horde: TvGameSchema,
        rapid: TvGameSchema,
        atomic: TvGameSchema,
        crazyhouse: TvGameSchema,
        chess960: TvGameSchema,
        kingOfTheHill: TvGameSchema,
        best: TvGameSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTvFeed: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTvChannelFeed: t.procedure.input(type({ channel: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTvChannel: t.procedure
    .input(
      type({
        channel: 'string',
        'nb?': 'number.integer >= 1 & number.integer <= 30',
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'opening?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournament: t.procedure.output(ArenaTournamentsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTournament: t.procedure.output(ArenaTournamentFullSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTournamentId: t.procedure
    .input(type({ id: 'string', 'page?': 'number.integer >= 1 & number.integer <= 200' }))
    .output(ArenaTournamentFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentId: t.procedure
    .input(type({ id: 'string' }))
    .output(ArenaTournamentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdJoin: t.procedure
    .input(type({ id: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdWithdraw: t.procedure
    .input(type({ id: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentIdTerminate: t.procedure
    .input(type({ id: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTournamentTeamBattleId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(ArenaTournamentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdGames: t.procedure
    .input(
      type({
        id: 'string',
        'player?': 'string',
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdResults: t.procedure
    .input(type({ id: 'string', 'nb?': 'number.integer >= 1', 'sheet?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTournamentIdTeams: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        id: 'string',
        teams: type(
          type({
            rank: 'number.integer',
            id: 'string',
            score: 'number.integer',
            players: type(type({ user: LightUserSchema, 'score?': 'number.integer' })).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentCreated: t.procedure
    .input(type({ username: 'string', 'nb?': 'number.integer >= 1', 'status?': '10 | 20 | 30' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameTournamentPlayed: t.procedure
    .input(type({ username: 'string', 'nb?': 'number.integer >= 1', 'performance?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissNewTeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(SwissTournamentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissId: t.procedure
    .input(type({ id: 'string' }))
    .output(SwissTournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdEdit: t.procedure
    .input(type({ id: 'string' }))
    .output(SwissTournamentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdScheduleNextRound: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSwissIdJoin: t.procedure
    .input(type({ id: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdWithdraw: t.procedure
    .input(type({ id: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSwissIdTerminate: t.procedure
    .input(type({ id: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdGames: t.procedure
    .input(
      type({
        id: 'string',
        'player?': 'string',
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSwissIdResults: t.procedure
    .input(type({ id: 'string', 'nb?': 'number.integer >= 1' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdSwiss: t.procedure
    .input(
      type({
        teamId: 'string',
        'max?': 'number.integer >= 1',
        'status?': SwissStatusSchema,
        'createdBy?': 'string',
        'name?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdChapterIdPgn: t.procedure
    .input(
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'clocks?': 'boolean',
        'comments?': 'boolean',
        'variations?': 'boolean',
        'orientation?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyStudyIdPgn: t.procedure
    .input(
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'clocks?': 'boolean',
        'comments?': 'boolean',
        'variations?': 'boolean',
        'orientation?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiStudyStudyIdPgn: t.procedure
    .input(
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudy: t.procedure.output(type({ 'id?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStudyStudyIdImportPgn: t.procedure
    .input(type({ studyId: 'string' }))
    .output(StudyImportPgnChaptersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdTags: t.procedure
    .input(
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStudyStudyIdChapterIdMoves: t.procedure
    .input(
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsernameExportPgn: t.procedure
    .input(
      type({
        username: 'string',
        'clocks?': 'boolean',
        'comments?': 'boolean',
        'variations?': 'boolean',
        'orientation?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStudyByUsername: t.procedure
    .input(type({ username: 'string', 'topics?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStudyStudyIdChapterId: t.procedure
    .input(
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcast: t.procedure
    .input(
      type({
        'nb?': 'number.integer >= 1 & number.integer <= 100',
        'html?': 'boolean',
        'live?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastTop: t.procedure
    .input(type({ 'page?': 'number.integer >= 1 & number.integer <= 20', 'html?': 'boolean' }))
    .output(BroadcastTopSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastByUsername: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'html?': 'boolean' }))
    .output(
      type({
        currentPage: 'number.integer',
        maxPerPage: 'number.integer',
        currentPageResults: type(BroadcastByUserSchema).array(),
        nbResults: 'number.integer',
        previousPage: 'number.integer | null',
        nextPage: 'number.integer | null',
        nbPages: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastSearch: t.procedure
    .input(type({ 'page?': 'number.integer >= 1 & number.integer <= 20', 'q?': 'string' }))
    .output(
      type({
        currentPage: 'number.integer',
        maxPerPage: 'number.integer',
        currentPageResults: type(BroadcastWithLastRoundSchema).array(),
        previousPage: 'number.integer | null',
        nextPage: 'number.integer | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentId: t.procedure
    .input(
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(BroadcastWithRoundsAndFullGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundId: t.procedure
    .input(
      type({
        broadcastTournamentSlug: 'string',
        broadcastRoundSlug: 'string',
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(BroadcastRoundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdReset: t.procedure
    .input(
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBroadcastRoundBroadcastRoundIdPush: t.procedure
    .input(
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(BroadcastPgnPushSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'clocks?': 'boolean',
        'comments?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastTourBroadcastTourIdPgn: t.procedure
    .input(
      type({
        broadcastTourId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'clocks?': 'boolean',
        'comments?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamBroadcastGroupBroadcastGroupIdPgn: t.procedure
    .input(
      type({
        broadcastGroupId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'clocks?': 'boolean',
        'comments?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastRoundBroadcastRoundIdPgn: t.procedure
    .input(
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'clocks?': 'boolean',
        'comments?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastBroadcastTournamentIdPgn: t.procedure
    .input(
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'clocks?': 'boolean',
        'comments?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBroadcastMyRounds: t.procedure.input(type({ 'nb?': 'number.integer >= 1' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFidePlayerPlayerId: t.procedure
    .input(type({ playerId: 'number.integer' }))
    .output(FIDEPlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayerPlayerIdRatings: t.procedure
    .input(type({ playerId: 'number.integer' }))
    .output(FIDEPlayerRatingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFidePlayer: t.procedure
    .input(type({ q: 'string' }))
    .output(type(FIDEPlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSimul: t.procedure
    .output(
      type({
        'pending?': type(SimulSchema).array(),
        'created?': type(SimulSchema).array(),
        'started?': type(SimulSchema).array(),
        'finished?': type(SimulSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamAll: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(TeamPaginatorJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamOfUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamSearch: t.procedure
    .input(type({ 'text?': 'string', 'page?': 'number.integer' }))
    .output(TeamPaginatorJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdUsers: t.procedure
    .input(type({ teamId: 'string', 'full?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdArena: t.procedure
    .input(
      type({
        teamId: 'string',
        'max?': 'number.integer >= 1',
        'status?': ArenaStatusNameSchema,
        'createdBy?': 'string',
        'name?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamTeamIdRequests: t.procedure
    .input(type({ teamId: 'string', 'declined?': 'boolean' }))
    .output(type(TeamRequestWithUserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdAccept: t.procedure
    .input(type({ teamId: 'string', userId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdRequestUserIdDecline: t.procedure
    .input(type({ teamId: 'string', userId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamTeamIdKickUserId: t.procedure
    .input(type({ teamId: 'string', userId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamerLive: t.procedure
    .output(
      type(
        type(LightUserSchema).and(
          type({
            'stream?': type({
              'service?': "'twitch' | 'youtube'",
              'status?': type('string').describe('The stream title'),
              'lang?': 'string',
            }),
            'streamer?': type({
              'name?': 'string',
              'headline?': 'string',
              'description?': 'string',
              'twitch?': 'string.url',
              'youtube?': 'string.url',
              'image?': 'string.url',
            }),
          }),
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrosstableUser1User2: t.procedure
    .input(type({ user1: 'string', user2: 'string', 'matchup?': 'boolean' }))
    .output(CrosstableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPlayerAutocomplete: t.procedure
    .input(
      type({
        term: type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'exists?': 'boolean',
        'object?': 'boolean',
        'names?': 'boolean',
        'friend?': 'boolean',
        'team?': 'string',
        'tour?': 'string',
        'swiss?': 'string',
        'teacher?': 'boolean',
      }),
    )
    .output(type('string[]').or(type({ 'result?': type(LightUserOnlineSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsernameNote: t.procedure
    .input(type({ username: 'string' }))
    .output(type(UserNoteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameNote: t.procedure
    .input(type({ username: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelFollowing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRelFollowUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnfollowUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelBlockUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRelUnblockUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamEvent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBoardSeek: t.procedure
    .output(type({ id: 'string' }).describe('Only happens when doing a correspondence seek.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameStreamGameId: t.procedure.input(type({ gameId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBoardGameGameIdMoveMove: t.procedure
    .input(type({ gameId: 'string', move: 'string', 'offeringDraw?': 'boolean' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBoardGameGameIdChat: t.procedure
    .input(type({ gameId: 'string' }))
    .output(PlayerGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdChat: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdAbort: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdResign: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdDrawAccept: t.procedure
    .input(type({ gameId: 'string', accept: "boolean | 'yes'" }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdTakebackAccept: t.procedure
    .input(type({ gameId: 'string', accept: "boolean | 'yes'" }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimVictory: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdClaimDraw: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBoardGameGameIdBerserk: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotOnline: t.procedure
    .input(type({ 'nb?': 'number.integer >= 1 & number.integer <= 512' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotAccountUpgrade: t.procedure.output(OkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBotGameStreamGameId: t.procedure.input(type({ gameId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBotGameGameIdMoveMove: t.procedure
    .input(type({ gameId: 'string', move: 'string', 'offeringDraw?': 'boolean' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBotGameGameIdChat: t.procedure
    .input(type({ gameId: 'string' }))
    .output(PlayerGameChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdChat: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdAbort: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdResign: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdDrawAccept: t.procedure
    .input(type({ gameId: 'string', accept: "boolean | 'yes'" }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdTakebackAccept: t.procedure
    .input(type({ gameId: 'string', accept: "boolean | 'yes'" }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimVictory: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBotGameGameIdClaimDraw: t.procedure
    .input(type({ gameId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallenge: t.procedure
    .output(
      type({
        'in?': type(ChallengeJsonSchema)
          .array()
          .describe('Incoming challenges i.e. targeted at you'),
        'out?': type(ChallengeJsonSchema)
          .array()
          .describe('Outgoing challenges i.e. created by you'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(ChallengeJsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChallengeChallengeIdShow: t.procedure
    .input(type({ challengeId: 'string' }))
    .output(ChallengeJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdAccept: t.procedure
    .input(type({ challengeId: 'string', 'color?': "'white' | 'black'" }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdDecline: t.procedure
    .input(type({ challengeId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeChallengeIdCancel: t.procedure
    .input(type({ challengeId: 'string', 'opponentToken?': 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeAi: t.procedure
    .output(
      type({
        'id?': type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'variant?': VariantSchema,
        'speed?': SpeedSchema,
        'perf?': PerfTypeSchema,
        'rated?': 'boolean',
        'fen?': 'string',
        'turns?': 'number.integer',
        'source?': GameSourceSchema,
        'status?': GameStatusSchema,
        'createdAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'player?': GameColorSchema,
        'fullId?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChallengeOpen: t.procedure.output(ChallengeOpenJsonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiChallengeGameIdStartClocks: t.procedure
    .input(
      type({
        gameId: type('string').describe('ID of the game'),
        token1: 'string',
        'token2?': 'string',
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairing: t.procedure
    .output(type({ bulks: type(BulkPairingSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkPairing: t.procedure.output(BulkPairingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBulkPairingIdStartClocks: t.procedure
    .input(type({ id: type('string').describe('The ID of the bulk pairing') }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingId: t.procedure
    .input(type({ id: type('string').describe('The ID of the bulk pairing') }))
    .output(BulkPairingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBulkPairingId: t.procedure
    .input(type({ id: type('string').describe('The ID of the bulk pairing') }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkPairingIdGames: t.procedure
    .input(
      type({
        id: type('string').describe('The ID of the bulk pairing'),
        'moves?': 'boolean',
        'pgnInJson?': 'boolean',
        'tags?': 'boolean',
        'clocks?': 'boolean',
        'evals?': 'boolean',
        'accuracy?': 'boolean',
        'opening?': 'boolean',
        'division?': 'boolean',
        'literate?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoundGameIdAddTimeSeconds: t.procedure
    .input(
      type({
        gameId: type('string').describe('ID of the game'),
        seconds: 'number.integer >= 5 & number.integer <= 60',
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTokenAdminChallenge: t.procedure.output(type({ '[string]': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudEval: t.procedure
    .input(type({ fen: 'string', 'multiPv?': 'number.integer', 'variant?': VariantKeySchema }))
    .output(CloudEvalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngine: t.procedure.output(type(ExternalEngineSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiExternalEngine: t.procedure
    .input(ExternalEngineRegistrationSchema)
    .output(ExternalEngineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalEngineId: t.procedure
    .input(type({ id: 'string' }))
    .output(ExternalEngineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiExternalEngineId: t.procedure
    .input(
      type({
        id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Display name of the engine.'),
        maxThreads: type('number.integer >= 1 & number.integer <= 65536').describe(
          'Maximum number of available threads.',
        ),
        maxHash: type('number.integer >= 1 & number.integer <= 1048576').describe(
          'Maximum available hash table size, in MiB.',
        ),
        'variants?': type(UciVariantSchema)
          .array()
          .describe('Optional list of supported chess variants.'),
        providerSecret: type('string')
          .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'A random token that can be used to\n[wait for analysis requests](#tag/external-engine/POST/api/external-engine/work)\nand provide analysis.\n\nThe engine provider should securely generate a random string.\n\nThe token will not be readable again, even by the user.\n\nThe analysis provider can register multiple engines with the same\ntoken, even for different users, and wait for analysis requests\nfrom any of them. In this case, the request must not be made via\nCORS, so that the token is not revealed to any of the users.\n',
          ),
        'providerData?': type('string').describe(
          'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
        ),
      }),
    )
    .output(ExternalEngineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalEngineId: t.procedure
    .input(type({ id: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineIdAnalyse: t.procedure
    .input(type({ id: 'string', clientSecret: 'string', work: ExternalEngineWorkSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWork: t.procedure
    .input(type({ providerSecret: 'string' }))
    .output(type({ id: 'string', work: ExternalEngineWorkSchema, engine: ExternalEngineSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalEngineWorkId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiToken: t.procedure
    .output(type({ token_type: 'string', access_token: 'string', expires_in: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTokenTest: t.procedure
    .output(
      type({
        '[string]': type(
          type({
            'userId?': 'string',
            'scopes?': type('string').describe(
              'Comma-separated list of scopes. Empty string if the token has no scopes.',
            ),
            'expires?': type('number.integer | null').describe(
              'Unix-timestamp in milliseconds or null if the token never expires.',
            ),
          }),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
