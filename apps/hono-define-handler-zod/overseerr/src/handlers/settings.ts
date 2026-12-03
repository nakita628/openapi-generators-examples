import { Hono } from 'hono'
import {
  getSettingsMainHandler,
  postSettingsMainHandler,
  postSettingsMainRegenerateHandler,
  getSettingsPlexHandler,
  postSettingsPlexHandler,
  getSettingsPlexLibraryHandler,
  getSettingsPlexSyncHandler,
  postSettingsPlexSyncHandler,
  getSettingsPlexDevicesServersHandler,
  getSettingsPlexUsersHandler,
  getSettingsTautulliHandler,
  postSettingsTautulliHandler,
  getSettingsRadarrHandler,
  postSettingsRadarrHandler,
  postSettingsRadarrTestHandler,
  putSettingsRadarrRadarrIdHandler,
  deleteSettingsRadarrRadarrIdHandler,
  getSettingsRadarrRadarrIdProfilesHandler,
  getSettingsSonarrHandler,
  postSettingsSonarrHandler,
  postSettingsSonarrTestHandler,
  putSettingsSonarrSonarrIdHandler,
  deleteSettingsSonarrSonarrIdHandler,
  getSettingsPublicHandler,
  postSettingsInitializeHandler,
  getSettingsJobsHandler,
  postSettingsJobsJobIdRunHandler,
  postSettingsJobsJobIdCancelHandler,
  postSettingsJobsJobIdScheduleHandler,
  getSettingsCacheHandler,
  postSettingsCacheCacheIdFlushHandler,
  getSettingsLogsHandler,
  getSettingsNotificationsEmailHandler,
  postSettingsNotificationsEmailHandler,
  postSettingsNotificationsEmailTestHandler,
  getSettingsNotificationsDiscordHandler,
  postSettingsNotificationsDiscordHandler,
  postSettingsNotificationsDiscordTestHandler,
  getSettingsNotificationsLunaseaHandler,
  postSettingsNotificationsLunaseaHandler,
  postSettingsNotificationsLunaseaTestHandler,
  getSettingsNotificationsPushbulletHandler,
  postSettingsNotificationsPushbulletHandler,
  postSettingsNotificationsPushbulletTestHandler,
  getSettingsNotificationsPushoverHandler,
  postSettingsNotificationsPushoverHandler,
  postSettingsNotificationsPushoverTestHandler,
  getSettingsNotificationsPushoverSoundsHandler,
  getSettingsNotificationsGotifyHandler,
  postSettingsNotificationsGotifyHandler,
  postSettingsNotificationsGotifyTestHandler,
  getSettingsNotificationsSlackHandler,
  postSettingsNotificationsSlackHandler,
  postSettingsNotificationsSlackTestHandler,
  getSettingsNotificationsTelegramHandler,
  postSettingsNotificationsTelegramHandler,
  postSettingsNotificationsTelegramTestHandler,
  getSettingsNotificationsWebpushHandler,
  postSettingsNotificationsWebpushHandler,
  postSettingsNotificationsWebpushTestHandler,
  getSettingsNotificationsWebhookHandler,
  postSettingsNotificationsWebhookHandler,
  postSettingsNotificationsWebhookTestHandler,
  getSettingsDiscoverHandler,
  postSettingsDiscoverHandler,
  putSettingsDiscoverSliderIdHandler,
  deleteSettingsDiscoverSliderIdHandler,
  postSettingsDiscoverAddHandler,
  getSettingsDiscoverResetHandler,
  getSettingsAboutHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/main',
    getSettingsMainHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/main',
    postSettingsMainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/main/regenerate',
    postSettingsMainRegenerateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/plex',
    getSettingsPlexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/plex',
    postSettingsPlexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/plex/library',
    getSettingsPlexLibraryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/plex/sync',
    getSettingsPlexSyncHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/plex/sync',
    postSettingsPlexSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/plex/devices/servers',
    getSettingsPlexDevicesServersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/plex/users',
    getSettingsPlexUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/tautulli',
    getSettingsTautulliHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/tautulli',
    postSettingsTautulliHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/radarr',
    getSettingsRadarrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/radarr',
    postSettingsRadarrHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/radarr/test',
    postSettingsRadarrTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/radarr/:radarrId',
    putSettingsRadarrRadarrIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/radarr/:radarrId',
    deleteSettingsRadarrRadarrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/radarr/:radarrId/profiles',
    getSettingsRadarrRadarrIdProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/sonarr',
    getSettingsSonarrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/sonarr',
    postSettingsSonarrHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/sonarr/test',
    postSettingsSonarrTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/sonarr/:sonarrId',
    putSettingsSonarrSonarrIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/sonarr/:sonarrId',
    deleteSettingsSonarrSonarrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/public',
    getSettingsPublicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/initialize',
    postSettingsInitializeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/jobs',
    getSettingsJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/jobs/:jobId/run',
    postSettingsJobsJobIdRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/jobs/:jobId/cancel',
    postSettingsJobsJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/jobs/:jobId/schedule',
    postSettingsJobsJobIdScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/cache',
    getSettingsCacheHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/cache/:cacheId/flush',
    postSettingsCacheCacheIdFlushHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/logs',
    getSettingsLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/email',
    getSettingsNotificationsEmailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/email',
    postSettingsNotificationsEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/email/test',
    postSettingsNotificationsEmailTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/discord',
    getSettingsNotificationsDiscordHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/discord',
    postSettingsNotificationsDiscordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/discord/test',
    postSettingsNotificationsDiscordTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/lunasea',
    getSettingsNotificationsLunaseaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/lunasea',
    postSettingsNotificationsLunaseaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/lunasea/test',
    postSettingsNotificationsLunaseaTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/pushbullet',
    getSettingsNotificationsPushbulletHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/pushbullet',
    postSettingsNotificationsPushbulletHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/pushbullet/test',
    postSettingsNotificationsPushbulletTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/pushover',
    getSettingsNotificationsPushoverHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/pushover',
    postSettingsNotificationsPushoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/pushover/test',
    postSettingsNotificationsPushoverTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/pushover/sounds',
    getSettingsNotificationsPushoverSoundsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/gotify',
    getSettingsNotificationsGotifyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/gotify',
    postSettingsNotificationsGotifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/gotify/test',
    postSettingsNotificationsGotifyTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/slack',
    getSettingsNotificationsSlackHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/slack',
    postSettingsNotificationsSlackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/slack/test',
    postSettingsNotificationsSlackTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/telegram',
    getSettingsNotificationsTelegramHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/telegram',
    postSettingsNotificationsTelegramHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/telegram/test',
    postSettingsNotificationsTelegramTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/webpush',
    getSettingsNotificationsWebpushHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/webpush',
    postSettingsNotificationsWebpushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/webpush/test',
    postSettingsNotificationsWebpushTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/notifications/webhook',
    getSettingsNotificationsWebhookHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/webhook',
    postSettingsNotificationsWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/notifications/webhook/test',
    postSettingsNotificationsWebhookTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/discover',
    getSettingsDiscoverHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/discover',
    postSettingsDiscoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/discover/:sliderId',
    putSettingsDiscoverSliderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/discover/:sliderId',
    deleteSettingsDiscoverSliderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/discover/add',
    postSettingsDiscoverAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/discover/reset',
    getSettingsDiscoverResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/about',
    getSettingsAboutHandler(async (c) => { throw new Error('Not implemented') }),
  )
