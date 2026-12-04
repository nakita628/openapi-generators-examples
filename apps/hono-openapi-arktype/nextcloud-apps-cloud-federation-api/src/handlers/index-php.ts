import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        shareWith: type('string').describe('The user who the share will be shared with'),
        name: type('string').describe('The resource name (e.g. document.odt)'),
        'description?': type('string | null').describe('Share description'),
        providerId: type('string').describe('Resource UID on the provider side'),
        owner: type('string').describe('Provider specific UID of the user who owns the resource'),
        'ownerDisplayName?': type('string | null').describe(
          'Display name of the user who shared the item',
        ),
        'sharedBy?': type('string | null').describe(
          'Provider specific UID of the user who shared the resource',
        ),
        'sharedByDisplayName?': type('string | null').describe(
          'Display name of the user who shared the resource',
        ),
        protocol: type({
          name: 'string',
          'options?': type({ '[string]': type({}) }),
          'webdav?': type({ '[string]': type({}) }),
        }).describe(
          "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
        ),
        shareType: type('string').describe("'group' or 'user' share"),
        resourceType: type('string').describe("'file', 'calendar',..."),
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
          content: { 'application/json': { schema: resolver(type({ '[string]': type({}) })) } },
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
      type({
        notificationType: type('string').describe('Notification type, e.g. SHARE_ACCEPTED'),
        'resourceType?': type('string | null').describe('calendar, file, contact,...'),
        'providerId?': type('string | null').describe('ID of the share'),
        'notification?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('The actual payload of the notification'),
        'senderDomain?': type('string | null').describe('Domain of the sending server'),
        'shareType?': type('string | null').describe(
          'Type of the recipient the notification is about, e.g. user',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
