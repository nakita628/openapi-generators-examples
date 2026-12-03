import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.partial(v.object({ sync: v.nullable(v.string()), enable: v.nullable(v.string()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/plex/sync',
    sValidator(
      'json',
      v.partial(
        v.object({
          cancel: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          start: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    ),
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
      v.object({
        hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        port: v.pipe(v.number(), v.metadata({ examples: [7878] })),
        apiKey: v.pipe(v.string(), v.metadata({ examples: ['yourapikey'] })),
        useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        baseUrl: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/radarr/:radarrId',
    sValidator(
      'param',
      v.object({
        radarrId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', RadarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/radarr/:radarrId',
    sValidator(
      'param',
      v.object({
        radarrId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/radarr/:radarrId/profiles',
    sValidator(
      'param',
      v.object({
        radarrId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        port: v.pipe(v.number(), v.metadata({ examples: [8989] })),
        apiKey: v.pipe(v.string(), v.metadata({ examples: ['yourapikey'] })),
        useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        baseUrl: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/sonarr/:sonarrId',
    sValidator(
      'param',
      v.object({
        sonarrId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', SonarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/sonarr/:sonarrId',
    sValidator(
      'param',
      v.object({
        sonarrId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/public', (c) => { throw new Error('Not implemented') })
  .post('/settings/initialize', (c) => { throw new Error('Not implemented') })
  .get('/settings/jobs', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/jobs/:jobId/run',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/cancel',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/schedule',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({ schedule: v.pipe(v.string(), v.metadata({ examples: ['0 */5 * * * *'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/cache', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/cache/:cacheId/flush',
    sValidator('param', v.object({ cacheId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/logs',
    sValidator(
      'query',
      v.object({
        take: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [25] }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        filter: v.optional(v.nullable(v.picklist(['debug', 'info', 'warn', 'error'])), 'debug'),
        search: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['plex'] }))),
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
    sValidator('query', v.object({ token: v.string() })),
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
  .post('/settings/discover', sValidator('json', v.array(DiscoverSliderSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      v.object({
        sliderId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          title: v.pipe(v.string(), v.metadata({ examples: ['Slider Title'] })),
          type: v.pipe(v.number(), v.metadata({ examples: [1] })),
          data: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      v.object({
        sliderId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/discover/add',
    sValidator(
      'json',
      v.partial(
        v.object({
          title: v.pipe(v.string(), v.metadata({ examples: ['New Slider'] })),
          type: v.pipe(v.number(), v.metadata({ examples: [1] })),
          data: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover/reset', (c) => { throw new Error('Not implemented') })
  .get('/settings/about', (c) => { throw new Error('Not implemented') })
