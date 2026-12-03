import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DiscordSettingsSchema,
  DiscoverSliderSchema,
  GotifySettingsSchema,
  JobSchema,
  LunaSeaSettingsSchema,
  MainSettingsSchema,
  NotificationEmailSettingsSchema,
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
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsMain: t.procedure.output(MainSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsMain: t.procedure
    .input(MainSettingsSchema)
    .output(MainSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMainRegenerate: t.procedure.output(MainSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsPlex: t.procedure.output(PlexSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsPlex: t.procedure
    .input(PlexSettingsSchema)
    .output(PlexSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexLibrary: t.procedure
    .input(type({ 'sync?': 'string | null', 'enable?': 'string | null' }))
    .output(type(PlexLibrarySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexSync: t.procedure
    .output(
      type({
        'running?': 'boolean',
        'progress?': 'number',
        'total?': 'number',
        'currentLibrary?': PlexLibrarySchema,
        'libraries?': type(PlexLibrarySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsPlexSync: t.procedure
    .input(type({ 'cancel?': 'boolean', 'start?': 'boolean' }))
    .output(
      type({
        'running?': 'boolean',
        'progress?': 'number',
        'total?': 'number',
        'currentLibrary?': PlexLibrarySchema,
        'libraries?': type(PlexLibrarySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexDevicesServers: t.procedure.output(type(PlexDeviceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsPlexUsers: t.procedure
    .output(
      type(
        type({
          'id?': 'string',
          'title?': 'string',
          'username?': 'string',
          'email?': 'string',
          'thumb?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTautulli: t.procedure.output(TautulliSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsTautulli: t.procedure
    .input(TautulliSettingsSchema)
    .output(TautulliSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRadarr: t.procedure.output(type(RadarrSettingsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsRadarr: t.procedure
    .input(RadarrSettingsSchema)
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsRadarrTest: t.procedure
    .input(
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    )
    .output(type({ 'profiles?': type(ServiceProfileSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsRadarrRadarrId: t.procedure
    .input(
      type({
        radarrId: 'number.integer',
        'id?': 'number',
        name: 'string',
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
        activeProfileId: 'number',
        activeProfileName: 'string',
        activeDirectory: 'string',
        is4k: 'boolean',
        minimumAvailability: 'string',
        isDefault: 'boolean',
        'externalUrl?': 'string',
        'syncEnabled?': 'boolean',
        'preventSearch?': 'boolean',
      }),
    )
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsRadarrRadarrId: t.procedure
    .input(type({ radarrId: 'number.integer' }))
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRadarrRadarrIdProfiles: t.procedure
    .input(type({ radarrId: 'number.integer' }))
    .output(type(ServiceProfileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsSonarr: t.procedure.output(type(SonarrSettingsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsSonarr: t.procedure
    .input(SonarrSettingsSchema)
    .output(SonarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSonarrTest: t.procedure
    .input(
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    )
    .output(type({ 'profiles?': type(ServiceProfileSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsSonarrSonarrId: t.procedure
    .input(
      type({
        sonarrId: 'number.integer',
        'id?': 'number',
        name: 'string',
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
        activeProfileId: 'number',
        activeProfileName: 'string',
        activeDirectory: 'string',
        'activeLanguageProfileId?': 'number',
        'activeAnimeProfileId?': 'number | null',
        'activeAnimeLanguageProfileId?': 'number | null',
        'activeAnimeProfileName?': 'string | null',
        'activeAnimeDirectory?': 'string | null',
        is4k: 'boolean',
        enableSeasonFolders: 'boolean',
        isDefault: 'boolean',
        'externalUrl?': 'string',
        'syncEnabled?': 'boolean',
        'preventSearch?': 'boolean',
      }),
    )
    .output(SonarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsSonarrSonarrId: t.procedure
    .input(type({ sonarrId: 'number.integer' }))
    .output(SonarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPublic: t.procedure.output(PublicSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsInitialize: t.procedure.output(PublicSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsJobs: t.procedure.output(type(JobSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsJobsJobIdRun: t.procedure
    .input(type({ jobId: 'string' }))
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdCancel: t.procedure
    .input(type({ jobId: 'string' }))
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdSchedule: t.procedure
    .input(type({ jobId: 'string', 'schedule?': 'string' }))
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCache: t.procedure
    .output(
      type({
        'imageCache?': type({ 'tmdb?': type({ 'size?': 'number', 'imageCount?': 'number' }) }),
        'apiCaches?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'stats?': type({
              'hits?': 'number',
              'misses?': 'number',
              'keys?': 'number',
              'ksize?': 'number',
              'vsize?': 'number',
            }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCacheCacheIdFlush: t.procedure.input(type({ cacheId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsLogs: t.procedure
    .input(
      type({
        'take?': 'number | null',
        'skip?': 'number | null',
        'filter?': "'debug' | 'info' | 'warn' | 'error' | null",
        'search?': 'string | null',
      }),
    )
    .output(
      type(
        type({
          'label?': 'string',
          'level?': 'string',
          'message?': 'string',
          'timestamp?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsEmail: t.procedure.output(NotificationEmailSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsEmail: t.procedure
    .input(NotificationEmailSettingsSchema)
    .output(NotificationEmailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsEmailTest: t.procedure
    .input(NotificationEmailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsDiscord: t.procedure.output(DiscordSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsDiscord: t.procedure
    .input(DiscordSettingsSchema)
    .output(DiscordSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsDiscordTest: t.procedure.input(DiscordSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsLunasea: t.procedure.output(LunaSeaSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsLunasea: t.procedure
    .input(LunaSeaSettingsSchema)
    .output(LunaSeaSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsLunaseaTest: t.procedure.input(LunaSeaSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsPushbullet: t.procedure.output(PushbulletSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsPushbullet: t.procedure
    .input(PushbulletSettingsSchema)
    .output(PushbulletSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushbulletTest: t.procedure
    .input(PushbulletSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsPushover: t.procedure.output(PushoverSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsPushover: t.procedure
    .input(PushoverSettingsSchema)
    .output(PushoverSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushoverTest: t.procedure.input(PushoverSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsPushoverSounds: t.procedure
    .input(type({ token: 'string' }))
    .output(type(type({ 'name?': 'string', 'description?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsGotify: t.procedure.output(GotifySettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsGotify: t.procedure
    .input(GotifySettingsSchema)
    .output(GotifySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsGotifyTest: t.procedure.input(GotifySettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsSlack: t.procedure.output(SlackSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsSlack: t.procedure
    .input(SlackSettingsSchema)
    .output(SlackSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsSlackTest: t.procedure.input(SlackSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsTelegram: t.procedure.output(TelegramSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsTelegram: t.procedure
    .input(TelegramSettingsSchema)
    .output(TelegramSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsTelegramTest: t.procedure.input(TelegramSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsWebpush: t.procedure.output(WebPushSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsWebpush: t.procedure
    .input(WebPushSettingsSchema)
    .output(WebPushSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebpushTest: t.procedure.input(WebPushSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsWebhook: t.procedure.output(WebhookSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsWebhook: t.procedure
    .input(WebhookSettingsSchema)
    .output(WebhookSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebhookTest: t.procedure.input(WebhookSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsDiscover: t.procedure.output(type(DiscoverSliderSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsDiscover: t.procedure
    .input(type(DiscoverSliderSchema).array())
    .output(type(DiscoverSliderSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsDiscoverSliderId: t.procedure
    .input(type({ sliderId: 'number', 'title?': 'string', 'type?': 'number', 'data?': 'string' }))
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsDiscoverSliderId: t.procedure
    .input(type({ sliderId: 'number' }))
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDiscoverAdd: t.procedure
    .input(type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' }))
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsDiscoverReset: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsAbout: t.procedure
    .output(
      type({
        'version?': 'string',
        'totalRequests?': 'number',
        'totalMediaItems?': 'number',
        'tz?': 'string | null',
        'appDataPath?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
