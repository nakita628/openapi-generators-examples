import { t, type UnwrapSchema } from 'elysia'
import {
  DiscoverSliderSchema,
  JobSchema,
  PlexDeviceSchema,
  PlexLibrarySchema,
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSettingsSchema,
} from '../../components/schemas'

export const SettingsModel = {
  getSettingsPlexLibraryQuery: t.Object({
    sync: t.Optional(t.Union([t.String(), t.Null()])),
    enable: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getSettingsPlexLibraryResponse200: t.Array(PlexLibrarySchema),
  getSettingsPlexSyncResponse200: t.Object({
    running: t.Optional(t.Boolean({ example: false })),
    progress: t.Optional(t.Number({ example: 0 })),
    total: t.Optional(t.Number({ example: 100 })),
    currentLibrary: t.Optional(PlexLibrarySchema),
    libraries: t.Optional(t.Array(PlexLibrarySchema)),
  }),
  postSettingsPlexSyncBody: t.Object({
    cancel: t.Optional(t.Boolean({ example: false })),
    start: t.Optional(t.Boolean({ example: false })),
  }),
  postSettingsPlexSyncResponse200: t.Object({
    running: t.Optional(t.Boolean({ example: false })),
    progress: t.Optional(t.Number({ example: 0 })),
    total: t.Optional(t.Number({ example: 100 })),
    currentLibrary: t.Optional(PlexLibrarySchema),
    libraries: t.Optional(t.Array(PlexLibrarySchema)),
  }),
  getSettingsPlexDevicesServersResponse200: t.Array(PlexDeviceSchema),
  getSettingsPlexUsersResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String()),
      title: t.Optional(t.String()),
      username: t.Optional(t.String()),
      email: t.Optional(t.String()),
      thumb: t.Optional(t.String()),
    }),
  ),
  getSettingsRadarrResponse200: t.Array(RadarrSettingsSchema),
  postSettingsRadarrTestBody: t.Object({
    hostname: t.String({ example: '127.0.0.1' }),
    port: t.Number({ example: 7878 }),
    apiKey: t.String({ example: 'yourapikey' }),
    useSsl: t.Boolean({ example: false }),
    baseUrl: t.Optional(t.String()),
  }),
  postSettingsRadarrTestResponse200: t.Object({
    profiles: t.Optional(t.Array(ServiceProfileSchema)),
  }),
  putSettingsRadarrByRadarrIdParams: t.Object({
    radarrId: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteSettingsRadarrByRadarrIdParams: t.Object({
    radarrId: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSettingsRadarrByRadarrIdProfilesParams: t.Object({
    radarrId: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSettingsRadarrByRadarrIdProfilesResponse200: t.Array(ServiceProfileSchema),
  getSettingsSonarrResponse200: t.Array(SonarrSettingsSchema),
  postSettingsSonarrTestBody: t.Object({
    hostname: t.String({ example: '127.0.0.1' }),
    port: t.Number({ example: 8989 }),
    apiKey: t.String({ example: 'yourapikey' }),
    useSsl: t.Boolean({ example: false }),
    baseUrl: t.Optional(t.String()),
  }),
  postSettingsSonarrTestResponse200: t.Object({
    profiles: t.Optional(t.Array(ServiceProfileSchema)),
  }),
  putSettingsSonarrBySonarrIdParams: t.Object({
    sonarrId: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteSettingsSonarrBySonarrIdParams: t.Object({
    sonarrId: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSettingsJobsResponse200: t.Array(JobSchema),
  postSettingsJobsByJobIdRunParams: t.Object({ jobId: t.String() }),
  postSettingsJobsByJobIdCancelParams: t.Object({ jobId: t.String() }),
  postSettingsJobsByJobIdScheduleParams: t.Object({ jobId: t.String() }),
  postSettingsJobsByJobIdScheduleBody: t.Object({
    schedule: t.Optional(t.String({ example: '0 */5 * * * *' })),
  }),
  getSettingsCacheResponse200: t.Object({
    imageCache: t.Optional(
      t.Object({
        tmdb: t.Optional(
          t.Object({
            size: t.Optional(t.Number({ example: 123456 })),
            imageCount: t.Optional(t.Number({ example: 123 })),
          }),
        ),
      }),
    ),
    apiCaches: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: 'cache-id' })),
          name: t.Optional(t.String({ example: 'cache name' })),
          stats: t.Optional(
            t.Object({
              hits: t.Optional(t.Number()),
              misses: t.Optional(t.Number()),
              keys: t.Optional(t.Number()),
              ksize: t.Optional(t.Number()),
              vsize: t.Optional(t.Number()),
            }),
          ),
        }),
      ),
    ),
  }),
  postSettingsCacheByCacheIdFlushParams: t.Object({ cacheId: t.String() }),
  getSettingsLogsQuery: t.Object({
    take: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 25 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    skip: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 0 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    filter: t.Optional(
      t.Union([t.UnionEnum(['debug', 'info', 'warn', 'error'], { default: 'debug' }), t.Null()]),
    ),
    search: t.Optional(t.Union([t.String({ example: 'plex' }), t.Null()])),
  }),
  getSettingsLogsResponse200: t.Array(
    t.Object({
      label: t.Optional(t.String({ example: 'server' })),
      level: t.Optional(t.String({ example: 'info' })),
      message: t.Optional(t.String({ example: 'Server ready on port 5055' })),
      timestamp: t.Optional(t.String({ example: '2020-12-15T16:20:00.069Z' })),
    }),
  ),
  getSettingsNotificationsPushoverSoundsQuery: t.Object({ token: t.String() }),
  getSettingsNotificationsPushoverSoundsResponse200: t.Array(
    t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  ),
  getSettingsDiscoverResponse200: t.Array(DiscoverSliderSchema),
  postSettingsDiscoverBody: t.Array(DiscoverSliderSchema),
  postSettingsDiscoverResponse200: t.Array(DiscoverSliderSchema),
  putSettingsDiscoverBySliderIdParams: t.Object({ sliderId: t.Number() }),
  putSettingsDiscoverBySliderIdBody: t.Object({
    title: t.Optional(t.String({ example: 'Slider Title' })),
    type: t.Optional(t.Number({ example: 1 })),
    data: t.Optional(t.String({ example: '1' })),
  }),
  deleteSettingsDiscoverBySliderIdParams: t.Object({ sliderId: t.Number() }),
  postSettingsDiscoverAddBody: t.Object({
    title: t.Optional(t.String({ example: 'New Slider' })),
    type: t.Optional(t.Number({ example: 1 })),
    data: t.Optional(t.String({ example: '1' })),
  }),
  getSettingsAboutResponse200: t.Object({
    version: t.Optional(t.String({ example: '1.0.0' })),
    totalRequests: t.Optional(t.Number({ example: 100 })),
    totalMediaItems: t.Optional(t.Number({ example: 100 })),
    tz: t.Optional(t.Union([t.String({ example: 'Asia/Tokyo' }), t.Null()])),
    appDataPath: t.Optional(t.String({ example: '/app/config' })),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
