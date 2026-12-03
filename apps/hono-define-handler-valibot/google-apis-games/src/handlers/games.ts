import { Hono } from 'hono'
import {
  getGamesV1AchievementsHandler,
  postGamesV1AchievementsUpdateMultipleHandler,
  postGamesV1AchievementsAchievementIdIncrementHandler,
  postGamesV1AchievementsAchievementIdRevealHandler,
  postGamesV1AchievementsAchievementIdSetStepsAtLeastHandler,
  postGamesV1AchievementsAchievementIdUnlockHandler,
  postGamesV1ApplicationsGetEndPointHandler,
  postGamesV1ApplicationsPlayedHandler,
  getGamesV1ApplicationsApplicationIdHandler,
  getGamesV1ApplicationsApplicationIdVerifyHandler,
  getGamesV1EventDefinitionsHandler,
  getGamesV1EventsHandler,
  postGamesV1EventsHandler,
  getGamesV1LeaderboardsHandler,
  postGamesV1LeaderboardsScoresHandler,
  getGamesV1LeaderboardsLeaderboardIdHandler,
  postGamesV1LeaderboardsLeaderboardIdScoresHandler,
  getGamesV1LeaderboardsLeaderboardIdScoresCollectionHandler,
  getGamesV1LeaderboardsLeaderboardIdWindowCollectionHandler,
  getGamesV1MetagameConfigHandler,
  getGamesV1PlayersMeMultipleApplicationPlayerIdsHandler,
  getGamesV1PlayersMePlayersCollectionHandler,
  getGamesV1PlayersMeScopedIdsHandler,
  getGamesV1PlayersPlayerIdHandler,
  getGamesV1PlayersPlayerIdAchievementsHandler,
  getGamesV1PlayersPlayerIdCategoriesCollectionHandler,
  getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanHandler,
  getGamesV1PlayersPlayerIdSnapshotsHandler,
  getGamesV1RevisionsCheckHandler,
  getGamesV1SnapshotsSnapshotIdHandler,
  getGamesV1StatsHandler,
} from '../routes'

export const gamesHandler = new Hono()
  .get(
    '/games/v1/achievements',
    getGamesV1AchievementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/achievements/updateMultiple',
    postGamesV1AchievementsUpdateMultipleHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/achievements/:achievementId/increment',
    postGamesV1AchievementsAchievementIdIncrementHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/achievements/:achievementId/reveal',
    postGamesV1AchievementsAchievementIdRevealHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/achievements/:achievementId/setStepsAtLeast',
    postGamesV1AchievementsAchievementIdSetStepsAtLeastHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/achievements/:achievementId/unlock',
    postGamesV1AchievementsAchievementIdUnlockHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/applications/getEndPoint',
    postGamesV1ApplicationsGetEndPointHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/applications/played',
    postGamesV1ApplicationsPlayedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/applications/:applicationId',
    getGamesV1ApplicationsApplicationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/applications/:applicationId/verify',
    getGamesV1ApplicationsApplicationIdVerifyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/eventDefinitions',
    getGamesV1EventDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/events',
    getGamesV1EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/events',
    postGamesV1EventsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/leaderboards',
    getGamesV1LeaderboardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/leaderboards/scores',
    postGamesV1LeaderboardsScoresHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/leaderboards/:leaderboardId',
    getGamesV1LeaderboardsLeaderboardIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/games/v1/leaderboards/:leaderboardId/scores',
    postGamesV1LeaderboardsLeaderboardIdScoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/leaderboards/:leaderboardId/scores/:collection',
    getGamesV1LeaderboardsLeaderboardIdScoresCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/leaderboards/:leaderboardId/window/:collection',
    getGamesV1LeaderboardsLeaderboardIdWindowCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/metagameConfig',
    getGamesV1MetagameConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/players/me/multipleApplicationPlayerIds',
    getGamesV1PlayersMeMultipleApplicationPlayerIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/players/me/players/:collection',
    getGamesV1PlayersMePlayersCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/players/me/scopedIds',
    getGamesV1PlayersMeScopedIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/players/:playerId',
    getGamesV1PlayersPlayerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/players/:playerId/achievements',
    getGamesV1PlayersPlayerIdAchievementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/players/:playerId/categories/:collection',
    getGamesV1PlayersPlayerIdCategoriesCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/players/:playerId/leaderboards/:leaderboardId/scores/:timeSpan',
    getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/games/v1/players/:playerId/snapshots',
    getGamesV1PlayersPlayerIdSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/revisions/check',
    getGamesV1RevisionsCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/snapshots/:snapshotId',
    getGamesV1SnapshotsSnapshotIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/v1/stats',
    getGamesV1StatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
