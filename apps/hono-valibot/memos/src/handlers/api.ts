import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AcceptSpaceInvitationRequestSchema,
  AttachmentSchema,
  BatchDeleteAttachmentsRequestSchema,
  BatchGetInstanceSettingsRequestSchema,
  BatchGetLinkMetadataRequestSchema,
  BatchGetUsersRequestSchema,
  CreateLinkedIdentityRequestSchema,
  CreatePersonalAccessTokenRequestSchema,
  DeclineSpaceInvitationRequestSchema,
  IdentityProviderSchema,
  ImportMemosRequestSchema,
  InstanceSettingSchema,
  MemoSchema,
  MemoShareSchema,
  MemoViewSchema,
  RefreshTokenRequestSchema,
  ReorderMemoViewsRequestSchema,
  SetMemoAttachmentsRequestSchema,
  SetMemoRelationsRequestSchema,
  SignInRequestSchema,
  SpaceSchema,
  SpaceInvitationSchema,
  SpaceMemberSchema,
  SuggestTagsRequestSchema,
  TestInstanceEmailSettingRequestSchema,
  TranscribeRequestSchema,
  UploadAttachmentRequestSchema,
  UpsertMemoReactionRequestSchema,
  UserSchema,
  UserNotificationSchema,
  UserSettingSchema,
  UserWebhookSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/ai/embeddingIndexStatus', (c) => { throw new Error('Not implemented') })
  .get('/api/ai/providerTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ai/providers/:providerId/models',
    sValidator('param', v.object({ providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ai:suggestTags', sValidator('json', SuggestTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/ai:transcribe', sValidator('json', TranscribeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/attachments',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          orderBy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments',
    sValidator('query', v.partial(v.object({ attachmentId: v.string() }))),
    sValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments/:attachment',
    sValidator('param', v.object({ attachment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/attachments/:attachment',
    sValidator('param', v.object({ attachment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/attachments/:attachment',
    sValidator('param', v.object({ attachment: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments:batchDelete',
    sValidator('json', BatchDeleteAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/attachments:upload', sValidator('json', UploadAttachmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/auth/me', (c) => { throw new Error('Not implemented') })
  .post('/api/auth/refresh', sValidator('json', RefreshTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/auth/signin', sValidator('json', SignInRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/auth/signout', (c) => { throw new Error('Not implemented') })
  .get('/api/identity-providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/identity-providers',
    sValidator('query', v.partial(v.object({ identityProviderId: v.string() }))),
    sValidator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-providers/:identity-provider',
    sValidator('param', v.object({ 'identity-provider': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-providers/:identity-provider',
    sValidator('param', v.object({ 'identity-provider': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-providers/:identity-provider',
    sValidator('param', v.object({ 'identity-provider': v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/instance/configuration', (c) => { throw new Error('Not implemented') })
  .get('/api/instance/profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/instance/settings/notification:testEmail',
    sValidator('json', TestInstanceEmailSettingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/instance/settings:batchGet',
    sValidator('json', BatchGetInstanceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/instance/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/instance/:instance/*',
    sValidator('param', v.object({ instance: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/instance/:instance/*',
    sValidator('param', v.object({ instance: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', InstanceSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          showDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos',
    sValidator('query', v.partial(v.object({ memoId: v.string() }))),
    sValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/-/linkMetadata',
    sValidator('query', v.partial(v.object({ url: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/-/linkMetadata:batchGet',
    sValidator('json', BatchGetLinkMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/:memo', sValidator('param', v.object({ memo: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/memos/:memo',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/attachments',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/attachments',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator('json', SetMemoAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/reactions',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/reactions',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator('json', UpsertMemoReactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/reactions/:reaction',
    sValidator('param', v.object({ memo: v.string(), reaction: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/relations',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/relations',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator('json', SetMemoRelationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/:memo/shares', sValidator('param', v.object({ memo: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/memos/:memo/shares',
    sValidator('param', v.object({ memo: v.string() })),
    sValidator('json', MemoShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/shares/:share',
    sValidator('param', v.object({ memo: v.string(), share: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos:semanticSearch',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/shares/:shareToken/memo',
    sValidator('param', v.object({ shareToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces',
    sValidator('query', v.partial(v.object({ spaceId: v.string() }))),
    sValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/:space', sValidator('param', v.object({ space: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/spaces/:space', sValidator('param', v.object({ space: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/spaces/:space',
    sValidator('param', v.object({ space: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations',
    sValidator('param', v.object({ space: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations',
    sValidator('param', v.object({ space: v.string() })),
    sValidator('json', SpaceInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations/:invitation',
    sValidator('param', v.object({ space: v.string(), invitation: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/invitations/:invitation',
    sValidator('param', v.object({ space: v.string(), invitation: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:accept',
    sValidator('param', v.object({ space: v.string(), invitation: v.string() })),
    sValidator('json', AcceptSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:decline',
    sValidator('param', v.object({ space: v.string(), invitation: v.string() })),
    sValidator('json', DeclineSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members',
    sValidator('param', v.object({ space: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members/:member',
    sValidator('param', v.object({ space: v.string(), member: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/members/:member',
    sValidator('param', v.object({ space: v.string(), member: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space/members/:member',
    sValidator('param', v.object({ space: v.string(), member: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', SpaceMemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          showDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.string(),
          validateOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          requestId: v.string(),
        }),
      ),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('query', v.partial(v.object({ readMask: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          updateMask: v.string(),
          allowMissing: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities',
    sValidator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/linkedIdentities',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('json', CreateLinkedIdentityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator('param', v.object({ user: v.string(), linkedIdentity: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator('param', v.object({ user: v.string(), linkedIdentity: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/notifications',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/notifications/:notification',
    sValidator('param', v.object({ user: v.string(), notification: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/notifications/:notification',
    sValidator('param', v.object({ user: v.string(), notification: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', UserNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('json', CreatePersonalAccessTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/personalAccessTokens/:personalAccessToken',
    sValidator('param', v.object({ user: v.string(), personalAccessToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings/:setting',
    sValidator('param', v.object({ user: v.string(), setting: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/settings/:setting',
    sValidator('param', v.object({ user: v.string(), setting: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', UserSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/spaceInvitations',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/stats',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/:user/usage', sValidator('param', v.object({ user: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/users/:user/views', sValidator('param', v.object({ user: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users/:user/views',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          validateOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views/:view',
    sValidator('param', v.object({ user: v.string(), view: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/views/:view',
    sValidator('param', v.object({ user: v.string(), view: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/views/:view',
    sValidator('param', v.object({ user: v.string(), view: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views:reorder',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('json', ReorderMemoViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/:user/webhooks', sValidator('param', v.object({ user: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users/:user/webhooks',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/webhooks/:webhook',
    sValidator('param', v.object({ user: v.string(), webhook: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/webhooks/:webhook',
    sValidator('param', v.object({ user: v.string(), webhook: v.string() })),
    sValidator('query', v.partial(v.object({ updateMask: v.string() }))),
    sValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks/:webhook:getSigningSecret',
    sValidator('param', v.object({ user: v.string(), webhook: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user:getStats',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user:importMemos',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('json', ImportMemosRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users:batchGet', sValidator('json', BatchGetUsersRequestSchema), (c) => { throw new Error('Not implemented') })
