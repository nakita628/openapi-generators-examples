import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MainSettingsSchema,
  PlexSettingsSchema,
  TautulliSettingsSchema,
  RadarrSettingsSchema,
  SonarrSettingsSchema,
  DiscordSettingsSchema,
  SlackSettingsSchema,
  WebPushSettingsSchema,
  WebhookSettingsSchema,
  TelegramSettingsSchema,
  PushbulletSettingsSchema,
  PushoverSettingsSchema,
  GotifySettingsSchema,
  LunaSeaSettingsSchema,
  NotificationEmailSettingsSchema,
  DiscoverSliderSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get('/settings/main', (c) => { throw new Error('Not implemented') })
  .post('/settings/main', sValidator('json', MainSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/main/regenerate', (c) => { throw new Error('Not implemented') })
  .get('/settings/plex', (c) => { throw new Error('Not implemented') })
  .post('/settings/plex', sValidator('json', PlexSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/plex/library',
    sValidator('query', type({ 'sync?': 'string | null', 'enable?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/plex/sync',
    sValidator('json', type({ 'cancel?': 'boolean', 'start?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/devices/servers', (c) => { throw new Error('Not implemented') })
  .get('/settings/plex/users', (c) => { throw new Error('Not implemented') })
  .get('/settings/tautulli', (c) => { throw new Error('Not implemented') })
  .post('/settings/tautulli', sValidator('json', TautulliSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/radarr', (c) => { throw new Error('Not implemented') })
  .post('/settings/radarr', sValidator('json', RadarrSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/radarr/test',
    sValidator(
      'json',
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/radarr/:radarrId',
    sValidator(
      'param',
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', RadarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/radarr/:radarrId',
    sValidator(
      'param',
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/radarr/:radarrId/profiles',
    sValidator(
      'param',
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/sonarr', (c) => { throw new Error('Not implemented') })
  .post('/settings/sonarr', sValidator('json', SonarrSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/sonarr/test',
    sValidator(
      'json',
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/sonarr/:sonarrId',
    sValidator(
      'param',
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SonarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/sonarr/:sonarrId',
    sValidator(
      'param',
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/public', (c) => { throw new Error('Not implemented') })
  .post('/settings/initialize', (c) => { throw new Error('Not implemented') })
  .get('/settings/jobs', (c) => { throw new Error('Not implemented') })
  .post('/settings/jobs/:jobId/run', sValidator('param', type({ jobId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/settings/jobs/:jobId/cancel', sValidator('param', type({ jobId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/jobs/:jobId/schedule',
    sValidator('param', type({ jobId: 'string' })),
    sValidator('json', type({ 'schedule?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/cache', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/cache/:cacheId/flush',
    sValidator('param', type({ cacheId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/logs',
    sValidator(
      'query',
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'filter?': "'debug' | 'info' | 'warn' | 'error' | null",
        'search?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/email', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/email',
    sValidator('json', NotificationEmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/email/test',
    sValidator('json', NotificationEmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/discord', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/discord', sValidator('json', DiscordSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/discord/test',
    sValidator('json', DiscordSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/lunasea', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/lunasea', sValidator('json', LunaSeaSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/lunasea/test',
    sValidator('json', LunaSeaSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/pushbullet', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/pushbullet',
    sValidator('json', PushbulletSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushbullet/test',
    sValidator('json', PushbulletSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/pushover', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/pushover', sValidator('json', PushoverSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/pushover/test',
    sValidator('json', PushoverSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/pushover/sounds',
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/gotify', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/gotify', sValidator('json', GotifySettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/gotify/test', sValidator('json', GotifySettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/notifications/slack', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/slack', sValidator('json', SlackSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/slack/test', sValidator('json', SlackSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/notifications/telegram', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/telegram', sValidator('json', TelegramSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/telegram/test',
    sValidator('json', TelegramSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/webpush', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/webpush', sValidator('json', WebPushSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/webpush/test',
    sValidator('json', WebPushSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/webhook', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/webhook', sValidator('json', WebhookSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/webhook/test',
    sValidator('json', WebhookSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover', (c) => { throw new Error('Not implemented') })
  .post('/settings/discover', sValidator('json', type(DiscoverSliderSchema).array()), (c) => { throw new Error('Not implemented') })
  .put(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      type({
        sliderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('json', type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      type({
        sliderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/discover/add',
    sValidator('json', type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover/reset', (c) => { throw new Error('Not implemented') })
  .get('/settings/about', (c) => { throw new Error('Not implemented') })
