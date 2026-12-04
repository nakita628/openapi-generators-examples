import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const indexPhpHandler = new Hono()
  .post(
    '/index.php/ocm/shares',
    tbValidator(
      'json',
      Type.Object({
        shareWith: Type.String({ description: 'The user who the share will be shared with' }),
        name: Type.String({ description: 'The resource name (e.g. document.odt)' }),
        description: Type.Optional(
          Type.Union([Type.String({ description: 'Share description' }), Type.Null()]),
        ),
        providerId: Type.String({ description: 'Resource UID on the provider side' }),
        owner: Type.String({
          description: 'Provider specific UID of the user who owns the resource',
        }),
        ownerDisplayName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Display name of the user who shared the item' }),
            Type.Null(),
          ]),
        ),
        sharedBy: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Provider specific UID of the user who shared the resource',
            }),
            Type.Null(),
          ]),
        ),
        sharedByDisplayName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Display name of the user who shared the resource' }),
            Type.Null(),
          ]),
        ),
        protocol: Type.Object(
          {
            name: Type.String(),
            options: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
            webdav: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
          },
          {
            description:
              "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
          },
        ),
        shareType: Type.String({ description: "'group' or 'user' share" }),
        resourceType: Type.String({ description: "'file', 'calendar',..." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/ocm/notifications',
    tbValidator(
      'json',
      Type.Object({
        notificationType: Type.String({ description: 'Notification type, e.g. SHARE_ACCEPTED' }),
        resourceType: Type.Optional(
          Type.Union([Type.String({ description: 'calendar, file, contact,...' }), Type.Null()]),
        ),
        providerId: Type.Optional(
          Type.Union([Type.String({ description: 'ID of the share' }), Type.Null()]),
        ),
        notification: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Object({}), {
              description: 'The actual payload of the notification',
            }),
            Type.Null(),
          ]),
        ),
        senderDomain: Type.Optional(
          Type.Union([Type.String({ description: 'Domain of the sending server' }), Type.Null()]),
        ),
        shareType: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Type of the recipient the notification is about, e.g. user',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
