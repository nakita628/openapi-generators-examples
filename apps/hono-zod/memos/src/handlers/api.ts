import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ai:suggestTags', sValidator('json', SuggestTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/ai:transcribe', sValidator('json', TranscribeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/attachments',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments',
    sValidator('query', z.object({ attachmentId: z.string().exactOptional() })),
    sValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments/:attachment',
    sValidator('param', z.object({ attachment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/attachments/:attachment',
    sValidator('param', z.object({ attachment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/attachments/:attachment',
    sValidator('param', z.object({ attachment: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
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
    sValidator('query', z.object({ identityProviderId: z.string().exactOptional() })),
    sValidator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-providers/:identity-provider',
    sValidator('param', z.object({ 'identity-provider': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-providers/:identity-provider',
    sValidator('param', z.object({ 'identity-provider': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-providers/:identity-provider',
    sValidator('param', z.object({ 'identity-provider': z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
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
    sValidator('param', z.object({ instance: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/instance/:instance/*',
    sValidator('param', z.object({ instance: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', InstanceSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos',
    sValidator('query', z.object({ memoId: z.string().exactOptional() })),
    sValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/-/linkMetadata',
    sValidator('query', z.object({ url: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/-/linkMetadata:batchGet',
    sValidator('json', BatchGetLinkMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/:memo', sValidator('param', z.object({ memo: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/memos/:memo',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/attachments',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/attachments',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator('json', SetMemoAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/reactions',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/reactions',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator('json', UpsertMemoReactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/reactions/:reaction',
    sValidator('param', z.object({ memo: z.string(), reaction: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/relations',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/relations',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator('json', SetMemoRelationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/:memo/shares', sValidator('param', z.object({ memo: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/memos/:memo/shares',
    sValidator('param', z.object({ memo: z.string() })),
    sValidator('json', MemoShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/shares/:share',
    sValidator('param', z.object({ memo: z.string(), share: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos:semanticSearch',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/shares/:shareToken/memo',
    sValidator('param', z.object({ shareToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces',
    sValidator('query', z.object({ spaceId: z.string().exactOptional() })),
    sValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/:space', sValidator('param', z.object({ space: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/spaces/:space', sValidator('param', z.object({ space: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/spaces/:space',
    sValidator('param', z.object({ space: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations',
    sValidator('param', z.object({ space: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations',
    sValidator('param', z.object({ space: z.string() })),
    sValidator('json', SpaceInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations/:invitation',
    sValidator('param', z.object({ space: z.string(), invitation: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/invitations/:invitation',
    sValidator('param', z.object({ space: z.string(), invitation: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:accept',
    sValidator('param', z.object({ space: z.string(), invitation: z.string() })),
    sValidator('json', AcceptSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:decline',
    sValidator('param', z.object({ space: z.string(), invitation: z.string() })),
    sValidator('json', DeclineSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members',
    sValidator('param', z.object({ space: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members/:member',
    sValidator('param', z.object({ space: z.string(), member: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/members/:member',
    sValidator('param', z.object({ space: z.string(), member: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space/members/:member',
    sValidator('param', z.object({ space: z.string(), member: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', SpaceMemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    sValidator(
      'query',
      z.object({
        userId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        requestId: z.string().exactOptional(),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('query', z.object({ readMask: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        updateMask: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities',
    sValidator('param', z.object({ user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/linkedIdentities',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', CreateLinkedIdentityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator('param', z.object({ user: z.string(), linkedIdentity: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator('param', z.object({ user: z.string(), linkedIdentity: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/notifications',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/notifications/:notification',
    sValidator('param', z.object({ user: z.string(), notification: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/notifications/:notification',
    sValidator('param', z.object({ user: z.string(), notification: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', UserNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', CreatePersonalAccessTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/personalAccessTokens/:personalAccessToken',
    sValidator('param', z.object({ user: z.string(), personalAccessToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings/:setting',
    sValidator('param', z.object({ user: z.string(), setting: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/settings/:setting',
    sValidator('param', z.object({ user: z.string(), setting: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', UserSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/spaceInvitations',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/stats',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/:user/usage', sValidator('param', z.object({ user: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/users/:user/views', sValidator('param', z.object({ user: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users/:user/views',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('query', z.object({ validateOnly: z.stringbool().exactOptional() })),
    sValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views/:view',
    sValidator('param', z.object({ user: z.string(), view: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/views/:view',
    sValidator('param', z.object({ user: z.string(), view: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/views/:view',
    sValidator('param', z.object({ user: z.string(), view: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views:reorder',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', ReorderMemoViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/:user/webhooks', sValidator('param', z.object({ user: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users/:user/webhooks',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/webhooks/:webhook',
    sValidator('param', z.object({ user: z.string(), webhook: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/webhooks/:webhook',
    sValidator('param', z.object({ user: z.string(), webhook: z.string() })),
    sValidator('query', z.object({ updateMask: z.string().exactOptional() })),
    sValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks/:webhook:getSigningSecret',
    sValidator('param', z.object({ user: z.string(), webhook: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user:getStats',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user:importMemos',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', ImportMemosRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users:batchGet', sValidator('json', BatchGetUsersRequestSchema), (c) => { throw new Error('Not implemented') })
