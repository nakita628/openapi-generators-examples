import { Elysia, t } from 'elysia'
import {
  DiscordSettingsSchema,
  DiscoverSliderSchema,
  GotifySettingsSchema,
  JobSchema,
  LunaSeaSettingsSchema,
  MainSettingsSchema,
  NotificationEmailSettingsSchema,
  PlexConnectionSchema,
  PlexDeviceSchema,
  PlexLibrarySchema,
  PlexSettingsSchema,
  PublicSettingsSchema,
  PushbulletSettingsSchema,
  PushoverSettingsSchema,
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SlackSettingsSchema,
  SonarrSettingsSchema,
  TautulliSettingsSchema,
  TelegramSettingsSchema,
  WebPushSettingsSchema,
  WebhookSettingsSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    DiscordSettings: DiscordSettingsSchema,
    DiscoverSlider: DiscoverSliderSchema,
    GotifySettings: GotifySettingsSchema,
    Job: JobSchema,
    LunaSeaSettings: LunaSeaSettingsSchema,
    MainSettings: MainSettingsSchema,
    NotificationEmailSettings: NotificationEmailSettingsSchema,
    PlexConnection: PlexConnectionSchema,
    PlexDevice: PlexDeviceSchema,
    PlexLibrary: PlexLibrarySchema,
    PlexSettings: PlexSettingsSchema,
    PublicSettings: PublicSettingsSchema,
    PushbulletSettings: PushbulletSettingsSchema,
    PushoverSettings: PushoverSettingsSchema,
    RadarrSettings: RadarrSettingsSchema,
    ServiceProfile: ServiceProfileSchema,
    SlackSettings: SlackSettingsSchema,
    SonarrSettings: SonarrSettingsSchema,
    TautulliSettings: TautulliSettingsSchema,
    TelegramSettings: TelegramSettingsSchema,
    WebPushSettings: WebPushSettingsSchema,
    WebhookSettings: WebhookSettingsSchema,
  })
  .get('/settings/main', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MainSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get main settings',
      description: 'Retrieves all main settings in a JSON object.',
      operationId: 'getSettingsMain',
    },
  })
  .post('/settings/main', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MainSettings',
    response: { 200: 'MainSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update main settings',
      description: 'Updates main settings with the provided values.',
      operationId: 'postSettingsMain',
    },
  })
  .post('/settings/main/regenerate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MainSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get main settings with newly-generated API key',
      description: 'Returns main settings in a JSON object, using the new API key.',
      operationId: 'postSettingsMainRegenerate',
    },
  })
  .get('/settings/plex', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PlexSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Plex settings',
      description: 'Retrieves current Plex settings.',
      operationId: 'getSettingsPlex',
    },
  })
  .post('/settings/plex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlexSettings',
    response: { 200: 'PlexSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Plex settings',
      description: 'Updates Plex settings with the provided values.',
      operationId: 'postSettingsPlex',
    },
  })
  .get('/settings/plex/library', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getSettingsPlexLibraryQuery,
    response: { 200: SettingsModel.getSettingsPlexLibraryResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get Plex libraries',
      description: 'Returns a list of Plex libraries in a JSON array.',
      operationId: 'getSettingsPlexLibrary',
    },
  })
  .get('/settings/plex/sync', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsPlexSyncResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get status of full Plex library scan',
      description: 'Returns scan progress in a JSON array.',
      operationId: 'getSettingsPlexSync',
    },
  })
  .post('/settings/plex/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.postSettingsPlexSyncBody,
    response: { 200: SettingsModel.postSettingsPlexSyncResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Start full Plex library scan',
      description: 'Runs a full Plex library scan and returns the progress in a JSON array.',
      operationId: 'postSettingsPlexSync',
    },
  })
  .get('/settings/plex/devices/servers', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsPlexDevicesServersResponse200 },
    detail: {
      tags: ['settings'],
      summary: "Gets the user's available Plex servers",
      description: 'Returns a list of available Plex servers and their connectivity state',
      operationId: 'getSettingsPlexDevicesServers',
    },
  })
  .get('/settings/plex/users', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsPlexUsersResponse200 },
    detail: {
      tags: ['settings', 'users'],
      summary: 'Get Plex users',
      description:
        'Returns a list of Plex users in a JSON array.\n\nRequires the `MANAGE_USERS` permission.\n',
      operationId: 'getSettingsPlexUsers',
    },
  })
  .get('/settings/tautulli', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TautulliSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Tautulli settings',
      description: 'Retrieves current Tautulli settings.',
      operationId: 'getSettingsTautulli',
    },
  })
  .post('/settings/tautulli', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TautulliSettings',
    response: { 200: 'TautulliSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Tautulli settings',
      description: 'Updates Tautulli settings with the provided values.',
      operationId: 'postSettingsTautulli',
    },
  })
  .get('/settings/radarr', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsRadarrResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get Radarr settings',
      description: 'Returns all Radarr settings in a JSON array.',
      operationId: 'getSettingsRadarr',
    },
  })
  .post('/settings/radarr', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RadarrSettings',
    response: { 201: 'RadarrSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Create Radarr instance',
      description: 'Creates a new Radarr instance from the request body.',
      operationId: 'postSettingsRadarr',
    },
  })
  .post('/settings/radarr/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.postSettingsRadarrTestBody,
    response: { 200: SettingsModel.postSettingsRadarrTestResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Test Radarr configuration',
      description:
        'Tests if the Radarr configuration is valid. Returns profiles and root folders on success.',
      operationId: 'postSettingsRadarrTest',
    },
  })
  .put('/settings/radarr/:radarrId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.putSettingsRadarrByRadarrIdParams,
    body: 'RadarrSettings',
    response: { 200: 'RadarrSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Radarr instance',
      description: 'Updates an existing Radarr instance with the provided values.',
      operationId: 'putSettingsRadarrByRadarrId',
    },
  })
  .delete('/settings/radarr/:radarrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsRadarrByRadarrIdParams,
    response: { 200: 'RadarrSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Delete Radarr instance',
      description: 'Deletes an existing Radarr instance based on the radarrId parameter.',
      operationId: 'deleteSettingsRadarrByRadarrId',
    },
  })
  .get('/settings/radarr/:radarrId/profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsRadarrByRadarrIdProfilesParams,
    response: { 200: SettingsModel.getSettingsRadarrByRadarrIdProfilesResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get available Radarr profiles',
      description:
        'Returns a list of profiles available on the Radarr server instance in a JSON array.',
      operationId: 'getSettingsRadarrByRadarrIdProfiles',
    },
  })
  .get('/settings/sonarr', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsSonarrResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get Sonarr settings',
      description: 'Returns all Sonarr settings in a JSON array.',
      operationId: 'getSettingsSonarr',
    },
  })
  .post('/settings/sonarr', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SonarrSettings',
    response: { 201: 'SonarrSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Create Sonarr instance',
      description: 'Creates a new Sonarr instance from the request body.',
      operationId: 'postSettingsSonarr',
    },
  })
  .post('/settings/sonarr/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.postSettingsSonarrTestBody,
    response: { 200: SettingsModel.postSettingsSonarrTestResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Test Sonarr configuration',
      description:
        'Tests if the Sonarr configuration is valid. Returns profiles and root folders on success.',
      operationId: 'postSettingsSonarrTest',
    },
  })
  .put('/settings/sonarr/:sonarrId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.putSettingsSonarrBySonarrIdParams,
    body: 'SonarrSettings',
    response: { 200: 'SonarrSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Sonarr instance',
      description: 'Updates an existing Sonarr instance with the provided values.',
      operationId: 'putSettingsSonarrBySonarrId',
    },
  })
  .delete('/settings/sonarr/:sonarrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsSonarrBySonarrIdParams,
    response: { 200: 'SonarrSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Delete Sonarr instance',
      description: 'Deletes an existing Sonarr instance based on the sonarrId parameter.',
      operationId: 'deleteSettingsSonarrBySonarrId',
    },
  })
  .get('/settings/public', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PublicSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get public settings',
      description:
        'Returns settings that are not protected or sensitive. Mainly used to determine if the application has been configured for the first time.',
      operationId: 'getSettingsPublic',
    },
  })
  .post('/settings/initialize', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PublicSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Initialize application',
      description:
        'Sets the app as initialized, allowing the user to navigate to pages other than the setup page.',
      operationId: 'postSettingsInitialize',
    },
  })
  .get('/settings/jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsJobsResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get scheduled jobs',
      description:
        'Returns list of all scheduled jobs and details about their next execution time in a JSON array.',
      operationId: 'getSettingsJobs',
    },
  })
  .post('/settings/jobs/:jobId/run', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.postSettingsJobsByJobIdRunParams,
    response: { 200: 'Job' },
    detail: {
      tags: ['settings'],
      summary: 'Invoke a specific job',
      description: 'Invokes a specific job to run. Will return the new job status in JSON format.',
      operationId: 'postSettingsJobsByJobIdRun',
    },
  })
  .post('/settings/jobs/:jobId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.postSettingsJobsByJobIdCancelParams,
    response: { 200: 'Job' },
    detail: {
      tags: ['settings'],
      summary: 'Cancel a specific job',
      description: 'Cancels a specific job. Will return the new job status in JSON format.',
      operationId: 'postSettingsJobsByJobIdCancel',
    },
  })
  .post('/settings/jobs/:jobId/schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.postSettingsJobsByJobIdScheduleParams,
    body: SettingsModel.postSettingsJobsByJobIdScheduleBody,
    response: { 200: 'Job' },
    detail: {
      tags: ['settings'],
      summary: 'Modify job schedule',
      description:
        'Re-registers the job with the schedule specified. Will return the job in JSON format.',
      operationId: 'postSettingsJobsByJobIdSchedule',
    },
  })
  .get('/settings/cache', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsCacheResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get a list of active caches',
      description: 'Retrieves a list of all active caches and their current stats.',
      operationId: 'getSettingsCache',
    },
  })
  .post('/settings/cache/:cacheId/flush', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.postSettingsCacheByCacheIdFlushParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Flush a specific cache',
      description: 'Flushes all data from the cache ID provided',
      operationId: 'postSettingsCacheByCacheIdFlush',
    },
  })
  .get('/settings/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getSettingsLogsQuery,
    response: { 200: SettingsModel.getSettingsLogsResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Returns logs',
      description: 'Returns list of all log items and details',
      operationId: 'getSettingsLogs',
    },
  })
  .get('/settings/notifications/email', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NotificationEmailSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get email notification settings',
      description: 'Returns current email notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsEmail',
    },
  })
  .post('/settings/notifications/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationEmailSettings',
    response: { 200: 'NotificationEmailSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update email notification settings',
      description: 'Updates email notification settings with provided values',
      operationId: 'postSettingsNotificationsEmail',
    },
  })
  .post('/settings/notifications/email/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationEmailSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test email settings',
      description: 'Sends a test notification to the email agent.',
      operationId: 'postSettingsNotificationsEmailTest',
    },
  })
  .get('/settings/notifications/discord', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DiscordSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Discord notification settings',
      description: 'Returns current Discord notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsDiscord',
    },
  })
  .post('/settings/notifications/discord', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiscordSettings',
    response: { 200: 'DiscordSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Discord notification settings',
      description: 'Updates Discord notification settings with the provided values.',
      operationId: 'postSettingsNotificationsDiscord',
    },
  })
  .post('/settings/notifications/discord/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiscordSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test Discord settings',
      description: 'Sends a test notification to the Discord agent.',
      operationId: 'postSettingsNotificationsDiscordTest',
    },
  })
  .get('/settings/notifications/lunasea', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LunaSeaSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get LunaSea notification settings',
      description: 'Returns current LunaSea notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsLunasea',
    },
  })
  .post('/settings/notifications/lunasea', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LunaSeaSettings',
    response: { 200: 'LunaSeaSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update LunaSea notification settings',
      description: 'Updates LunaSea notification settings with the provided values.',
      operationId: 'postSettingsNotificationsLunasea',
    },
  })
  .post('/settings/notifications/lunasea/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LunaSeaSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test LunaSea settings',
      description: 'Sends a test notification to the LunaSea agent.',
      operationId: 'postSettingsNotificationsLunaseaTest',
    },
  })
  .get('/settings/notifications/pushbullet', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PushbulletSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Pushbullet notification settings',
      description: 'Returns current Pushbullet notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsPushbullet',
    },
  })
  .post('/settings/notifications/pushbullet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PushbulletSettings',
    response: { 200: 'PushbulletSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Pushbullet notification settings',
      description: 'Update Pushbullet notification settings with the provided values.',
      operationId: 'postSettingsNotificationsPushbullet',
    },
  })
  .post('/settings/notifications/pushbullet/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PushbulletSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test Pushbullet settings',
      description: 'Sends a test notification to the Pushbullet agent.',
      operationId: 'postSettingsNotificationsPushbulletTest',
    },
  })
  .get('/settings/notifications/pushover', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PushoverSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Pushover notification settings',
      description: 'Returns current Pushover notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsPushover',
    },
  })
  .post('/settings/notifications/pushover', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PushoverSettings',
    response: { 200: 'PushoverSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Pushover notification settings',
      description: 'Update Pushover notification settings with the provided values.',
      operationId: 'postSettingsNotificationsPushover',
    },
  })
  .post('/settings/notifications/pushover/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PushoverSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test Pushover settings',
      description: 'Sends a test notification to the Pushover agent.',
      operationId: 'postSettingsNotificationsPushoverTest',
    },
  })
  .get('/settings/notifications/pushover/sounds', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getSettingsNotificationsPushoverSoundsQuery,
    response: { 200: SettingsModel.getSettingsNotificationsPushoverSoundsResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get Pushover sounds',
      description: 'Returns valid Pushover sound options in a JSON array.',
      operationId: 'getSettingsNotificationsPushoverSounds',
    },
  })
  .get('/settings/notifications/gotify', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GotifySettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Gotify notification settings',
      description: 'Returns current Gotify notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsGotify',
    },
  })
  .post('/settings/notifications/gotify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GotifySettings',
    response: { 200: 'GotifySettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Gotify notification settings',
      description: 'Update Gotify notification settings with the provided values.',
      operationId: 'postSettingsNotificationsGotify',
    },
  })
  .post('/settings/notifications/gotify/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GotifySettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test Gotify settings',
      description: 'Sends a test notification to the Gotify agent.',
      operationId: 'postSettingsNotificationsGotifyTest',
    },
  })
  .get('/settings/notifications/slack', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SlackSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Slack notification settings',
      description: 'Returns current Slack notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsSlack',
    },
  })
  .post('/settings/notifications/slack', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SlackSettings',
    response: { 200: 'SlackSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Slack notification settings',
      description: 'Updates Slack notification settings with the provided values.',
      operationId: 'postSettingsNotificationsSlack',
    },
  })
  .post('/settings/notifications/slack/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SlackSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test Slack settings',
      description: 'Sends a test notification to the Slack agent.',
      operationId: 'postSettingsNotificationsSlackTest',
    },
  })
  .get('/settings/notifications/telegram', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TelegramSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Telegram notification settings',
      description: 'Returns current Telegram notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsTelegram',
    },
  })
  .post('/settings/notifications/telegram', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TelegramSettings',
    response: { 200: 'TelegramSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Telegram notification settings',
      description: 'Update Telegram notification settings with the provided values.',
      operationId: 'postSettingsNotificationsTelegram',
    },
  })
  .post('/settings/notifications/telegram/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TelegramSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test Telegram settings',
      description: 'Sends a test notification to the Telegram agent.',
      operationId: 'postSettingsNotificationsTelegramTest',
    },
  })
  .get('/settings/notifications/webpush', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebPushSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get Web Push notification settings',
      description: 'Returns current Web Push notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsWebpush',
    },
  })
  .post('/settings/notifications/webpush', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebPushSettings',
    response: { 200: 'WebPushSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update Web Push notification settings',
      description: 'Updates Web Push notification settings with the provided values.',
      operationId: 'postSettingsNotificationsWebpush',
    },
  })
  .post('/settings/notifications/webpush/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebPushSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test Web Push settings',
      description: 'Sends a test notification to the Web Push agent.',
      operationId: 'postSettingsNotificationsWebpushTest',
    },
  })
  .get('/settings/notifications/webhook', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebhookSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Get webhook notification settings',
      description: 'Returns current webhook notification settings in a JSON object.',
      operationId: 'getSettingsNotificationsWebhook',
    },
  })
  .post('/settings/notifications/webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookSettings',
    response: { 200: 'WebhookSettings' },
    detail: {
      tags: ['settings'],
      summary: 'Update webhook notification settings',
      description: 'Updates webhook notification settings with the provided values.',
      operationId: 'postSettingsNotificationsWebhook',
    },
  })
  .post('/settings/notifications/webhook/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Test webhook settings',
      description: 'Sends a test notification to the webhook agent.',
      operationId: 'postSettingsNotificationsWebhookTest',
    },
  })
  .get('/settings/discover', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsDiscoverResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get all discover sliders',
      description: 'Returns all discovery sliders. Built-in and custom made.',
      operationId: 'getSettingsDiscover',
    },
  })
  .post('/settings/discover', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.postSettingsDiscoverBody,
    response: { 200: SettingsModel.postSettingsDiscoverResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Batch update all sliders.',
      description:
        'Batch update all sliders at once. Should also be used for creation. Will only update sliders provided\nand will not delete any sliders not present in the request. If a slider is missing a required field,\nit will be ignored. Requires the `ADMIN` permission.\n',
      operationId: 'postSettingsDiscover',
    },
  })
  .put('/settings/discover/:sliderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.putSettingsDiscoverBySliderIdParams,
    body: SettingsModel.putSettingsDiscoverBySliderIdBody,
    response: { 200: 'DiscoverSlider' },
    detail: {
      tags: ['settings'],
      summary: 'Update a single slider',
      description:
        'Updates a single slider and return the newly updated slider. Requires the `ADMIN` permission.\n',
      operationId: 'putSettingsDiscoverBySliderId',
    },
  })
  .delete('/settings/discover/:sliderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsDiscoverBySliderIdParams,
    response: { 200: 'DiscoverSlider' },
    detail: {
      tags: ['settings'],
      summary: 'Delete slider by ID',
      description:
        'Deletes the slider with the provided sliderId. Requires the `ADMIN` permission.',
      operationId: 'deleteSettingsDiscoverBySliderId',
    },
  })
  .post('/settings/discover/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.postSettingsDiscoverAddBody,
    response: { 200: 'DiscoverSlider' },
    detail: {
      tags: ['settings'],
      summary: 'Add a new slider',
      description:
        'Add a single slider and return the newly created slider. Requires the `ADMIN` permission.\n',
      operationId: 'postSettingsDiscoverAdd',
    },
  })
  .get('/settings/discover/reset', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Reset all discover sliders',
      description:
        'Resets all discovery sliders to the default values. Requires the `ADMIN` permission.',
      operationId: 'getSettingsDiscoverReset',
    },
  })
  .get('/settings/about', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsAboutResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get server stats',
      description: 'Returns current server stats in a JSON object.',
      operationId: 'getSettingsAbout',
    },
  })
