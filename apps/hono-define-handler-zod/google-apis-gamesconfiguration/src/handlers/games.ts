import { Hono } from 'hono'
import {
  getGamesV1configurationAchievementsAchievementIdHandler,
  putGamesV1configurationAchievementsAchievementIdHandler,
  deleteGamesV1configurationAchievementsAchievementIdHandler,
  getGamesV1configurationApplicationsApplicationIdAchievementsHandler,
  postGamesV1configurationApplicationsApplicationIdAchievementsHandler,
  getGamesV1configurationApplicationsApplicationIdLeaderboardsHandler,
  postGamesV1configurationApplicationsApplicationIdLeaderboardsHandler,
  getGamesV1configurationLeaderboardsLeaderboardIdHandler,
  putGamesV1configurationLeaderboardsLeaderboardIdHandler,
  deleteGamesV1configurationLeaderboardsLeaderboardIdHandler,
} from '../routes'

export const gamesHandler = new Hono()
  .get(
    '/games/v1configuration/achievements/:achievementId',
    getGamesV1configurationAchievementsAchievementIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/games/v1configuration/achievements/:achievementId',
    putGamesV1configurationAchievementsAchievementIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/games/v1configuration/achievements/:achievementId',
    deleteGamesV1configurationAchievementsAchievementIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1configuration/applications/:applicationId/achievements',
    getGamesV1configurationApplicationsApplicationIdAchievementsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/games/v1configuration/applications/:applicationId/achievements',
    postGamesV1configurationApplicationsApplicationIdAchievementsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/games/v1configuration/applications/:applicationId/leaderboards',
    getGamesV1configurationApplicationsApplicationIdLeaderboardsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/games/v1configuration/applications/:applicationId/leaderboards',
    postGamesV1configurationApplicationsApplicationIdLeaderboardsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/games/v1configuration/leaderboards/:leaderboardId',
    getGamesV1configurationLeaderboardsLeaderboardIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/games/v1configuration/leaderboards/:leaderboardId',
    putGamesV1configurationLeaderboardsLeaderboardIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/games/v1configuration/leaderboards/:leaderboardId',
    deleteGamesV1configurationLeaderboardsLeaderboardIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
