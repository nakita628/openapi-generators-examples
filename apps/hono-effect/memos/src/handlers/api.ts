import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ai:suggestTags',
    sValidator('json', Schema.toStandardSchemaV1(SuggestTagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ai:transcribe',
    sValidator('json', Schema.toStandardSchemaV1(TranscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ attachmentId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments/:attachment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attachment: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/attachments/:attachment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attachment: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/attachments/:attachment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ attachment: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments:batchDelete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteAttachmentsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments:upload',
    sValidator('json', Schema.toStandardSchemaV1(UploadAttachmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auth/refresh',
    sValidator('json', Schema.toStandardSchemaV1(RefreshTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/signin',
    sValidator('json', Schema.toStandardSchemaV1(SignInRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/signout', (c) => { throw new Error('Not implemented') })
  .get('/api/identity-providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/identity-providers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identityProviderId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-providers/:identity-provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'identity-provider': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-providers/:identity-provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'identity-provider': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-providers/:identity-provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'identity-provider': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/instance/configuration', (c) => { throw new Error('Not implemented') })
  .get('/api/instance/profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/instance/settings/notification:testEmail',
    sValidator('json', Schema.toStandardSchemaV1(TestInstanceEmailSettingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/instance/settings:batchGet',
    sValidator('json', Schema.toStandardSchemaV1(BatchGetInstanceSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/instance/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/instance/:instance/*',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/instance/:instance/*',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InstanceSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ memoId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/-/linkMetadata',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/-/linkMetadata:batchGet',
    sValidator('json', Schema.toStandardSchemaV1(BatchGetLinkMetadataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/attachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/attachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SetMemoAttachmentsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/reactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/reactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpsertMemoReactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/reactions/:reaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String, reaction: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/relations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/relations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SetMemoRelationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/shares',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/shares',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MemoShareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/shares/:share',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String, share: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos:semanticSearch',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/shares/:shareToken/memo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shareToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ spaceId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SpaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SpaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SpaceInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations/:invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, invitation: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/invitations/:invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, invitation: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:accept',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, invitation: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AcceptSpaceInvitationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:decline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, invitation: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeclineSpaceInvitationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members/:member',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, member: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/members/:member',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, member: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space/members/:member',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, member: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SpaceMemberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          requestId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ readMask: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/linkedIdentities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateLinkedIdentityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, linkedIdentity: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, linkedIdentity: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/notifications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/notifications/:notification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, notification: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/notifications/:notification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, notification: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/personalAccessTokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreatePersonalAccessTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/personalAccessTokens/:personalAccessToken',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, personalAccessToken: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings/:setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, setting: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/settings/:setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, setting: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/spaceInvitations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/stats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validateOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemoViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views/:view',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, view: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/views/:view',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, view: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/views/:view',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, view: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemoViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views:reorder',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ReorderMemoViewsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserWebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/webhooks/:webhook',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, webhook: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/webhooks/:webhook',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, webhook: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ updateMask: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserWebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks/:webhook:getSigningSecret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, webhook: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user:getStats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user:importMemos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ImportMemosRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users:batchGet',
    sValidator('json', Schema.toStandardSchemaV1(BatchGetUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
