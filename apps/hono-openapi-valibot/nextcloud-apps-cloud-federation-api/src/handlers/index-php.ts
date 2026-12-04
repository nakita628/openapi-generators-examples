import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AddShareSchema, ErrorSchema, ValidationErrorSchema } from '../components'

export const indexPhpHandler = new Hono()
  .post(
    '/index.php/ocm/shares',
    describeRoute({
      operationId: 'request_handler-add-share',
      summary: 'Add share',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description:
            'The notification was successfully received. The display name of the recipient might be returned in the body',
          content: { 'application/json': { schema: resolver(AddShareSchema) } },
        },
        '400': {
          description:
            'Bad request due to invalid parameters, e.g. when `shareWith` is not found or required properties are missing',
          content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
        },
        '501': {
          description: 'Share type or the resource type is not supported',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.object({
        shareWith: v.pipe(v.string(), v.description('The user who the share will be shared with')),
        name: v.pipe(v.string(), v.description('The resource name (e.g. document.odt)')),
        description: v.optional(v.pipe(v.nullable(v.string()), v.description('Share description'))),
        providerId: v.pipe(v.string(), v.description('Resource UID on the provider side')),
        owner: v.pipe(
          v.string(),
          v.description('Provider specific UID of the user who owns the resource'),
        ),
        ownerDisplayName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display name of the user who shared the item'),
          ),
        ),
        sharedBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Provider specific UID of the user who shared the resource'),
          ),
        ),
        sharedByDisplayName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display name of the user who shared the resource'),
          ),
        ),
        protocol: v.pipe(
          v.object({
            name: v.string(),
            options: v.optional(v.record(v.string(), v.object({}))),
            webdav: v.optional(v.record(v.string(), v.object({}))),
          }),
          v.description(
            "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
          ),
        ),
        shareType: v.pipe(v.string(), v.description("'group' or 'user' share")),
        resourceType: v.pipe(v.string(), v.description("'file', 'calendar',...")),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/ocm/notifications',
    describeRoute({
      operationId: 'request_handler-receive-notification',
      summary: 'Send a notification about a known share or resource',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'The notification was successfully received',
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.object({}))) } },
        },
        '400': {
          description:
            'Bad request due to invalid parameters, e.g. when `type` is invalid or missing',
          content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
        },
        '403': {
          description: 'Getting resource is not allowed',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '501': {
          description: 'The resource type or the notification type is not supported',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.object({
        notificationType: v.pipe(
          v.string(),
          v.description('Notification type, e.g. SHARE_ACCEPTED'),
        ),
        resourceType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('calendar, file, contact,...')),
        ),
        providerId: v.optional(v.pipe(v.nullable(v.string()), v.description('ID of the share'))),
        notification: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('The actual payload of the notification'),
          ),
        ),
        senderDomain: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Domain of the sending server')),
        ),
        shareType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Type of the recipient the notification is about, e.g. user'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
