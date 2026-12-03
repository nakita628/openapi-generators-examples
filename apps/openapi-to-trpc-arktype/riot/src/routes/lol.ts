import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChampionMasteryV4ChampionMasteryDtoSchema,
  ChampionV3ChampionInfoSchema,
  ClashV1PlayerDtoSchema,
  ClashV1TeamDtoSchema,
  ClashV1TournamentDtoSchema,
  LeagueExpV4LeagueEntryDTOSchema,
  LeagueV4LeagueEntryDTOSchema,
  LeagueV4LeagueListDTOSchema,
  LolChallengesV1ApexPlayerInfoDtoSchema,
  LolChallengesV1ChallengeConfigInfoDtoSchema,
  LolChallengesV1PlayerInfoDtoSchema,
  LolStatusV4PlatformDataDtoSchema,
  MatchV5MatchDtoSchema,
  MatchV5ReplayDTOSchema,
  MatchV5TimelineDtoSchema,
  SpectatorTftV5CurrentGameInfoSchema,
  SpectatorV5CurrentGameInfoSchema,
  SummonerV4SummonerDTOSchema,
  TournamentStubV5LobbyEventV5DTOWrapperSchema,
  TournamentStubV5ProviderRegistrationParametersV5Schema,
  TournamentStubV5TournamentCodeV5DTOSchema,
  TournamentStubV5TournamentRegistrationParametersV5Schema,
  TournamentV5LobbyEventV5DTOWrapperSchema,
  TournamentV5ProviderRegistrationParametersV5Schema,
  TournamentV5TournamentCodeV5DTOSchema,
  TournamentV5TournamentGamesV5Schema,
  TournamentV5TournamentRegistrationParametersV5Schema,
} from '../components'

const t = initTRPC.create()

export const lolRouter = t.router({
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID: t.procedure
    .input(type({ encryptedPUUID: 'string' }))
    .output(type(ChampionMasteryV4ChampionMasteryDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId: t.procedure
    .input(
      type({
        encryptedPUUID: 'string',
        championId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ChampionMasteryV4ChampionMasteryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop: t.procedure
    .input(
      type({
        encryptedPUUID: 'string',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ChampionMasteryV4ChampionMasteryDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ScoresByPuuidEncryptedPUUID: t.procedure
    .input(type({ encryptedPUUID: 'string' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolPlatformV3ChampionRotations: t.procedure.output(ChampionV3ChampionInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolClashV1PlayersByPuuidPuuid: t.procedure
    .input(type({ puuid: 'string' }))
    .output(type(ClashV1PlayerDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TeamsTeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(ClashV1TeamDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1Tournaments: t.procedure
    .output(type(ClashV1TournamentDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TournamentsByTeamTeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(ClashV1TournamentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TournamentsTournamentId: t.procedure
    .input(type({ tournamentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ClashV1TournamentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueExpV4EntriesQueueTierDivision: t.procedure
    .input(
      type({
        queue: "'RANKED_SOLO_5x5' | 'RANKED_TFT' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'",
        tier: "'CHALLENGER' | 'GRANDMASTER' | 'MASTER' | 'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
        division: "'I' | 'II' | 'III' | 'IV'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(LeagueExpV4LeagueEntryDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4ChallengerleaguesByQueueQueue: t.procedure
    .input(type({ queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'" }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesByPuuidEncryptedPUUID: t.procedure
    .input(type({ encryptedPUUID: 'string' }))
    .output(type(LeagueV4LeagueEntryDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesQueueTierDivision: t.procedure
    .input(
      type({
        division: "'I' | 'II' | 'III' | 'IV'",
        tier: "'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
        queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(LeagueV4LeagueEntryDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4GrandmasterleaguesByQueueQueue: t.procedure
    .input(type({ queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'" }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4MasterleaguesByQueueQueue: t.procedure
    .input(type({ queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'" }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesConfig: t.procedure
    .output(type(LolChallengesV1ChallengeConfigInfoDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesPercentiles: t.procedure
    .output(type({ '[string]': type({ '[string]': 'number' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdConfig: t.procedure
    .input(
      type({
        challengeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(LolChallengesV1ChallengeConfigInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel: t.procedure
    .input(
      type({
        level:
          "'NONE' | 'IRON' | 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND' | 'MASTER' | 'GRANDMASTER' | 'CHALLENGER' | 'HIGHEST_NOT_LEADERBOARD_ONLY' | 'HIGHEST' | 'LOWEST'",
        challengeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(LolChallengesV1ApexPlayerInfoDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdPercentiles: t.procedure
    .input(
      type({
        challengeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ '[string]': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1PlayerDataPuuid: t.procedure
    .input(type({ puuid: 'string' }))
    .output(LolChallengesV1PlayerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesIds: t.procedure
    .input(
      type({
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': "'ranked' | 'normal' | 'tourney' | 'tutorial'",
        'queue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'endTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchId: t.procedure
    .input(type({ matchId: 'string' }))
    .output(MatchV5MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchIdTimeline: t.procedure
    .input(type({ matchId: 'string' }))
    .output(MatchV5TimelineDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolStatusV4PlatformData: t.procedure.output(LolStatusV4PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolMatchV5MatchesByPuuidPuuidIds: t.procedure
    .input(
      type({
        puuid: 'string',
        'startTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'queue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': "'ranked' | 'normal' | 'tourney' | 'tutorial'",
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesReplays: t.procedure.output(MatchV5ReplayDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolMatchV5MatchesMatchId: t.procedure
    .input(type({ matchId: 'string' }))
    .output(MatchV5MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesMatchIdTimeline: t.procedure
    .input(type({ matchId: 'string' }))
    .output(MatchV5TimelineDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID: t.procedure
    .input(type({ encryptedPUUID: 'string' }))
    .output(SpectatorTftV5CurrentGameInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID: t.procedure
    .input(type({ encryptedPUUID: 'string' }))
    .output(SpectatorV5CurrentGameInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersByPuuidEncryptedPUUID: t.procedure
    .input(type({ encryptedPUUID: 'string' }))
    .output(SummonerV4SummonerDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersMe: t.procedure.output(SummonerV4SummonerDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLolTournamentStubV5Codes: t.procedure
    .input(
      type({
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        tournamentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allowedParticipants?': type('string[]').describe(
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
        ),
        'metadata?': type('string').describe(
          'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
        ),
        teamSize: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5',
        ).describe('The team size of the game. Valid values are 1-5.'),
        pickType: type("'BLIND_PICK' | 'DRAFT_MODE' | 'ALL_RANDOM' | 'TOURNAMENT_DRAFT'").describe(
          'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
        ),
        mapType: type("'SUMMONERS_RIFT' | 'HOWLING_ABYSS' | 'LEAGUE_CLASSIC'").describe(
          'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
        ),
        spectatorType: type("'NONE' | 'LOBBYONLY' | 'ALL'").describe(
          'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
        ),
        enoughPlayers: type('boolean').describe(
          'Checks if allowed participants are enough to make full teams.',
        ),
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5CodesTournamentCode: t.procedure
    .input(type({ tournamentCode: 'string' }))
    .output(TournamentStubV5TournamentCodeV5DTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(type({ tournamentCode: 'string' }))
    .output(TournamentStubV5LobbyEventV5DTOWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Providers: t.procedure
    .input(TournamentStubV5ProviderRegistrationParametersV5Schema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Tournaments: t.procedure
    .input(TournamentStubV5TournamentRegistrationParametersV5Schema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Codes: t.procedure
    .input(
      type({
        tournamentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'allowedParticipants?': type('string[]').describe(
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
        ),
        'metadata?': type('string').describe(
          'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
        ),
        teamSize: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5',
        ).describe('The team size of the game. Valid values are 1-5.'),
        pickType: type("'BLIND_PICK' | 'DRAFT_MODE' | 'ALL_RANDOM' | 'TOURNAMENT_DRAFT'").describe(
          'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
        ),
        mapType: type("'SUMMONERS_RIFT' | 'HOWLING_ABYSS' | 'LEAGUE_CLASSIC'").describe(
          'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
        ),
        spectatorType: type("'NONE' | 'LOBBYONLY' | 'ALL'").describe(
          'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
        ),
        enoughPlayers: type('boolean').describe(
          'Checks if allowed participants are enough to make full teams.',
        ),
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5CodesTournamentCode: t.procedure
    .input(type({ tournamentCode: 'string' }))
    .output(TournamentV5TournamentCodeV5DTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLolTournamentV5CodesTournamentCode: t.procedure
    .input(
      type({
        tournamentCode: 'string',
        'allowedParticipants?': type('string[]').describe(
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
        ),
        pickType: type("'BLIND_PICK' | 'DRAFT_MODE' | 'ALL_RANDOM' | 'TOURNAMENT_DRAFT'").describe(
          'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
        ),
        mapType: type("'SUMMONERS_RIFT' | 'HOWLING_ABYSS'").describe(
          'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
        ),
        spectatorType: type("'NONE' | 'LOBBYONLY' | 'ALL'").describe(
          'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5GamesByCodeTournamentCode: t.procedure
    .input(type({ tournamentCode: 'string' }))
    .output(type(TournamentV5TournamentGamesV5Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(type({ tournamentCode: 'string' }))
    .output(TournamentV5LobbyEventV5DTOWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Providers: t.procedure
    .input(TournamentV5ProviderRegistrationParametersV5Schema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Tournaments: t.procedure
    .input(TournamentV5TournamentRegistrationParametersV5Schema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
