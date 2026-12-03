import { Hono } from 'hono'
import {
  postGamesV1managementAchievementsResetHandler,
  postGamesV1managementAchievementsResetAllForAllPlayersHandler,
  postGamesV1managementAchievementsResetMultipleForAllPlayersHandler,
  postGamesV1managementAchievementsAchievementIdResetHandler,
  postGamesV1managementAchievementsAchievementIdResetForAllPlayersHandler,
  getGamesV1managementApplicationsApplicationIdPlayersHiddenHandler,
  postGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler,
  deleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler,
  postGamesV1managementEventsResetHandler,
  postGamesV1managementEventsResetAllForAllPlayersHandler,
  postGamesV1managementEventsResetMultipleForAllPlayersHandler,
  postGamesV1managementEventsEventIdResetHandler,
  postGamesV1managementEventsEventIdResetForAllPlayersHandler,
  postGamesV1managementLeaderboardsLeaderboardIdScoresResetHandler,
  postGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersHandler,
  postGamesV1managementScoresResetHandler,
  postGamesV1managementScoresResetAllForAllPlayersHandler,
  postGamesV1managementScoresResetMultipleForAllPlayersHandler,
} from '../routes'

export const gamesHandler = new Hono()
  .post(
    '/games/v1management/achievements/reset',
    postGamesV1managementAchievementsResetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/achievements/resetAllForAllPlayers',
    postGamesV1managementAchievementsResetAllForAllPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/achievements/resetMultipleForAllPlayers',
    postGamesV1managementAchievementsResetMultipleForAllPlayersHandler(
      async (c, { query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/games/v1management/achievements/:achievementId/reset',
    postGamesV1managementAchievementsAchievementIdResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/achievements/:achievementId/resetForAllPlayers',
    postGamesV1managementAchievementsAchievementIdResetForAllPlayersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/games/v1management/applications/:applicationId/players/hidden',
    getGamesV1managementApplicationsApplicationIdPlayersHiddenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/games/v1management/applications/:applicationId/players/hidden/:playerId',
    postGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/games/v1management/applications/:applicationId/players/hidden/:playerId',
    deleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/games/v1management/events/reset',
    postGamesV1managementEventsResetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/events/resetAllForAllPlayers',
    postGamesV1managementEventsResetAllForAllPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/events/resetMultipleForAllPlayers',
    postGamesV1managementEventsResetMultipleForAllPlayersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/events/:eventId/reset',
    postGamesV1managementEventsEventIdResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/events/:eventId/resetForAllPlayers',
    postGamesV1managementEventsEventIdResetForAllPlayersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/leaderboards/:leaderboardId/scores/reset',
    postGamesV1managementLeaderboardsLeaderboardIdScoresResetHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/games/v1management/leaderboards/:leaderboardId/scores/resetForAllPlayers',
    postGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/games/v1management/scores/reset',
    postGamesV1managementScoresResetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/scores/resetAllForAllPlayers',
    postGamesV1managementScoresResetAllForAllPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1management/scores/resetMultipleForAllPlayers',
    postGamesV1managementScoresResetMultipleForAllPlayersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
