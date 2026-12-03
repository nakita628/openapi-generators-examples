import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        sync: z.string().nullable().exactOptional(),
        enable: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/plex/sync',
    sValidator(
      'json',
      z.object({
        cancel: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        start: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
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
      z.object({
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [7878] }),
        apiKey: z.string().meta({ examples: ['yourapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/radarr/:radarrId',
    sValidator(
      'param',
      z.object({
        radarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        radarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/radarr/:radarrId/profiles',
    sValidator(
      'param',
      z.object({
        radarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [8989] }),
        apiKey: z.string().meta({ examples: ['yourapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/sonarr/:sonarrId',
    sValidator(
      'param',
      z.object({
        sonarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        sonarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/cancel',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/schedule',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator(
      'json',
      z.object({
        schedule: z
          .string()
          .meta({ examples: ['0 */5 * * * *'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/cache', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/cache/:cacheId/flush',
    sValidator('param', z.object({ cacheId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/logs',
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [25] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        filter: z
          .enum(['debug', 'info', 'warn', 'error'])
          .nullable()
          .default('debug')
          .exactOptional(),
        search: z
          .string()
          .nullable()
          .meta({ examples: ['plex'] })
          .exactOptional(),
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
    sValidator('query', z.object({ token: z.string() })),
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
  .post('/settings/discover', sValidator('json', z.array(DiscoverSliderSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      z.object({
        sliderId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        title: z
          .string()
          .meta({ examples: ['Slider Title'] })
          .exactOptional(),
        type: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      z.object({
        sliderId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/discover/add',
    sValidator(
      'json',
      z.object({
        title: z
          .string()
          .meta({ examples: ['New Slider'] })
          .exactOptional(),
        type: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover/reset', (c) => { throw new Error('Not implemented') })
  .get('/settings/about', (c) => { throw new Error('Not implemented') })
