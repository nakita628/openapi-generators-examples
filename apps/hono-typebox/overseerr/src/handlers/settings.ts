import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/settings/main', tbValidator('json', MainSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/main/regenerate', (c) => { throw new Error('Not implemented') })
  .get('/settings/plex', (c) => { throw new Error('Not implemented') })
  .post('/settings/plex', tbValidator('json', PlexSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/plex/library',
    tbValidator(
      'query',
      Type.Object({
        sync: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        enable: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/plex/sync',
    tbValidator(
      'json',
      Type.Object({
        cancel: Type.Optional(Type.Boolean({ examples: [false] })),
        start: Type.Optional(Type.Boolean({ examples: [false] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/devices/servers', (c) => { throw new Error('Not implemented') })
  .get('/settings/plex/users', (c) => { throw new Error('Not implemented') })
  .get('/settings/tautulli', (c) => { throw new Error('Not implemented') })
  .post('/settings/tautulli', tbValidator('json', TautulliSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/radarr', (c) => { throw new Error('Not implemented') })
  .post('/settings/radarr', tbValidator('json', RadarrSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/radarr/test',
    tbValidator(
      'json',
      Type.Object({
        hostname: Type.String({ examples: ['127.0.0.1'] }),
        port: Type.Number({ examples: [7878] }),
        apiKey: Type.String({ examples: ['yourapikey'] }),
        useSsl: Type.Boolean({ examples: [false] }),
        baseUrl: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/radarr/:radarrId',
    tbValidator(
      'param',
      Type.Object({
        radarrId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RadarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/radarr/:radarrId',
    tbValidator(
      'param',
      Type.Object({
        radarrId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/radarr/:radarrId/profiles',
    tbValidator(
      'param',
      Type.Object({
        radarrId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/sonarr', (c) => { throw new Error('Not implemented') })
  .post('/settings/sonarr', tbValidator('json', SonarrSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/sonarr/test',
    tbValidator(
      'json',
      Type.Object({
        hostname: Type.String({ examples: ['127.0.0.1'] }),
        port: Type.Number({ examples: [8989] }),
        apiKey: Type.String({ examples: ['yourapikey'] }),
        useSsl: Type.Boolean({ examples: [false] }),
        baseUrl: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/sonarr/:sonarrId',
    tbValidator(
      'param',
      Type.Object({
        sonarrId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SonarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/sonarr/:sonarrId',
    tbValidator(
      'param',
      Type.Object({
        sonarrId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/public', (c) => { throw new Error('Not implemented') })
  .post('/settings/initialize', (c) => { throw new Error('Not implemented') })
  .get('/settings/jobs', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/jobs/:jobId/run',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/cancel',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/schedule',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ schedule: Type.Optional(Type.String({ examples: ['0 */5 * * * *'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/cache', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/cache/:cacheId/flush',
    tbValidator('param', Type.Object({ cacheId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/logs',
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        skip: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        filter: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('debug'),
                Type.Literal('info'),
                Type.Literal('warn'),
                Type.Literal('error'),
              ],
              { default: 'debug' },
            ),
            Type.Null(),
          ]),
        ),
        search: Type.Optional(Type.Union([Type.String({ examples: ['plex'] }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/email', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/email',
    tbValidator('json', NotificationEmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/email/test',
    tbValidator('json', NotificationEmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/discord', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/discord', tbValidator('json', DiscordSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/discord/test',
    tbValidator('json', DiscordSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/lunasea', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/lunasea', tbValidator('json', LunaSeaSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/lunasea/test',
    tbValidator('json', LunaSeaSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/pushbullet', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/pushbullet',
    tbValidator('json', PushbulletSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushbullet/test',
    tbValidator('json', PushbulletSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/pushover', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/pushover', tbValidator('json', PushoverSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/pushover/test',
    tbValidator('json', PushoverSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/pushover/sounds',
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/gotify', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/gotify', tbValidator('json', GotifySettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/gotify/test', tbValidator('json', GotifySettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/notifications/slack', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/slack', tbValidator('json', SlackSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/slack/test', tbValidator('json', SlackSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/notifications/telegram', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/telegram', tbValidator('json', TelegramSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/telegram/test',
    tbValidator('json', TelegramSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/webpush', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/webpush', tbValidator('json', WebPushSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/webpush/test',
    tbValidator('json', WebPushSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/webhook', (c) => { throw new Error('Not implemented') })
  .post('/settings/notifications/webhook', tbValidator('json', WebhookSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/webhook/test',
    tbValidator('json', WebhookSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover', (c) => { throw new Error('Not implemented') })
  .post('/settings/discover', tbValidator('json', Type.Array(DiscoverSliderSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/settings/discover/:sliderId',
    tbValidator(
      'param',
      Type.Object({
        sliderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        title: Type.Optional(Type.String({ examples: ['Slider Title'] })),
        type: Type.Optional(Type.Number({ examples: [1] })),
        data: Type.Optional(Type.String({ examples: ['1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/discover/:sliderId',
    tbValidator(
      'param',
      Type.Object({
        sliderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/discover/add',
    tbValidator(
      'json',
      Type.Object({
        title: Type.Optional(Type.String({ examples: ['New Slider'] })),
        type: Type.Optional(Type.Number({ examples: [1] })),
        data: Type.Optional(Type.String({ examples: ['1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover/reset', (c) => { throw new Error('Not implemented') })
  .get('/settings/about', (c) => { throw new Error('Not implemented') })
