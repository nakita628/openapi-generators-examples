import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SocialHandleSchema,
  ExternalActionSchema,
  StreamOutputVariantSchema,
  BrowserNotificationConfigurationSchema,
  DiscordNotificationConfigurationSchema,
  S3InfoSchema,
  StreamKeySchema,
  WebhookEventTypeSchema,
  MessageVisibilityUpdateSchema,
  AdminConfigValueSchema,
} from '../components'

export const adminHandler = new Hono()
  .get('/admin/status', (c) => { throw new Error('Not implemented') })
  .options('/admin/status', (c) => { throw new Error('Not implemented') })
  .post('/admin/disconnect', (c) => { throw new Error('Not implemented') })
  .options('/admin/disconnect', (c) => { throw new Error('Not implemented') })
  .get('/admin/serverconfig', (c) => { throw new Error('Not implemented') })
  .options('/admin/serverconfig', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/viewersOverTime',
    tbValidator('query', Type.Object({ windowStart: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/viewersOverTime', (c) => { throw new Error('Not implemented') })
  .get('/admin/viewers', (c) => { throw new Error('Not implemented') })
  .options('/admin/viewers', (c) => { throw new Error('Not implemented') })
  .get('/admin/viewers/playback', (c) => { throw new Error('Not implemented') })
  .options('/admin/viewers/playback', (c) => { throw new Error('Not implemented') })
  .get('/admin/hardwarestats', (c) => { throw new Error('Not implemented') })
  .options('/admin/hardwarestats', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/clients', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/clients', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/messages', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/messages', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/messagevisibility',
    tbValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/messagevisibility', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/setenabled',
    tbValidator(
      'json',
      Type.Object({ userId: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/setenabled', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/disabled', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/disabled', (c) => { throw new Error('Not implemented') })
  .post('/admin/chat/users/ipbans/create', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/ipbans/create', (c) => { throw new Error('Not implemented') })
  .post('/admin/chat/users/ipbans/remove', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/ipbans/remove', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/ipbans', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/ipbans', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/setmoderator',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(Type.String()),
        isModerator: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/setmoderator', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/moderators', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/moderators', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('active'), Type.Literal('bots')]),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/users/delete',
    tbValidator('json', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/users/delete', (c) => { throw new Error('Not implemented') })
  .get('/admin/logs', (c) => { throw new Error('Not implemented') })
  .options('/admin/logs', (c) => { throw new Error('Not implemented') })
  .get('/admin/logs/warnings', (c) => { throw new Error('Not implemented') })
  .options('/admin/logs/warnings', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/followers',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/followers', (c) => { throw new Error('Not implemented') })
  .get('/admin/followers/pending', (c) => { throw new Error('Not implemented') })
  .options('/admin/followers/pending', (c) => { throw new Error('Not implemented') })
  .get('/admin/followers/blocked', (c) => { throw new Error('Not implemented') })
  .options('/admin/followers/blocked', (c) => { throw new Error('Not implemented') })
  .get('/admin/followers/directory', (c) => { throw new Error('Not implemented') })
  .options('/admin/followers/directory', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/followers/approve',
    tbValidator(
      'json',
      Type.Object({
        actorIRI: Type.Optional(Type.String()),
        approved: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/followers/approve', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/followers/remove',
    tbValidator(
      'json',
      Type.Object({ actorIRI: Type.String({ description: 'IRI of the follower to remove' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/followers/remove', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/emoji/upload',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        data: Type.Optional(Type.String({ description: 'Base 64 encoded image data' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/emoji/upload', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/emoji/delete',
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/emoji/delete', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/adminpass', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/adminpass', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/streamkeys',
    tbValidator('json', Type.Object({ value: Type.Optional(Type.Array(StreamKeySchema)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/streamkeys', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/pagecontent', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/pagecontent', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/streamtitle', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/streamtitle', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/name', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/name', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/serversummary', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/serversummary', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/offlinemessage', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/offlinemessage', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/welcomemessage', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/welcomemessage', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/chat/disable', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/chat/disable', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/joinmessagesenabled',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/joinmessagesenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/establishedusermode',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/establishedusermode', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/forbiddenusernames',
    tbValidator('json', Type.Object({ value: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/forbiddenusernames', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/suggestedusernames',
    tbValidator('json', Type.Object({ value: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/suggestedusernames', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/spamprotectionenabled',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/spamprotectionenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/slurfilterenabled',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/slurfilterenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/requireauthentication',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/requireauthentication', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/video/codec', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/video/codec', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/video/streamlatencylevel',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/video/streamlatencylevel', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/video/streamoutputvariants',
    tbValidator(
      'json',
      Type.Object({ value: Type.Optional(Type.Array(StreamOutputVariantSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/video/streamoutputvariants', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/appearance',
    tbValidator(
      'json',
      Type.Object({ value: Type.Optional(Type.Record(Type.String(), Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/appearance', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/logo', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/logo', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/favicon', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .delete('/admin/config/favicon', (c) => { throw new Error('Not implemented') })
  .options('/admin/config/favicon', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/tags', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/tags', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/ffmpegpath', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/ffmpegpath', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/webserverport', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/webserverport', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/webserverip', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/webserverip', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/rtmpserverport', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/rtmpserverport', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/rtmpserverbindaddress',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/rtmpserverbindaddress', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/sockethostoverride', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/sockethostoverride', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/videoservingendpoint',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/videoservingendpoint', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/nsfw', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/nsfw', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/autoplay', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/autoplay', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/directoryenabled', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/directoryenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/socialhandles',
    tbValidator('json', Type.Object({ value: Type.Optional(Type.Array(SocialHandleSchema)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/socialhandles', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/s3',
    tbValidator('json', Type.Object({ value: Type.Optional(S3InfoSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/s3', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/serverurl', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/serverurl', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/externalactions',
    tbValidator('json', Type.Object({ value: Type.Optional(Type.Array(ExternalActionSchema)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/externalactions', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/customstyles', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/customstyles', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/customjavascript', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/customjavascript', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/hideviewercount', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/hideviewercount', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/disablesearchindexing',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/disablesearchindexing', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/federation/enable', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/federation/enable', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/federation/private', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/federation/private', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/showengagement',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/showengagement', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/enablequotes',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/enablequotes', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/hidefollowers',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/hidefollowers', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/federation/username', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/federation/username', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/livemessage',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/livemessage', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/blockdomains',
    tbValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/blockdomains', (c) => { throw new Error('Not implemented') })
  .get('/admin/federation/servers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/federation/servers',
    tbValidator(
      'json',
      Type.Object({
        url: Type.String({ format: 'uri', description: 'URL of the federated Owncast server' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/federation/servers', (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/federation/servers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .options(
    '/admin/federation/servers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .put(
    '/admin/federation/servers/:id/reorder',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
    tbValidator(
      'json',
      Type.Object({
        direction: Type.Union([Type.Literal('up'), Type.Literal('down')], {
          description: 'Move the server up (higher priority) or down (lower priority)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/servers/:id/reorder',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .get('/admin/federation/feature-requests', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/notifications/discord',
    tbValidator(
      'json',
      Type.Object({ value: Type.Optional(DiscordNotificationConfigurationSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/notifications/discord', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/notifications/browser',
    tbValidator(
      'json',
      Type.Object({ value: Type.Optional(BrowserNotificationConfigurationSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/notifications/browser', (c) => { throw new Error('Not implemented') })
  .get('/admin/webhooks', (c) => { throw new Error('Not implemented') })
  .options('/admin/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/delete',
    tbValidator('json', Type.Object({ id: Type.Optional(Type.Integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/webhooks/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/create',
    tbValidator(
      'json',
      Type.Object({
        url: Type.Optional(Type.String()),
        events: Type.Optional(Type.Array(WebhookEventTypeSchema)),
        secret: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/webhooks/create', (c) => { throw new Error('Not implemented') })
  .get('/admin/accesstokens', (c) => { throw new Error('Not implemented') })
  .options('/admin/accesstokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/accesstokens/delete',
    tbValidator('json', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/accesstokens/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/accesstokens/create',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        scopes: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/accesstokens/create', (c) => { throw new Error('Not implemented') })
  .post('/admin/yp/reset', (c) => { throw new Error('Not implemented') })
  .options('/admin/yp/reset', (c) => { throw new Error('Not implemented') })
  .get('/admin/metrics/video', (c) => { throw new Error('Not implemented') })
  .options('/admin/metrics/video', (c) => { throw new Error('Not implemented') })
  .get('/admin/prometheus', (c) => { throw new Error('Not implemented') })
  .put('/admin/prometheus', (c) => { throw new Error('Not implemented') })
  .post('/admin/prometheus', (c) => { throw new Error('Not implemented') })
  .delete('/admin/prometheus', (c) => { throw new Error('Not implemented') })
  .options('/admin/prometheus', (c) => { throw new Error('Not implemented') })
  .post('/admin/federation/send', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/federation/send', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/federation/actions',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/federation/actions', (c) => { throw new Error('Not implemented') })
