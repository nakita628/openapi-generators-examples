import { Hono } from 'hono'
import {
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDHandler,
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdHandler,
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopHandler,
  getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDHandler,
  getLolPlatformV3ChampionRotationsHandler,
  getLolClashV1PlayersByPuuidPuuidHandler,
  getLolClashV1TeamsTeamIdHandler,
  getLolClashV1TournamentsHandler,
  getLolClashV1TournamentsByTeamTeamIdHandler,
  getLolClashV1TournamentsTournamentIdHandler,
  getLolLeagueExpV4EntriesQueueTierDivisionHandler,
  getLolLeagueV4ChallengerleaguesByQueueQueueHandler,
  getLolLeagueV4EntriesByPuuidEncryptedPUUIDHandler,
  getLolLeagueV4EntriesQueueTierDivisionHandler,
  getLolLeagueV4GrandmasterleaguesByQueueQueueHandler,
  getLolLeagueV4MasterleaguesByQueueQueueHandler,
  getLolChallengesV1ChallengesConfigHandler,
  getLolChallengesV1ChallengesPercentilesHandler,
  getLolChallengesV1ChallengesChallengeIdConfigHandler,
  getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelHandler,
  getLolChallengesV1ChallengesChallengeIdPercentilesHandler,
  getLolChallengesV1PlayerDataPuuidHandler,
  getLolRsoMatchV1MatchesIdsHandler,
  getLolRsoMatchV1MatchesMatchIdHandler,
  getLolRsoMatchV1MatchesMatchIdTimelineHandler,
  getLolStatusV4PlatformDataHandler,
  getLolMatchV5MatchesByPuuidPuuidIdsHandler,
  getLolMatchV5MatchesReplaysHandler,
  getLolMatchV5MatchesMatchIdHandler,
  getLolMatchV5MatchesMatchIdTimelineHandler,
  getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDHandler,
  getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDHandler,
  getLolSummonerV4SummonersByPuuidEncryptedPUUIDHandler,
  getLolSummonerV4SummonersMeHandler,
  postLolTournamentStubV5CodesHandler,
  getLolTournamentStubV5CodesTournamentCodeHandler,
  getLolTournamentStubV5LobbyEventsByCodeTournamentCodeHandler,
  postLolTournamentStubV5ProvidersHandler,
  postLolTournamentStubV5TournamentsHandler,
  postLolTournamentV5CodesHandler,
  getLolTournamentV5CodesTournamentCodeHandler,
  putLolTournamentV5CodesTournamentCodeHandler,
  getLolTournamentV5GamesByCodeTournamentCodeHandler,
  getLolTournamentV5LobbyEventsByCodeTournamentCodeHandler,
  postLolTournamentV5ProvidersHandler,
  postLolTournamentV5TournamentsHandler,
} from '../routes'

export const lolHandler = new Hono()
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID',
    getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/by-champion/:championId',
    getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/top',
    getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/lol/champion-mastery/v4/scores/by-puuid/:encryptedPUUID',
    getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/platform/v3/champion-rotations',
    getLolPlatformV3ChampionRotationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/clash/v1/players/by-puuid/:puuid',
    getLolClashV1PlayersByPuuidPuuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/clash/v1/teams/:teamId',
    getLolClashV1TeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/clash/v1/tournaments',
    getLolClashV1TournamentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/clash/v1/tournaments/by-team/:teamId',
    getLolClashV1TournamentsByTeamTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/clash/v1/tournaments/:tournamentId',
    getLolClashV1TournamentsTournamentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/league-exp/v4/entries/:queue/:tier/:division',
    getLolLeagueExpV4EntriesQueueTierDivisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/league/v4/challengerleagues/by-queue/:queue',
    getLolLeagueV4ChallengerleaguesByQueueQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/league/v4/entries/by-puuid/:encryptedPUUID',
    getLolLeagueV4EntriesByPuuidEncryptedPUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/league/v4/entries/:queue/:tier/:division',
    getLolLeagueV4EntriesQueueTierDivisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/league/v4/grandmasterleagues/by-queue/:queue',
    getLolLeagueV4GrandmasterleaguesByQueueQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/league/v4/masterleagues/by-queue/:queue',
    getLolLeagueV4MasterleaguesByQueueQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/challenges/v1/challenges/config',
    getLolChallengesV1ChallengesConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/challenges/v1/challenges/percentiles',
    getLolChallengesV1ChallengesPercentilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/config',
    getLolChallengesV1ChallengesChallengeIdConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/leaderboards/by-level/:level',
    getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/percentiles',
    getLolChallengesV1ChallengesChallengeIdPercentilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/challenges/v1/player-data/:puuid',
    getLolChallengesV1PlayerDataPuuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/rso-match/v1/matches/ids',
    getLolRsoMatchV1MatchesIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId',
    getLolRsoMatchV1MatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId/timeline',
    getLolRsoMatchV1MatchesMatchIdTimelineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/status/v4/platform-data',
    getLolStatusV4PlatformDataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/match/v5/matches/by-puuid/:puuid/ids',
    getLolMatchV5MatchesByPuuidPuuidIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/match/v5/matches/replays',
    getLolMatchV5MatchesReplaysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/match/v5/matches/:matchId',
    getLolMatchV5MatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/match/v5/matches/:matchId/timeline',
    getLolMatchV5MatchesMatchIdTimelineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/spectator/tft/v5/active-games/by-puuid/:encryptedPUUID',
    getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/spectator/v5/active-games/by-summoner/:encryptedPUUID',
    getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/summoner/v4/summoners/by-puuid/:encryptedPUUID',
    getLolSummonerV4SummonersByPuuidEncryptedPUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/summoner/v4/summoners/me',
    getLolSummonerV4SummonersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lol/tournament-stub/v5/codes',
    postLolTournamentStubV5CodesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/tournament-stub/v5/codes/:tournamentCode',
    getLolTournamentStubV5CodesTournamentCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/tournament-stub/v5/lobby-events/by-code/:tournamentCode',
    getLolTournamentStubV5LobbyEventsByCodeTournamentCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lol/tournament-stub/v5/providers',
    postLolTournamentStubV5ProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lol/tournament-stub/v5/tournaments',
    postLolTournamentStubV5TournamentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lol/tournament/v5/codes',
    postLolTournamentV5CodesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/tournament/v5/codes/:tournamentCode',
    getLolTournamentV5CodesTournamentCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lol/tournament/v5/codes/:tournamentCode',
    putLolTournamentV5CodesTournamentCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/tournament/v5/games/by-code/:tournamentCode',
    getLolTournamentV5GamesByCodeTournamentCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lol/tournament/v5/lobby-events/by-code/:tournamentCode',
    getLolTournamentV5LobbyEventsByCodeTournamentCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lol/tournament/v5/providers',
    postLolTournamentV5ProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lol/tournament/v5/tournaments',
    postLolTournamentV5TournamentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
