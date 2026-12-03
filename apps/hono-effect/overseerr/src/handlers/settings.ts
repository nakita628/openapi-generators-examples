import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  .post(
    '/settings/main',
    sValidator('json', Schema.toStandardSchemaV1(MainSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/main/regenerate', (c) => { throw new Error('Not implemented') })
  .get('/settings/plex', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/plex',
    sValidator('json', Schema.toStandardSchemaV1(PlexSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/plex/library',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enable: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/plex/sync',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancel: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          start: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/plex/devices/servers', (c) => { throw new Error('Not implemented') })
  .get('/settings/plex/users', (c) => { throw new Error('Not implemented') })
  .get('/settings/tautulli', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/tautulli',
    sValidator('json', Schema.toStandardSchemaV1(TautulliSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/radarr', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/radarr',
    sValidator('json', Schema.toStandardSchemaV1(RadarrSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/radarr/test',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [7878] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/radarr/:radarrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RadarrSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/radarr/:radarrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/radarr/:radarrId/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/sonarr', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/sonarr',
    sValidator('json', Schema.toStandardSchemaV1(SonarrSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/sonarr/test',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [8989] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/sonarr/:sonarrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sonarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SonarrSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/sonarr/:sonarrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sonarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/public', (c) => { throw new Error('Not implemented') })
  .post('/settings/initialize', (c) => { throw new Error('Not implemented') })
  .get('/settings/jobs', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/jobs/:jobId/run',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/schedule',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['0 */5 * * * *'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/cache', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/cache/:cacheId/flush',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cacheId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [25] }),
          ),
          skip: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
          filter: Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error'])).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('debug')),
          ),
          search: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['plex'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/email', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/email',
    sValidator('json', Schema.toStandardSchemaV1(NotificationEmailSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/email/test',
    sValidator('json', Schema.toStandardSchemaV1(NotificationEmailSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/discord', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/discord',
    sValidator('json', Schema.toStandardSchemaV1(DiscordSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/discord/test',
    sValidator('json', Schema.toStandardSchemaV1(DiscordSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/lunasea', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/lunasea',
    sValidator('json', Schema.toStandardSchemaV1(LunaSeaSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/lunasea/test',
    sValidator('json', Schema.toStandardSchemaV1(LunaSeaSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/pushbullet', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/pushbullet',
    sValidator('json', Schema.toStandardSchemaV1(PushbulletSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushbullet/test',
    sValidator('json', Schema.toStandardSchemaV1(PushbulletSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/pushover', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/pushover',
    sValidator('json', Schema.toStandardSchemaV1(PushoverSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushover/test',
    sValidator('json', Schema.toStandardSchemaV1(PushoverSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/pushover/sounds',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/gotify', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/gotify',
    sValidator('json', Schema.toStandardSchemaV1(GotifySettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/gotify/test',
    sValidator('json', Schema.toStandardSchemaV1(GotifySettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/slack', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/slack',
    sValidator('json', Schema.toStandardSchemaV1(SlackSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/slack/test',
    sValidator('json', Schema.toStandardSchemaV1(SlackSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/telegram', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/telegram',
    sValidator('json', Schema.toStandardSchemaV1(TelegramSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/telegram/test',
    sValidator('json', Schema.toStandardSchemaV1(TelegramSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/webpush', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/webpush',
    sValidator('json', Schema.toStandardSchemaV1(WebPushSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/webpush/test',
    sValidator('json', Schema.toStandardSchemaV1(WebPushSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/notifications/webhook', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/notifications/webhook',
    sValidator('json', Schema.toStandardSchemaV1(WebhookSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/webhook/test',
    sValidator('json', Schema.toStandardSchemaV1(WebhookSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/discover',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sliderId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Slider Title'] }),
          ),
          type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/discover/:sliderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sliderId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/discover/add',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['New Slider'] })),
          type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/discover/reset', (c) => { throw new Error('Not implemented') })
  .get('/settings/about', (c) => { throw new Error('Not implemented') })
