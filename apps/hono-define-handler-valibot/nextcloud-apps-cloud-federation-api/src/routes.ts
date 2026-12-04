import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddShareSchema = v.object({
  recipientDisplayName: v.string(),
  recipientUserId: v.optional(v.string()),
})

export type AddShare = v.InferOutput<typeof AddShareSchema>

export const ErrorSchema = v.object({ message: v.string() })

export type Error = v.InferOutput<typeof ErrorSchema>

export const ValidationErrorSchema = v.intersect([
  ErrorSchema,
  v.object({
    validationErrors: v.array(v.object({ name: v.string(), message: v.nullable(v.string()) })),
  }),
])

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postIndexPhpOcmSharesHandler = defineHandler({
  json: v.object({
    shareWith: v.pipe(v.string(), v.description('The user who the share will be shared with')),
    name: v.pipe(v.string(), v.description('The resource name (e.g. document.odt)')),
    description: v.optional(v.pipe(v.nullable(v.string()), v.description('Share description'))),
    providerId: v.pipe(v.string(), v.description('Resource UID on the provider side')),
    owner: v.pipe(
      v.string(),
      v.description('Provider specific UID of the user who owns the resource'),
    ),
    ownerDisplayName: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Display name of the user who shared the item')),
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
  response: AddShareSchema,
})

export const postIndexPhpOcmNotificationsHandler = defineHandler({
  json: v.object({
    notificationType: v.pipe(v.string(), v.description('Notification type, e.g. SHARE_ACCEPTED')),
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
  response: v.record(v.string(), v.object({})),
})
