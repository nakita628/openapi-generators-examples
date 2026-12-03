import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ai:suggestTags', sValidator('json', SuggestTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/ai:transcribe', sValidator('json', TranscribeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/attachments',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments',
    sValidator('query', type({ 'attachmentId?': 'string' })),
    sValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments/:attachment',
    sValidator('param', type({ attachment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/attachments/:attachment',
    sValidator('param', type({ attachment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/attachments/:attachment',
    sValidator('param', type({ attachment: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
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
    sValidator('query', type({ 'identityProviderId?': 'string' })),
    sValidator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-providers/:identity-provider',
    sValidator('param', type({ 'identity-provider': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-providers/:identity-provider',
    sValidator('param', type({ 'identity-provider': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-providers/:identity-provider',
    sValidator('param', type({ 'identity-provider': 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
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
  .get('/api/instance/:instance/*', sValidator('param', type({ instance: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/instance/:instance/*',
    sValidator('param', type({ instance: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', InstanceSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos',
    sValidator('query', type({ 'memoId?': 'string' })),
    sValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/-/linkMetadata', sValidator('query', type({ 'url?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/memos/-/linkMetadata:batchGet',
    sValidator('json', BatchGetLinkMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/:memo', sValidator('param', type({ memo: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/memos/:memo',
    sValidator('param', type({ memo: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo',
    sValidator('param', type({ memo: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/attachments',
    sValidator('param', type({ memo: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/attachments',
    sValidator('param', type({ memo: 'string' })),
    sValidator('json', SetMemoAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/reactions',
    sValidator('param', type({ memo: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/reactions',
    sValidator('param', type({ memo: 'string' })),
    sValidator('json', UpsertMemoReactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/reactions/:reaction',
    sValidator('param', type({ memo: 'string', reaction: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/relations',
    sValidator('param', type({ memo: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/relations',
    sValidator('param', type({ memo: 'string' })),
    sValidator('json', SetMemoRelationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/:memo/shares', sValidator('param', type({ memo: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/memos/:memo/shares',
    sValidator('param', type({ memo: 'string' })),
    sValidator('json', MemoShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/shares/:share',
    sValidator('param', type({ memo: 'string', share: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos:semanticSearch',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
        'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/shares/:shareToken/memo',
    sValidator('param', type({ shareToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces',
    sValidator('query', type({ 'spaceId?': 'string' })),
    sValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/:space', sValidator('param', type({ space: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/spaces/:space', sValidator('param', type({ space: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/spaces/:space',
    sValidator('param', type({ space: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations',
    sValidator('param', type({ space: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations',
    sValidator('param', type({ space: 'string' })),
    sValidator('json', SpaceInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations/:invitation',
    sValidator('param', type({ space: 'string', invitation: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/invitations/:invitation',
    sValidator('param', type({ space: 'string', invitation: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:accept',
    sValidator('param', type({ space: 'string', invitation: 'string' })),
    sValidator('json', AcceptSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:decline',
    sValidator('param', type({ space: 'string', invitation: 'string' })),
    sValidator('json', DeclineSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members',
    sValidator('param', type({ space: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members/:member',
    sValidator('param', type({ space: 'string', member: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/members/:member',
    sValidator('param', type({ space: 'string', member: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space/members/:member',
    sValidator('param', type({ space: 'string', member: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', SpaceMemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    sValidator(
      'query',
      type({
        'userId?': 'string',
        'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requestId?': 'string',
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator('query', type({ 'readMask?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'updateMask?': 'string',
        'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities',
    sValidator('param', type({ user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/linkedIdentities',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', CreateLinkedIdentityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator('param', type({ user: 'string', linkedIdentity: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator('param', type({ user: 'string', linkedIdentity: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/notifications',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/notifications/:notification',
    sValidator('param', type({ user: 'string', notification: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/notifications/:notification',
    sValidator('param', type({ user: 'string', notification: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', UserNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', CreatePersonalAccessTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/personalAccessTokens/:personalAccessToken',
    sValidator('param', type({ user: 'string', personalAccessToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings/:setting',
    sValidator('param', type({ user: 'string', setting: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/settings/:setting',
    sValidator('param', type({ user: 'string', setting: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', UserSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/spaceInvitations',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/stats',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({ 'filter?': 'string', 'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/:user/usage', sValidator('param', type({ user: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/users/:user/views', sValidator('param', type({ user: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users/:user/views',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views/:view',
    sValidator('param', type({ user: 'string', view: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/views/:view',
    sValidator('param', type({ user: 'string', view: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/views/:view',
    sValidator('param', type({ user: 'string', view: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views:reorder',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', ReorderMemoViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/:user/webhooks', sValidator('param', type({ user: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users/:user/webhooks',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/webhooks/:webhook',
    sValidator('param', type({ user: 'string', webhook: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/webhooks/:webhook',
    sValidator('param', type({ user: 'string', webhook: 'string' })),
    sValidator('query', type({ 'updateMask?': 'string' })),
    sValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks/:webhook:getSigningSecret',
    sValidator('param', type({ user: 'string', webhook: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user:getStats',
    sValidator('param', type({ user: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user:importMemos',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', ImportMemosRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users:batchGet', sValidator('json', BatchGetUsersRequestSchema), (c) => { throw new Error('Not implemented') })
