import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        shareWith: z.string().meta({ description: 'The user who the share will be shared with' }),
        name: z.string().meta({ description: 'The resource name (e.g. document.odt)' }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Share description' })
          .exactOptional(),
        providerId: z.string().meta({ description: 'Resource UID on the provider side' }),
        owner: z
          .string()
          .meta({ description: 'Provider specific UID of the user who owns the resource' }),
        ownerDisplayName: z
          .string()
          .nullable()
          .meta({ description: 'Display name of the user who shared the item' })
          .exactOptional(),
        sharedBy: z
          .string()
          .nullable()
          .meta({ description: 'Provider specific UID of the user who shared the resource' })
          .exactOptional(),
        sharedByDisplayName: z
          .string()
          .nullable()
          .meta({ description: 'Display name of the user who shared the resource' })
          .exactOptional(),
        protocol: z
          .object({
            name: z.string(),
            options: z.record(z.string(), z.object({})).exactOptional(),
            webdav: z.record(z.string(), z.object({})).exactOptional(),
          })
          .meta({
            description:
              "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
          }),
        shareType: z.string().meta({ description: "'group' or 'user' share" }),
        resourceType: z.string().meta({ description: "'file', 'calendar',..." }),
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
          content: { 'application/json': { schema: resolver(z.record(z.string(), z.object({}))) } },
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
      z.object({
        notificationType: z
          .string()
          .meta({ description: 'Notification type, e.g. SHARE_ACCEPTED' }),
        resourceType: z
          .string()
          .nullable()
          .meta({ description: 'calendar, file, contact,...' })
          .exactOptional(),
        providerId: z.string().nullable().meta({ description: 'ID of the share' }).exactOptional(),
        notification: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'The actual payload of the notification' })
          .exactOptional(),
        senderDomain: z
          .string()
          .nullable()
          .meta({ description: 'Domain of the sending server' })
          .exactOptional(),
        shareType: z
          .string()
          .nullable()
          .meta({ description: 'Type of the recipient the notification is about, e.g. user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
