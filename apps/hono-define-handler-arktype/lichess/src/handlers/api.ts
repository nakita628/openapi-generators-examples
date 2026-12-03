import { Hono } from 'hono'
import {
  getApiUsersStatusHandler,
  getApiPlayerHandler,
  getApiPlayerTopNbPerfTypeHandler,
  getApiUserUsernameHandler,
  getApiUserUsernameRatingHistoryHandler,
  getApiUserUsernamePerfPerfHandler,
  getApiUserUsernameActivityHandler,
  getApiPuzzleDailyHandler,
  getApiPuzzleIdHandler,
  getApiPuzzleNextHandler,
  getApiPuzzleBatchAngleHandler,
  postApiPuzzleBatchAngleHandler,
  getApiPuzzleActivityHandler,
  getApiPuzzleReplayDaysThemeHandler,
  getApiPuzzleDashboardDaysHandler,
  getApiStormDashboardUsernameHandler,
  postApiRacerHandler,
  getApiRacerIdHandler,
  postApiUsersHandler,
  getApiAccountHandler,
  getApiAccountEmailHandler,
  getApiAccountPreferencesHandler,
  getApiAccountKidHandler,
  postApiAccountKidHandler,
  getApiGameGameIdChatHandler,
  getApiUserUsernameCurrentGameHandler,
  getApiGamesUserUsernameHandler,
  postApiGamesExportIdsHandler,
  postApiStreamGamesByUsersHandler,
  postApiStreamGamesStreamIdHandler,
  postApiStreamGamesStreamIdAddHandler,
  getApiAccountPlayingHandler,
  getApiStreamGameIdHandler,
  postApiImportHandler,
  getApiGamesExportImportsHandler,
  getApiGamesExportBookmarksHandler,
  getApiVersionHandler,
  getApiTvChannelsHandler,
  getApiTvFeedHandler,
  getApiTvChannelFeedHandler,
  getApiTvChannelHandler,
  getApiTournamentHandler,
  postApiTournamentHandler,
  getApiTournamentIdHandler,
  postApiTournamentIdHandler,
  postApiTournamentIdJoinHandler,
  postApiTournamentIdWithdrawHandler,
  postApiTournamentIdTerminateHandler,
  postApiTournamentTeamBattleIdHandler,
  getApiTournamentIdGamesHandler,
  getApiTournamentIdResultsHandler,
  getApiTournamentIdTeamsHandler,
  getApiUserUsernameTournamentCreatedHandler,
  getApiUserUsernameTournamentPlayedHandler,
  postApiSwissNewTeamIdHandler,
  getApiSwissIdHandler,
  postApiSwissIdEditHandler,
  postApiSwissIdScheduleNextRoundHandler,
  postApiSwissIdJoinHandler,
  postApiSwissIdWithdrawHandler,
  postApiSwissIdTerminateHandler,
  getApiSwissIdGamesHandler,
  getApiSwissIdResultsHandler,
  getApiTeamTeamIdSwissHandler,
  getApiStudyStudyIdChapterIdPgnHandler,
  getApiStudyStudyIdPgnHandler,
  headApiStudyStudyIdPgnHandler,
  postApiStudyHandler,
  postApiStudyStudyIdImportPgnHandler,
  postApiStudyStudyIdChapterIdTagsHandler,
  postApiStudyStudyIdChapterIdMovesHandler,
  getApiStudyByUsernameExportPgnHandler,
  getApiStudyByUsernameHandler,
  deleteApiStudyStudyIdChapterIdHandler,
  getApiBroadcastHandler,
  getApiBroadcastTopHandler,
  getApiBroadcastByUsernameHandler,
  getApiBroadcastSearchHandler,
  getApiBroadcastBroadcastTournamentIdHandler,
  getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdHandler,
  postApiBroadcastRoundBroadcastRoundIdResetHandler,
  postApiBroadcastRoundBroadcastRoundIdPushHandler,
  getApiStreamBroadcastRoundBroadcastRoundIdPgnHandler,
  getApiStreamBroadcastTourBroadcastTourIdPgnHandler,
  getApiStreamBroadcastGroupBroadcastGroupIdPgnHandler,
  getApiBroadcastRoundBroadcastRoundIdPgnHandler,
  getApiBroadcastBroadcastTournamentIdPgnHandler,
  getApiBroadcastMyRoundsHandler,
  getApiFidePlayerPlayerIdHandler,
  getApiFidePlayerPlayerIdRatingsHandler,
  getApiFidePlayerHandler,
  getApiSimulHandler,
  getApiTeamTeamIdHandler,
  getApiTeamAllHandler,
  getApiTeamOfUsernameHandler,
  getApiTeamSearchHandler,
  getApiTeamTeamIdUsersHandler,
  getApiTeamTeamIdArenaHandler,
  getApiTeamTeamIdRequestsHandler,
  postApiTeamTeamIdRequestUserIdAcceptHandler,
  postApiTeamTeamIdRequestUserIdDeclineHandler,
  postApiTeamTeamIdKickUserIdHandler,
  getApiStreamerLiveHandler,
  getApiCrosstableUser1User2Handler,
  getApiPlayerAutocompleteHandler,
  getApiUserUsernameNoteHandler,
  postApiUserUsernameNoteHandler,
  getApiRelFollowingHandler,
  postApiRelFollowUsernameHandler,
  postApiRelUnfollowUsernameHandler,
  postApiRelBlockUsernameHandler,
  postApiRelUnblockUsernameHandler,
  getApiStreamEventHandler,
  postApiBoardSeekHandler,
  getApiBoardGameStreamGameIdHandler,
  postApiBoardGameGameIdMoveMoveHandler,
  getApiBoardGameGameIdChatHandler,
  postApiBoardGameGameIdChatHandler,
  postApiBoardGameGameIdAbortHandler,
  postApiBoardGameGameIdResignHandler,
  postApiBoardGameGameIdDrawAcceptHandler,
  postApiBoardGameGameIdTakebackAcceptHandler,
  postApiBoardGameGameIdClaimVictoryHandler,
  postApiBoardGameGameIdClaimDrawHandler,
  postApiBoardGameGameIdBerserkHandler,
  getApiBotOnlineHandler,
  postApiBotAccountUpgradeHandler,
  getApiBotGameStreamGameIdHandler,
  postApiBotGameGameIdMoveMoveHandler,
  getApiBotGameGameIdChatHandler,
  postApiBotGameGameIdChatHandler,
  postApiBotGameGameIdAbortHandler,
  postApiBotGameGameIdResignHandler,
  postApiBotGameGameIdDrawAcceptHandler,
  postApiBotGameGameIdTakebackAcceptHandler,
  postApiBotGameGameIdClaimVictoryHandler,
  postApiBotGameGameIdClaimDrawHandler,
  getApiChallengeHandler,
  postApiChallengeUsernameHandler,
  getApiChallengeChallengeIdShowHandler,
  postApiChallengeChallengeIdAcceptHandler,
  postApiChallengeChallengeIdDeclineHandler,
  postApiChallengeChallengeIdCancelHandler,
  postApiChallengeAiHandler,
  postApiChallengeOpenHandler,
  postApiChallengeGameIdStartClocksHandler,
  getApiBulkPairingHandler,
  postApiBulkPairingHandler,
  postApiBulkPairingIdStartClocksHandler,
  getApiBulkPairingIdHandler,
  deleteApiBulkPairingIdHandler,
  getApiBulkPairingIdGamesHandler,
  postApiRoundGameIdAddTimeSecondsHandler,
  postApiTokenAdminChallengeHandler,
  getApiCloudEvalHandler,
  getApiExternalEngineHandler,
  postApiExternalEngineHandler,
  getApiExternalEngineIdHandler,
  putApiExternalEngineIdHandler,
  deleteApiExternalEngineIdHandler,
  postApiExternalEngineIdAnalyseHandler,
  postApiExternalEngineWorkHandler,
  postApiExternalEngineWorkIdHandler,
  postApiTokenHandler,
  deleteApiTokenHandler,
  postApiTokenTestHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/users/status',
    getApiUsersStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/player',
    getApiPlayerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/player/top/:nb/:perfType',
    getApiPlayerTopNbPerfTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username',
    getApiUserUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username/rating-history',
    getApiUserUsernameRatingHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username/perf/:perf',
    getApiUserUsernamePerfPerfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username/activity',
    getApiUserUsernameActivityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/puzzle/daily',
    getApiPuzzleDailyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/puzzle/:id',
    getApiPuzzleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/puzzle/next',
    getApiPuzzleNextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/puzzle/batch/:angle',
    getApiPuzzleBatchAngleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/puzzle/batch/:angle',
    postApiPuzzleBatchAngleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/puzzle/activity',
    getApiPuzzleActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/puzzle/replay/:days/:theme',
    getApiPuzzleReplayDaysThemeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/puzzle/dashboard/:days',
    getApiPuzzleDashboardDaysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/storm/dashboard/:username',
    getApiStormDashboardUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/racer',
    postApiRacerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/racer/:id',
    getApiRacerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users',
    postApiUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/account',
    getApiAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/account/email',
    getApiAccountEmailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/account/preferences',
    getApiAccountPreferencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/account/kid',
    getApiAccountKidHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/account/kid',
    postApiAccountKidHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/game/:gameId/chat',
    getApiGameGameIdChatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username/current-game',
    getApiUserUsernameCurrentGameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/games/user/:username',
    getApiGamesUserUsernameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/games/export/_ids',
    postApiGamesExportIdsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/stream/games-by-users',
    postApiStreamGamesByUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/stream/games/:streamId',
    postApiStreamGamesStreamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/stream/games/:streamId/add',
    postApiStreamGamesStreamIdAddHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/account/playing',
    getApiAccountPlayingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/stream/game/:id',
    getApiStreamGameIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/import',
    postApiImportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/games/export/imports',
    getApiGamesExportImportsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/games/export/bookmarks',
    getApiGamesExportBookmarksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/version',
    getApiVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tv/channels',
    getApiTvChannelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tv/feed',
    getApiTvFeedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tv/:channel/feed',
    getApiTvChannelFeedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tv/:channel',
    getApiTvChannelHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tournament',
    getApiTournamentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tournament',
    postApiTournamentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tournament/:id',
    getApiTournamentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tournament/:id',
    postApiTournamentIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tournament/:id/join',
    postApiTournamentIdJoinHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tournament/:id/withdraw',
    postApiTournamentIdWithdrawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tournament/:id/terminate',
    postApiTournamentIdTerminateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tournament/team-battle/:id',
    postApiTournamentTeamBattleIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tournament/:id/games',
    getApiTournamentIdGamesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tournament/:id/results',
    getApiTournamentIdResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tournament/:id/teams',
    getApiTournamentIdTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username/tournament/created',
    getApiUserUsernameTournamentCreatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username/tournament/played',
    getApiUserUsernameTournamentPlayedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/swiss/new/:teamId',
    postApiSwissNewTeamIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/swiss/:id',
    getApiSwissIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/swiss/:id/edit',
    postApiSwissIdEditHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/swiss/:id/schedule-next-round',
    postApiSwissIdScheduleNextRoundHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/swiss/:id/join',
    postApiSwissIdJoinHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/swiss/:id/withdraw',
    postApiSwissIdWithdrawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/swiss/:id/terminate',
    postApiSwissIdTerminateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/swiss/:id/games',
    getApiSwissIdGamesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/swiss/:id/results',
    getApiSwissIdResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/:teamId/swiss',
    getApiTeamTeamIdSwissHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/study/:studyId/:chapterId.pgn',
    getApiStudyStudyIdChapterIdPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/study/:studyId.pgn',
    getApiStudyStudyIdPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/study/:studyId.pgn',
    headApiStudyStudyIdPgnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/study',
    postApiStudyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/study/:studyId/import-pgn',
    postApiStudyStudyIdImportPgnHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/study/:studyId/:chapterId/tags',
    postApiStudyStudyIdChapterIdTagsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/study/:studyId/:chapterId/moves',
    postApiStudyStudyIdChapterIdMovesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/study/by/:username/export.pgn',
    getApiStudyByUsernameExportPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/study/by/:username',
    getApiStudyByUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/study/:studyId/:chapterId',
    deleteApiStudyStudyIdChapterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast',
    getApiBroadcastHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/top',
    getApiBroadcastTopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/by/:username',
    getApiBroadcastByUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/search',
    getApiBroadcastSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/:broadcastTournamentId',
    getApiBroadcastBroadcastTournamentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/:broadcastTournamentSlug/:broadcastRoundSlug/:broadcastRoundId',
    getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/reset',
    postApiBroadcastRoundBroadcastRoundIdResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/push',
    postApiBroadcastRoundBroadcastRoundIdPushHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/stream/broadcast/round/:broadcastRoundId.pgn',
    getApiStreamBroadcastRoundBroadcastRoundIdPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/stream/broadcast/tour/:broadcastTourId.pgn',
    getApiStreamBroadcastTourBroadcastTourIdPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/stream/broadcast/group/:broadcastGroupId.pgn',
    getApiStreamBroadcastGroupBroadcastGroupIdPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/round/:broadcastRoundId.pgn',
    getApiBroadcastRoundBroadcastRoundIdPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/:broadcastTournamentId.pgn',
    getApiBroadcastBroadcastTournamentIdPgnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/broadcast/my-rounds',
    getApiBroadcastMyRoundsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/fide/player/:playerId',
    getApiFidePlayerPlayerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/fide/player/:playerId/ratings',
    getApiFidePlayerPlayerIdRatingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/fide/player',
    getApiFidePlayerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/simul',
    getApiSimulHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/:teamId',
    getApiTeamTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/all',
    getApiTeamAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/of/:username',
    getApiTeamOfUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/search',
    getApiTeamSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/:teamId/users',
    getApiTeamTeamIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/:teamId/arena',
    getApiTeamTeamIdArenaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team/:teamId/requests',
    getApiTeamTeamIdRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/team/:teamId/request/:userId/accept',
    postApiTeamTeamIdRequestUserIdAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/team/:teamId/request/:userId/decline',
    postApiTeamTeamIdRequestUserIdDeclineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/team/:teamId/kick/:userId',
    postApiTeamTeamIdKickUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/streamer/live',
    getApiStreamerLiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/crosstable/:user1/:user2',
    getApiCrosstableUser1User2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/player/autocomplete',
    getApiPlayerAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username/note',
    getApiUserUsernameNoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/:username/note',
    postApiUserUsernameNoteHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rel/following',
    getApiRelFollowingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rel/follow/:username',
    postApiRelFollowUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rel/unfollow/:username',
    postApiRelUnfollowUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rel/block/:username',
    postApiRelBlockUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rel/unblock/:username',
    postApiRelUnblockUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/stream/event',
    getApiStreamEventHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/seek',
    postApiBoardSeekHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/board/game/stream/:gameId',
    getApiBoardGameStreamGameIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/move/:move',
    postApiBoardGameGameIdMoveMoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/board/game/:gameId/chat',
    getApiBoardGameGameIdChatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/chat',
    postApiBoardGameGameIdChatHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/abort',
    postApiBoardGameGameIdAbortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/resign',
    postApiBoardGameGameIdResignHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/draw/:accept',
    postApiBoardGameGameIdDrawAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/takeback/:accept',
    postApiBoardGameGameIdTakebackAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/claim-victory',
    postApiBoardGameGameIdClaimVictoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/claim-draw',
    postApiBoardGameGameIdClaimDrawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/board/game/:gameId/berserk',
    postApiBoardGameGameIdBerserkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bot/online',
    getApiBotOnlineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/account/upgrade',
    postApiBotAccountUpgradeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bot/game/stream/:gameId',
    getApiBotGameStreamGameIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/move/:move',
    postApiBotGameGameIdMoveMoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bot/game/:gameId/chat',
    getApiBotGameGameIdChatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/chat',
    postApiBotGameGameIdChatHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/abort',
    postApiBotGameGameIdAbortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/resign',
    postApiBotGameGameIdResignHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/draw/:accept',
    postApiBotGameGameIdDrawAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/takeback/:accept',
    postApiBotGameGameIdTakebackAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/claim-victory',
    postApiBotGameGameIdClaimVictoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bot/game/:gameId/claim-draw',
    postApiBotGameGameIdClaimDrawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/challenge',
    getApiChallengeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/challenge/:username',
    postApiChallengeUsernameHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/challenge/:challengeId/show',
    getApiChallengeChallengeIdShowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/challenge/:challengeId/accept',
    postApiChallengeChallengeIdAcceptHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/challenge/:challengeId/decline',
    postApiChallengeChallengeIdDeclineHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/challenge/:challengeId/cancel',
    postApiChallengeChallengeIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/challenge/ai',
    postApiChallengeAiHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/challenge/open',
    postApiChallengeOpenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/challenge/:gameId/start-clocks',
    postApiChallengeGameIdStartClocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bulk-pairing',
    getApiBulkPairingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bulk-pairing',
    postApiBulkPairingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bulk-pairing/:id/start-clocks',
    postApiBulkPairingIdStartClocksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bulk-pairing/:id',
    getApiBulkPairingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/bulk-pairing/:id',
    deleteApiBulkPairingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bulk-pairing/:id/games',
    getApiBulkPairingIdGamesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/round/:gameId/add-time/:seconds',
    postApiRoundGameIdAddTimeSecondsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/token/admin-challenge',
    postApiTokenAdminChallengeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cloud-eval',
    getApiCloudEvalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/external-engine',
    getApiExternalEngineHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/external-engine',
    postApiExternalEngineHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/external-engine/:id',
    getApiExternalEngineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/external-engine/:id',
    putApiExternalEngineIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/external-engine/:id',
    deleteApiExternalEngineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/external-engine/:id/analyse',
    postApiExternalEngineIdAnalyseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/external-engine/work',
    postApiExternalEngineWorkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/external-engine/work/:id',
    postApiExternalEngineWorkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/token',
    postApiTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/token',
    deleteApiTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/token/test',
    postApiTokenTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
