import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddShareSchema = type({ recipientDisplayName: 'string', 'recipientUserId?': 'string' })

export type AddShare = typeof AddShareSchema.infer

export const ErrorSchema = type({ message: 'string' })

export type Error = typeof ErrorSchema.infer

export const ValidationErrorSchema = type(ErrorSchema).and(
  type({ validationErrors: type(type({ name: 'string', message: 'string | null' })).array() }),
)

export type ValidationError = typeof ValidationErrorSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postIndexPhpOcmSharesHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': AddShareSchema['~standard'] },
})

export const postIndexPhpOcmNotificationsHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': type({}) })['~standard'] },
})
