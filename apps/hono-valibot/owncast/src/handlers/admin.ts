import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ windowStart: v.string() }))),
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
    sValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/messagevisibility', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/setenabled',
    sValidator('json', v.partial(v.object({ userId: v.string(), enabled: v.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/setenabled', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/disabled', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/disabled', (c) => { throw new Error('Not implemented') })
  .post('/admin/chat/users/ipbans/create', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/ipbans/create', (c) => { throw new Error('Not implemented') })
  .post('/admin/chat/users/ipbans/remove', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/ipbans/remove', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/ipbans', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/ipbans', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/setmoderator',
    sValidator('json', v.partial(v.object({ userId: v.string(), isModerator: v.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/setmoderator', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/moderators', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/moderators', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The number of items to skip before starting to collect the result set'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The numbers of items to return'),
          ),
        ),
        search: v.optional(v.string()),
        status: v.optional(v.picklist(['all', 'active', 'bots'])),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/users/delete',
    sValidator('json', v.partial(v.object({ userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/users/delete', (c) => { throw new Error('Not implemented') })
  .get('/admin/logs', (c) => { throw new Error('Not implemented') })
  .options('/admin/logs', (c) => { throw new Error('Not implemented') })
  .get('/admin/logs/warnings', (c) => { throw new Error('Not implemented') })
  .options('/admin/logs/warnings', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/followers',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The number of items to skip before starting to collect the result set'),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The numbers of items to return'),
          ),
        }),
      ),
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
    sValidator('json', v.partial(v.object({ actorIRI: v.string(), approved: v.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/followers/approve', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/followers/remove',
    sValidator(
      'json',
      v.object({ actorIRI: v.pipe(v.string(), v.description('IRI of the follower to remove')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/followers/remove', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/emoji/upload',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.string(),
          data: v.pipe(v.string(), v.description('Base 64 encoded image data')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/emoji/upload', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/emoji/delete',
    sValidator('json', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/emoji/delete', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/adminpass', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/adminpass', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/streamkeys',
    sValidator('json', v.partial(v.object({ value: v.array(StreamKeySchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/streamkeys', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/pagecontent', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/pagecontent', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/streamtitle', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/streamtitle', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/name', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/name', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/serversummary', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/serversummary', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/offlinemessage', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/offlinemessage', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/welcomemessage', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/welcomemessage', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/chat/disable', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/chat/disable', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/joinmessagesenabled',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/joinmessagesenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/establishedusermode',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/establishedusermode', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/forbiddenusernames',
    sValidator('json', v.partial(v.object({ value: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/forbiddenusernames', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/suggestedusernames',
    sValidator('json', v.partial(v.object({ value: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/suggestedusernames', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/spamprotectionenabled',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/spamprotectionenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/slurfilterenabled',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/slurfilterenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/requireauthentication',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/requireauthentication', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/video/codec', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/video/codec', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/video/streamlatencylevel',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/video/streamlatencylevel', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/video/streamoutputvariants',
    sValidator('json', v.partial(v.object({ value: v.array(StreamOutputVariantSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/video/streamoutputvariants', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/appearance',
    sValidator('json', v.partial(v.object({ value: v.record(v.string(), v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/appearance', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/logo', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/logo', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/favicon', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .delete('/admin/config/favicon', (c) => { throw new Error('Not implemented') })
  .options('/admin/config/favicon', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/tags', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/tags', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/ffmpegpath', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/ffmpegpath', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/webserverport', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/webserverport', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/webserverip', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/webserverip', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/rtmpserverport', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/rtmpserverport', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/rtmpserverbindaddress',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/rtmpserverbindaddress', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/sockethostoverride', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/sockethostoverride', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/videoservingendpoint', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/videoservingendpoint', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/nsfw', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/nsfw', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/autoplay', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/autoplay', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/directoryenabled', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/directoryenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/socialhandles',
    sValidator('json', v.partial(v.object({ value: v.array(SocialHandleSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/socialhandles', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/s3',
    sValidator('json', v.partial(v.object({ value: S3InfoSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/s3', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/serverurl', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/serverurl', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/externalactions',
    sValidator('json', v.partial(v.object({ value: v.array(ExternalActionSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/externalactions', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/customstyles', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/customstyles', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/customjavascript', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/customjavascript', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/hideviewercount', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/hideviewercount', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/disablesearchindexing',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/disablesearchindexing', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/federation/enable', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/federation/enable', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/federation/private', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/federation/private', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/showengagement',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/showengagement', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/enablequotes',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/enablequotes', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/hidefollowers',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/hidefollowers', (c) => { throw new Error('Not implemented') })
  .post('/admin/config/federation/username', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/config/federation/username', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/livemessage',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/livemessage', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/blockdomains',
    sValidator('json', AdminConfigValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/blockdomains', (c) => { throw new Error('Not implemented') })
  .get('/admin/federation/servers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/federation/servers',
    sValidator(
      'json',
      v.object({
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL of the federated Owncast server'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/federation/servers', (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/federation/servers/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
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
  .options(
    '/admin/federation/servers/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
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
  .put(
    '/admin/federation/servers/:id/reorder',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        direction: v.pipe(
          v.picklist(['up', 'down']),
          v.description('Move the server up (higher priority) or down (lower priority)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/servers/:id/reorder',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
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
  .get('/admin/federation/feature-requests', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/notifications/discord',
    sValidator('json', v.partial(v.object({ value: DiscordNotificationConfigurationSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/notifications/discord', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/notifications/browser',
    sValidator('json', v.partial(v.object({ value: BrowserNotificationConfigurationSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/notifications/browser', (c) => { throw new Error('Not implemented') })
  .get('/admin/webhooks', (c) => { throw new Error('Not implemented') })
  .options('/admin/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/delete',
    sValidator('json', v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/webhooks/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/create',
    sValidator(
      'json',
      v.partial(
        v.object({ url: v.string(), events: v.array(WebhookEventTypeSchema), secret: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/webhooks/create', (c) => { throw new Error('Not implemented') })
  .get('/admin/accesstokens', (c) => { throw new Error('Not implemented') })
  .options('/admin/accesstokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/accesstokens/delete',
    sValidator('json', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/accesstokens/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/accesstokens/create',
    sValidator('json', v.partial(v.object({ name: v.string(), scopes: v.array(v.string()) }))),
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
  .post('/admin/federation/send', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/admin/federation/send', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/federation/actions',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The number of items to skip before starting to collect the result set'),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The numbers of items to return'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/federation/actions', (c) => { throw new Error('Not implemented') })
