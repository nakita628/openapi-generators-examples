import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ windowStart: Schema.optionalKey(Schema.String) })),
    ),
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
    sValidator('json', Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/messagevisibility', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/setenabled',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/setenabled', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/disabled', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/disabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/ipbans/create',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/ipbans/create', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/ipbans/remove',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/ipbans/remove', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/ipbans', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/ipbans', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/chat/users/setmoderator',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          isModerator: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/chat/users/setmoderator', (c) => { throw new Error('Not implemented') })
  .get('/admin/chat/users/moderators', (c) => { throw new Error('Not implemented') })
  .options('/admin/chat/users/moderators', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The number of items to skip before starting to collect the result set',
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: 'The numbers of items to return' }),
          ),
          search: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['all', 'active', 'bots'])),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/users/delete',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The number of items to skip before starting to collect the result set',
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: 'The numbers of items to return' }),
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorIRI: Schema.optionalKey(Schema.String),
          approved: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/followers/approve', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/followers/remove',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorIRI: Schema.String.annotate({ description: 'IRI of the follower to remove' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/followers/remove', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/emoji/upload',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'Base 64 encoded image data' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/emoji/upload', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/emoji/delete',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/emoji/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/adminpass',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/adminpass', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/streamkeys',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(StreamKeySchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/streamkeys', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/pagecontent',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/pagecontent', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/streamtitle',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/streamtitle', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/name',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/name', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/serversummary',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/serversummary', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/offlinemessage',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/offlinemessage', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/welcomemessage',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/welcomemessage', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/disable',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/disable', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/joinmessagesenabled',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/joinmessagesenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/establishedusermode',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/establishedusermode', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/forbiddenusernames',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/forbiddenusernames', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/suggestedusernames',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/suggestedusernames', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/spamprotectionenabled',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/spamprotectionenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/slurfilterenabled',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/slurfilterenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/chat/requireauthentication',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/chat/requireauthentication', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/video/codec',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/video/codec', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/video/streamlatencylevel',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/video/streamlatencylevel', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/video/streamoutputvariants',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(StreamOutputVariantSchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/video/streamoutputvariants', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/appearance',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/appearance', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/logo',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/logo', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/favicon',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/config/favicon', (c) => { throw new Error('Not implemented') })
  .options('/admin/config/favicon', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/tags',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/tags', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/ffmpegpath',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/ffmpegpath', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/webserverport',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/webserverport', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/webserverip',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/webserverip', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/rtmpserverport',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/rtmpserverport', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/rtmpserverbindaddress',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/rtmpserverbindaddress', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/sockethostoverride',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/sockethostoverride', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/videoservingendpoint',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/videoservingendpoint', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/nsfw',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/nsfw', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/autoplay',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/autoplay', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/directoryenabled',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/directoryenabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/socialhandles',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(SocialHandleSchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/socialhandles', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/s3',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(S3InfoSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/s3', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/serverurl',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/serverurl', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/externalactions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(ExternalActionSchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/externalactions', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/customstyles',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/customstyles', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/customjavascript',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/customjavascript', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/hideviewercount',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/hideviewercount', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/disablesearchindexing',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/disablesearchindexing', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/enable',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/enable', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/private',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/private', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/showengagement',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/showengagement', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/enablequotes',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/enablequotes', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/hidefollowers',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/hidefollowers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/username',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/username', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/livemessage',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/livemessage', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/federation/blockdomains',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/federation/blockdomains', (c) => { throw new Error('Not implemented') })
  .get('/admin/federation/servers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/federation/servers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the federated Owncast server',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/federation/servers', (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/federation/servers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .options(
    '/admin/federation/servers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .put(
    '/admin/federation/servers/:id/reorder',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.Literals(['up', 'down']).annotate({
            description: 'Move the server up (higher priority) or down (lower priority)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/servers/:id/reorder',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get('/admin/federation/feature-requests', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/notifications/discord',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(DiscordNotificationConfigurationSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/notifications/discord', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/notifications/browser',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(BrowserNotificationConfigurationSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/config/notifications/browser', (c) => { throw new Error('Not implemented') })
  .get('/admin/webhooks', (c) => { throw new Error('Not implemented') })
  .options('/admin/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/delete',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/webhooks/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String),
          events: Schema.optionalKey(Schema.Array(WebhookEventTypeSchema)),
          secret: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/webhooks/create', (c) => { throw new Error('Not implemented') })
  .get('/admin/accesstokens', (c) => { throw new Error('Not implemented') })
  .options('/admin/accesstokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/accesstokens/delete',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/accesstokens/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/accesstokens/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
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
  .post(
    '/admin/federation/send',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/federation/send', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/federation/actions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The number of items to skip before starting to collect the result set',
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: 'The numbers of items to return' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/admin/federation/actions', (c) => { throw new Error('Not implemented') })
