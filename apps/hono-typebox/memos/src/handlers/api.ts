import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ai:suggestTags', tbValidator('json', SuggestTagsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/ai:transcribe', tbValidator('json', TranscribeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/attachments',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments',
    tbValidator('query', Type.Object({ attachmentId: Type.Optional(Type.String()) })),
    tbValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments/:attachment',
    tbValidator('param', Type.Object({ attachment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/attachments/:attachment',
    tbValidator('param', Type.Object({ attachment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/attachments/:attachment',
    tbValidator('param', Type.Object({ attachment: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments:batchDelete',
    tbValidator('json', BatchDeleteAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/attachments:upload', tbValidator('json', UploadAttachmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/auth/me', (c) => { throw new Error('Not implemented') })
  .post('/api/auth/refresh', tbValidator('json', RefreshTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/auth/signin', tbValidator('json', SignInRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/auth/signout', (c) => { throw new Error('Not implemented') })
  .get('/api/identity-providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/identity-providers',
    tbValidator('query', Type.Object({ identityProviderId: Type.Optional(Type.String()) })),
    tbValidator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-providers/:identity-provider',
    tbValidator('param', Type.Object({ 'identity-provider': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-providers/:identity-provider',
    tbValidator('param', Type.Object({ 'identity-provider': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-providers/:identity-provider',
    tbValidator('param', Type.Object({ 'identity-provider': Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/instance/configuration', (c) => { throw new Error('Not implemented') })
  .get('/api/instance/profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/instance/settings/notification:testEmail',
    tbValidator('json', TestInstanceEmailSettingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/instance/settings:batchGet',
    tbValidator('json', BatchGetInstanceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/instance/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/instance/:instance/*',
    tbValidator('param', Type.Object({ instance: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/instance/:instance/*',
    tbValidator('param', Type.Object({ instance: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', InstanceSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        showDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        state: Type.Optional(
          Type.Union([
            Type.Literal('STATE_UNSPECIFIED'),
            Type.Literal('NORMAL'),
            Type.Literal('ARCHIVED'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos',
    tbValidator('query', Type.Object({ memoId: Type.Optional(Type.String()) })),
    tbValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/-/linkMetadata',
    tbValidator('query', Type.Object({ url: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/-/linkMetadata:batchGet',
    tbValidator('json', BatchGetLinkMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/memos/:memo', tbValidator('param', Type.Object({ memo: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/memos/:memo',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/attachments',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/attachments',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator('json', SetMemoAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/reactions',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/reactions',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator('json', UpsertMemoReactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/reactions/:reaction',
    tbValidator('param', Type.Object({ memo: Type.String(), reaction: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/relations',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/relations',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator('json', SetMemoRelationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/shares',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/shares',
    tbValidator('param', Type.Object({ memo: Type.String() })),
    tbValidator('json', MemoShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/shares/:share',
    tbValidator('param', Type.Object({ memo: Type.String(), share: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos:semanticSearch',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('STATE_UNSPECIFIED'),
            Type.Literal('NORMAL'),
            Type.Literal('ARCHIVED'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/shares/:shareToken/memo',
    tbValidator('param', Type.Object({ shareToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces',
    tbValidator('query', Type.Object({ spaceId: Type.Optional(Type.String()) })),
    tbValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/:space', tbValidator('param', Type.Object({ space: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/spaces/:space',
    tbValidator('param', Type.Object({ space: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space',
    tbValidator('param', Type.Object({ space: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations',
    tbValidator('param', Type.Object({ space: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations',
    tbValidator('param', Type.Object({ space: Type.String() })),
    tbValidator('json', SpaceInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations/:invitation',
    tbValidator('param', Type.Object({ space: Type.String(), invitation: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/invitations/:invitation',
    tbValidator('param', Type.Object({ space: Type.String(), invitation: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:accept',
    tbValidator('param', Type.Object({ space: Type.String(), invitation: Type.String() })),
    tbValidator('json', AcceptSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:decline',
    tbValidator('param', Type.Object({ space: Type.String(), invitation: Type.String() })),
    tbValidator('json', DeclineSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members',
    tbValidator('param', Type.Object({ space: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members/:member',
    tbValidator('param', Type.Object({ space: Type.String(), member: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/members/:member',
    tbValidator('param', Type.Object({ space: Type.String(), member: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space/members/:member',
    tbValidator('param', Type.Object({ space: Type.String(), member: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', SpaceMemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        showDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        validateOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        requestId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('query', Type.Object({ readMask: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        updateMask: Type.Optional(Type.String()),
        allowMissing: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities',
    tbValidator('param', Type.Object({ user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/linkedIdentities',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', CreateLinkedIdentityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    tbValidator('param', Type.Object({ user: Type.String(), linkedIdentity: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    tbValidator('param', Type.Object({ user: Type.String(), linkedIdentity: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/notifications',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/notifications/:notification',
    tbValidator('param', Type.Object({ user: Type.String(), notification: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/notifications/:notification',
    tbValidator('param', Type.Object({ user: Type.String(), notification: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', UserNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/personalAccessTokens',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/personalAccessTokens',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', CreatePersonalAccessTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/personalAccessTokens/:personalAccessToken',
    tbValidator('param', Type.Object({ user: Type.String(), personalAccessToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings/:setting',
    tbValidator('param', Type.Object({ user: Type.String(), setting: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/settings/:setting',
    tbValidator('param', Type.Object({ user: Type.String(), setting: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', UserSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/spaceInvitations',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/stats',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('STATE_UNSPECIFIED'),
            Type.Literal('NORMAL'),
            Type.Literal('ARCHIVED'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/usage',
    tbValidator('param', Type.Object({ user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views',
    tbValidator('param', Type.Object({ user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        validateOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views/:view',
    tbValidator('param', Type.Object({ user: Type.String(), view: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/views/:view',
    tbValidator('param', Type.Object({ user: Type.String(), view: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/views/:view',
    tbValidator('param', Type.Object({ user: Type.String(), view: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views:reorder',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', ReorderMemoViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks',
    tbValidator('param', Type.Object({ user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/webhooks',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/webhooks/:webhook',
    tbValidator('param', Type.Object({ user: Type.String(), webhook: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/webhooks/:webhook',
    tbValidator('param', Type.Object({ user: Type.String(), webhook: Type.String() })),
    tbValidator('query', Type.Object({ updateMask: Type.Optional(Type.String()) })),
    tbValidator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks/:webhook:getSigningSecret',
    tbValidator('param', Type.Object({ user: Type.String(), webhook: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user:getStats',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user:importMemos',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', ImportMemosRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users:batchGet', tbValidator('json', BatchGetUsersRequestSchema), (c) => { throw new Error('Not implemented') })
