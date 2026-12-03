import { t, type UnwrapSchema } from 'elysia'
import {
  ChampionMasteryV4ChampionMasteryDtoSchema,
  ClashV1PlayerDtoSchema,
  ClashV1TournamentDtoSchema,
  LeagueExpV4LeagueEntryDTOSchema,
  LeagueV4LeagueEntryDTOSchema,
  LolChallengesV1ApexPlayerInfoDtoSchema,
  LolChallengesV1ChallengeConfigInfoDtoSchema,
  TournamentV5TournamentGamesV5Schema,
} from '../../components/schemas'

export const LolModel = {
  championMasteryV4GetAllChampionMasteriesByPUUIDParams: t.Object({ encryptedPUUID: t.String() }),
  championMasteryV4GetAllChampionMasteriesByPUUIDResponse200: t.Array(
    ChampionMasteryV4ChampionMasteryDtoSchema,
  ),
  championMasteryV4GetChampionMasteryByPUUIDParams: t.Object({
    encryptedPUUID: t.String(),
    championId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  championMasteryV4GetTopChampionMasteriesByPUUIDParams: t.Object({ encryptedPUUID: t.String() }),
  championMasteryV4GetTopChampionMasteriesByPUUIDQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  championMasteryV4GetTopChampionMasteriesByPUUIDResponse200: t.Array(
    ChampionMasteryV4ChampionMasteryDtoSchema,
  ),
  championMasteryV4GetChampionMasteryScoreByPUUIDParams: t.Object({ encryptedPUUID: t.String() }),
  championMasteryV4GetChampionMasteryScoreByPUUIDResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  clashV1GetPlayersByPUUIDParams: t.Object({ puuid: t.String() }),
  clashV1GetPlayersByPUUIDResponse200: t.Array(ClashV1PlayerDtoSchema),
  clashV1GetTeamByIdParams: t.Object({ teamId: t.String() }),
  clashV1GetTournamentsResponse200: t.Array(ClashV1TournamentDtoSchema),
  clashV1GetTournamentByTeamParams: t.Object({ teamId: t.String() }),
  clashV1GetTournamentByIdParams: t.Object({
    tournamentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  leagueExpV4GetLeagueEntriesParams: t.Object({
    queue: t.UnionEnum(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT'], {
      default: undefined,
    }),
    tier: t.UnionEnum(
      [
        'CHALLENGER',
        'GRANDMASTER',
        'MASTER',
        'DIAMOND',
        'EMERALD',
        'PLATINUM',
        'GOLD',
        'SILVER',
        'BRONZE',
        'IRON',
      ],
      { default: undefined },
    ),
    division: t.UnionEnum(['I', 'II', 'III', 'IV'], { default: undefined }),
  }),
  leagueExpV4GetLeagueEntriesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  leagueExpV4GetLeagueEntriesResponse200: t.Array(LeagueExpV4LeagueEntryDTOSchema),
  leagueV4GetChallengerLeagueParams: t.Object({
    queue: t.UnionEnum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT'], {
      default: undefined,
    }),
  }),
  leagueV4GetLeagueEntriesByPUUIDParams: t.Object({ encryptedPUUID: t.String() }),
  leagueV4GetLeagueEntriesByPUUIDResponse200: t.Array(LeagueV4LeagueEntryDTOSchema),
  leagueV4GetLeagueEntriesParams: t.Object({
    division: t.UnionEnum(['I', 'II', 'III', 'IV'], { default: undefined }),
    tier: t.UnionEnum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON'], {
      default: undefined,
    }),
    queue: t.UnionEnum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT'], {
      default: undefined,
    }),
  }),
  leagueV4GetLeagueEntriesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  leagueV4GetLeagueEntriesResponse200: t.Array(LeagueV4LeagueEntryDTOSchema),
  leagueV4GetGrandmasterLeagueParams: t.Object({
    queue: t.UnionEnum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT'], {
      default: undefined,
    }),
  }),
  leagueV4GetMasterLeagueParams: t.Object({
    queue: t.UnionEnum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT'], {
      default: undefined,
    }),
  }),
  lolChallengesV1GetAllChallengeConfigsResponse200: t.Array(
    LolChallengesV1ChallengeConfigInfoDtoSchema,
  ),
  lolChallengesV1GetAllChallengePercentilesResponse200: t.Record(
    t.String(),
    t.Record(t.String(), t.Number({ format: 'double' })),
  ),
  lolChallengesV1GetChallengeConfigsParams: t.Object({
    challengeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  lolChallengesV1GetChallengeLeaderboardsParams: t.Object({
    level: t.UnionEnum(
      [
        'NONE',
        'IRON',
        'BRONZE',
        'SILVER',
        'GOLD',
        'PLATINUM',
        'DIAMOND',
        'MASTER',
        'GRANDMASTER',
        'CHALLENGER',
        'HIGHEST_NOT_LEADERBOARD_ONLY',
        'HIGHEST',
        'LOWEST',
      ],
      { default: undefined },
    ),
    challengeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  lolChallengesV1GetChallengeLeaderboardsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  lolChallengesV1GetChallengeLeaderboardsResponse200: t.Array(
    LolChallengesV1ApexPlayerInfoDtoSchema,
  ),
  lolChallengesV1GetChallengePercentilesParams: t.Object({
    challengeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  lolChallengesV1GetChallengePercentilesResponse200: t.Record(
    t.String(),
    t.Number({ format: 'double' }),
  ),
  lolChallengesV1GetPlayerDataParams: t.Object({ puuid: t.String() }),
  lolRsoMatchV1GetMatchIdsQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(
      t.UnionEnum(['ranked', 'normal', 'tourney', 'tutorial'], { default: undefined }),
    ),
    queue: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  lolRsoMatchV1GetMatchIdsResponse200: t.Array(t.String()),
  lolRsoMatchV1GetMatchParams: t.Object({ matchId: t.String() }),
  lolRsoMatchV1GetTimelineParams: t.Object({ matchId: t.String() }),
  matchV5GetMatchIdsByPUUIDParams: t.Object({ puuid: t.String() }),
  matchV5GetMatchIdsByPUUIDQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    queue: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(
      t.UnionEnum(['ranked', 'normal', 'tourney', 'tutorial'], { default: undefined }),
    ),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  matchV5GetMatchIdsByPUUIDResponse200: t.Array(t.String()),
  matchV5GetMatchParams: t.Object({ matchId: t.String() }),
  matchV5GetTimelineParams: t.Object({ matchId: t.String() }),
  spectatorTftV5GetCurrentGameInfoByPuuidParams: t.Object({ encryptedPUUID: t.String() }),
  spectatorV5GetCurrentGameInfoByPuuidParams: t.Object({ encryptedPUUID: t.String() }),
  summonerV4GetByPUUIDParams: t.Object({ encryptedPUUID: t.String() }),
  tournamentStubV5CreateTournamentCodeQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tournamentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  tournamentStubV5CreateTournamentCodeResponse200: t.Array(t.String()),
  tournamentStubV5GetTournamentCodeParams: t.Object({ tournamentCode: t.String() }),
  tournamentStubV5GetLobbyEventsByCodeParams: t.Object({ tournamentCode: t.String() }),
  tournamentStubV5RegisterProviderDataResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  tournamentStubV5RegisterTournamentResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  tournamentV5CreateTournamentCodeQuery: t.Object({
    tournamentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  tournamentV5CreateTournamentCodeResponse200: t.Array(t.String()),
  tournamentV5GetTournamentCodeParams: t.Object({ tournamentCode: t.String() }),
  tournamentV5UpdateCodeParams: t.Object({ tournamentCode: t.String() }),
  tournamentV5GetGamesParams: t.Object({ tournamentCode: t.String() }),
  tournamentV5GetGamesResponse200: t.Array(TournamentV5TournamentGamesV5Schema),
  tournamentV5GetLobbyEventsByCodeParams: t.Object({ tournamentCode: t.String() }),
  tournamentV5RegisterProviderDataResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  tournamentV5RegisterTournamentResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
} as const

export type LolModel = { [k in keyof typeof LolModel]: UnwrapSchema<(typeof LolModel)[k]> }
