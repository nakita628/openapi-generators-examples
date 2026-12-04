import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const indexPhpHandler = new Hono()
  .post(
    '/index.php/ocm/shares',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shareWith: Schema.String.annotate({
            description: 'The user who the share will be shared with',
          }),
          name: Schema.String.annotate({ description: 'The resource name (e.g. document.odt)' }),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Share description' }),
          ),
          providerId: Schema.String.annotate({ description: 'Resource UID on the provider side' }),
          owner: Schema.String.annotate({
            description: 'Provider specific UID of the user who owns the resource',
          }),
          ownerDisplayName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display name of the user who shared the item',
            }),
          ),
          sharedBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Provider specific UID of the user who shared the resource',
            }),
          ),
          sharedByDisplayName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display name of the user who shared the resource',
            }),
          ),
          protocol: Schema.Struct({
            name: Schema.String,
            options: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
            webdav: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          }).annotate({
            description:
              "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
          }),
          shareType: Schema.String.annotate({ description: "'group' or 'user' share" }),
          resourceType: Schema.String.annotate({ description: "'file', 'calendar',..." }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/ocm/notifications',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notificationType: Schema.String.annotate({
            description: 'Notification type, e.g. SHARE_ACCEPTED',
          }),
          resourceType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'calendar, file, contact,...' }),
          ),
          providerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'ID of the share' }),
          ),
          notification: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
              description: 'The actual payload of the notification',
            }),
          ),
          senderDomain: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Domain of the sending server' }),
          ),
          shareType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Type of the recipient the notification is about, e.g. user',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
