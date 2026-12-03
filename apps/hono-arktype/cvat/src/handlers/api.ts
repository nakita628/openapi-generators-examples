import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccessTokenWriteRequestSchema,
  AnnotationFileRequestSchema,
  AnnotationGuideWriteRequestSchema,
  BasicUserRequestSchema,
  ClientEventsRequestSchema,
  CloudStorageWriteRequestSchema,
  CommentWriteRequestSchema,
  ConsensusMergeCreateRequestSchema,
  CredentialsTypeEnumSchema,
  DataRequestSchema,
  DatasetFileRequestSchema,
  FrameSelectionMethodSchema,
  FunctionCallRequestSchema,
  InvitationWriteRequestSchema,
  IssueWriteRequestSchema,
  JobWriteRequestSchema,
  LabeledDataRequestSchema,
  LoginSerializerExRequestSchema,
  OnlineFunctionCallRequestSchema,
  OrganizationWriteRequestSchema,
  PasswordChangeRequestSchema,
  PasswordResetConfirmRequestSchema,
  PasswordResetSerializerExRequestSchema,
  PatchedAccessTokenWriteRequestSchema,
  PatchedAnnotationGuideWriteRequestSchema,
  PatchedCloudStorageWriteRequestSchema,
  PatchedCommentWriteRequestSchema,
  PatchedConsensusSettingsRequestSchema,
  PatchedDataMetaWriteRequestSchema,
  PatchedIssueWriteRequestSchema,
  PatchedJobDataMetaWriteRequestSchema,
  PatchedJobValidationLayoutWriteRequestSchema,
  PatchedJobWriteRequestSchema,
  PatchedLabelRequestSchema,
  PatchedLabeledDataRequestSchema,
  PatchedMembershipWriteRequestSchema,
  PatchedOrganizationWriteRequestSchema,
  PatchedProjectWriteRequestSchema,
  PatchedQualityRequirementRequestSchema,
  PatchedQualitySettingsRequestSchema,
  PatchedTaskValidationLayoutWriteRequestSchema,
  PatchedTaskWriteRequestSchema,
  PatchedUserGrowthDataRequestSchema,
  PatchedUserRequestSchema,
  PatchedWebhookWriteRequestSchema,
  ProjectFileRequestSchema,
  ProjectWriteRequestSchema,
  ProviderTypeEnumSchema,
  QualityReportCreateRequestSchema,
  QualityRequirementBulkCreateRequestSchema,
  QualityRequirementRequestSchema,
  QualitySettingsRequestSchema,
  RegisterSerializerExRequestSchema,
  ShapeTypeSchema,
  SortingMethodSchema,
  StorageMethodSchema,
  TaskFileRequestSchema,
  TaskWriteRequestSchema,
  ValidationModeSchema,
  WebhookWriteRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/assets',
    sValidator(
      'form',
      type({
        guide_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        file: 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/assets/:uuid', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/assets/:uuid', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/auth/access_tokens',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'name?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/access_tokens', sValidator('json', AccessTokenWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/auth/access_tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/auth/access_tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/auth/access_tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedAccessTokenWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auth/access_tokens/self', (c) => { throw new Error('Not implemented') })
  .post('/api/auth/login', sValidator('json', LoginSerializerExRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/api/auth/password/change', sValidator('json', PasswordChangeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auth/password/reset',
    sValidator('json', PasswordResetSerializerExRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/password/reset/confirm',
    sValidator('json', PasswordResetConfirmRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/register', sValidator('json', RegisterSerializerExRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/auth/rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cloudstorages',
    sValidator(
      'query',
      type({
        'credentials_type?':
          "'KEY_SECRET_KEY_PAIR' | 'ACCOUNT_NAME_TOKEN_PAIR' | 'KEY_FILE_PATH' | 'ANONYMOUS_ACCESS' | 'CONNECTION_STRING'",
        'filter?': 'string',
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider_type?': "'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'",
        'resource?': 'string',
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cloudstorages',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', CloudStorageWriteRequestSchema),
    sValidator(
      'form',
      type({
        provider_type: ProviderTypeEnumSchema,
        resource: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'owner?': BasicUserRequestSchema,
        credentials_type: CredentialsTypeEnumSchema,
        'session_token?': type('string').narrow(
          (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
        ),
        'account_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
        ),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'secret_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'connection_string?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'key_file?': 'File',
        'specific_attributes?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'description?': 'string',
        'manifests?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cloudstorages/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cloudstorages/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedCloudStorageWriteRequestSchema),
    sValidator(
      'form',
      type({
        'provider_type?': ProviderTypeEnumSchema,
        'resource?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'owner?': BasicUserRequestSchema,
        'credentials_type?': CredentialsTypeEnumSchema,
        'session_token?': type('string').narrow(
          (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
        ),
        'account_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
        ),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'secret_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'connection_string?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'key_file?': 'File',
        'specific_attributes?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'description?': 'string',
        'manifests?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/actions',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/content-v2',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'manifest_path?': 'string',
        'next_token?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'prefix?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/preview',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/status',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'frame_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'issue_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', CommentWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/comments/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/comments/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedCommentWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/consensus/merges', sValidator('json', ConsensusMergeCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/consensus/settings',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consensus/settings/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consensus/settings/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedConsensusSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    sValidator(
      'query',
      type({
        'action?': "'download'",
        'filename?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query_id?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', ClientEventsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events/export',
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'location?': "'cloud_storage' | 'local'",
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/growth',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/growth/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/growth/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchedUserGrowthDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/guides', sValidator('json', AnnotationGuideWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/guides/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/guides/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/guides/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedAnnotationGuideWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invitations',
    sValidator(
      'query',
      type({
        'accepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'user_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', InvitationWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/invitations/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/invitations/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/invitations/:key/accept', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/invitations/:key/decline', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/invitations/:key/resend', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/issues',
    sValidator(
      'query',
      type({
        'assignee?': 'string',
        'filter?': 'string',
        'frame_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/issues',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', IssueWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/issues/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/issues/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/issues/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedIssueWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    sValidator(
      'query',
      type({
        'assignee?': 'string',
        'dimension?': "'1d' | '2d' | '3d'",
        'filter?': 'string',
        'media_type?': "'image' | 'point_cloud' | 'audio'",
        'mode?': "'annotation' | 'interpolation'",
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_name?': 'string',
        'search?': 'string',
        'sort?': 'string',
        'stage?': "'annotation' | 'validation' | 'acceptance'",
        'state?': "'new' | 'in progress' | 'completed' | 'rejected'",
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'task_name?': 'string',
        'type?': "'annotation' | 'ground_truth' | 'replica'",
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jobs', sValidator('json', JobWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedJobWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'action?': 'string',
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'location?': "'cloud_storage' | 'local'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', LabeledDataRequestSchema),
    sValidator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'import_mode?': "'append' | 'replace'",
        'location?': "'cloud_storage' | 'local'",
        'use_default_location?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', AnnotationFileRequestSchema),
    sValidator('form', AnnotationFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ action: "'create' | 'delete' | 'update'" })),
    sValidator('json', PatchedLabeledDataRequestSchema),
    sValidator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'quality?': "'compressed' | 'original'",
        type: "'chunk' | 'context_image' | 'frame'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data/meta',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/data/meta',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedJobDataMetaWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/dataset/export',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        format: 'string',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/preview',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'prefer?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/validation_layout',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/validation_layout',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedJobValidationLayoutWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels',
    sValidator(
      'query',
      type({
        'color?': 'string',
        'filter?': 'string',
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent?': 'string',
        'parent_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?':
          "'any' | 'cuboid' | 'ellipse' | 'mask' | 'points' | 'polygon' | 'polyline' | 'rectangle' | 'skeleton' | 'interval' | 'tag'",
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/labels/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/labels/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/lambda/functions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/lambda/functions/:func_id',
    sValidator('param', type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/functions/:func_id',
    sValidator('param', type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
    sValidator('json', OnlineFunctionCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/lambda/requests', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/lambda/requests',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', FunctionCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/lambda/requests/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/lambda/requests/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/memberships',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'role?': "'worker' | 'supervisor' | 'maintainer' | 'owner'",
        'search?': 'string',
        'sort?': 'string',
        'user?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memberships/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memberships/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memberships/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedMembershipWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'name?': 'string',
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'slug?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/organizations', sValidator('json', OrganizationWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/organizations/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedOrganizationWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects',
    sValidator(
      'query',
      type({
        'assignee?': 'string',
        'filter?': 'string',
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'status?': "'annotation' | 'validation' | 'completed'",
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', ProjectWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/projects/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/projects/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedProjectWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/backup/export',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'location?': "'cloud_storage' | 'local'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/dataset/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'location?': "'cloud_storage' | 'local'",
      }),
    ),
    sValidator('json', DatasetFileRequestSchema),
    sValidator('form', DatasetFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/dataset/export',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        format: 'string',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id/preview',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'prefer?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/backup/',
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'location?': "'cloud_storage' | 'local'",
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', ProjectFileRequestSchema),
    sValidator('form', ProjectFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/conflicts',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'frame?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'report_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'severity?': "'error'",
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?':
          "'missing_annotation' | 'extra_annotation' | 'mismatching_label' | 'mismatching_direction' | 'mismatching_attributes' | 'mismatching_groups' | 'covered_annotation'",
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'include_legacy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'target?': "'job' | 'project' | 'task'",
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/reports',
    sValidator('query', type({ 'rq_id?': 'string' })),
    sValidator('json', QualityReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/confusion',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/confusion/matrix',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'format?': "'csv' | 'json'",
        requirement: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/data',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'format?': "'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'inherit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_type?': "'project' | 'task'",
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/quality/settings/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', QualitySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/quality/settings/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedQualitySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/requirements',
    sValidator(
      'query',
      type({
        'annotation_type?':
          "'tag' | 'rectangle' | 'skeleton' | 'skeleton_keypoint' | 'points' | 'polyline' | 'mask' | 'polygon' | 'ellipse'",
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'settings_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/settings/requirements',
    sValidator('json', QualityRequirementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/requirements/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/quality/settings/requirements/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', QualityRequirementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/quality/settings/requirements/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/quality/settings/requirements/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedQualityRequirementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/settings/requirements/bulk',
    sValidator('json', QualityRequirementBulkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/requests',
    sValidator(
      'query',
      type({
        'action?': 'string',
        'filter?': 'string',
        'format?': 'string',
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'status?': "'queued' | 'started' | 'failed' | 'finished'",
        'subresource?': 'string',
        'target?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/requests/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/requests/:id/cancel', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/schema/',
    sValidator(
      'query',
      type({
        'lang?': type.enumerated(
          'af',
          'ar',
          'ar-dz',
          'ast',
          'az',
          'be',
          'bg',
          'bn',
          'br',
          'bs',
          'ca',
          'ckb',
          'cs',
          'cy',
          'da',
          'de',
          'dsb',
          'el',
          'en',
          'en-au',
          'en-gb',
          'eo',
          'es',
          'es-ar',
          'es-co',
          'es-mx',
          'es-ni',
          'es-ve',
          'et',
          'eu',
          'fa',
          'fi',
          'fr',
          'fy',
          'ga',
          'gd',
          'gl',
          'he',
          'hi',
          'hr',
          'hsb',
          'hu',
          'hy',
          'ia',
          'id',
          'ig',
          'io',
          'is',
          'it',
          'ja',
          'ka',
          'kab',
          'kk',
          'km',
          'kn',
          'ko',
          'ky',
          'lb',
          'lt',
          'lv',
          'mk',
          'ml',
          'mn',
          'mr',
          'ms',
          'my',
          'nb',
          'ne',
          'nl',
          'nn',
          'os',
          'pa',
          'pl',
          'pt',
          'pt-br',
          'ro',
          'ru',
          'sk',
          'sl',
          'sq',
          'sr',
          'sr-latn',
          'sv',
          'sw',
          'ta',
          'te',
          'tg',
          'th',
          'tk',
          'tr',
          'tt',
          'udm',
          'ug',
          'uk',
          'ur',
          'uz',
          'vi',
          'zh-hans',
          'zh-hant',
        ),
        'scheme?': "'json' | 'yaml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/server/about', (c) => { throw new Error('Not implemented') })
  .get('/api/server/annotation/formats', (c) => { throw new Error('Not implemented') })
  .get('/api/server/plugins', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/server/share',
    sValidator('query', type({ 'directory?': 'string', 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    sValidator(
      'query',
      type({
        'assignee?': 'string',
        'dimension?': "'1d' | '2d' | '3d'",
        'filter?': 'string',
        'media_type?': "'image' | 'point_cloud' | 'audio'",
        'mode?': "'annotation' | 'interpolation'",
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_name?': 'string',
        'search?': 'string',
        'sort?': 'string',
        'status?': "'annotation' | 'validation' | 'completed'",
        'subset?': 'string',
        'tracker_link?': 'string',
        'validation_mode?': "'gt' | 'gt_pool'",
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', TaskWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tasks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedTaskWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', LabeledDataRequestSchema),
    sValidator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'import_mode?': "'append' | 'replace'",
        'location?': "'cloud_storage' | 'local'",
        'use_default_location?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', AnnotationFileRequestSchema),
    sValidator('form', AnnotationFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ action: "'create' | 'delete' | 'update'" })),
    sValidator('json', PatchedLabeledDataRequestSchema),
    sValidator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/backup/export',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'location?': "'cloud_storage' | 'local'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'quality?': "'compressed' | 'original'",
        type: "'chunk' | 'context_image' | 'frame'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/data/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'upload-finish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'upload-multiple?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'upload-start?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', DataRequestSchema),
    sValidator(
      'form',
      type({
        'chunk_size?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Maximum number of frames per chunk'),
        ),
        'image_quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            'Image quality to use during annotation, required for image and video-based tasks',
          ),
        'start_frame?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647')
          .describe('First frame index'),
        'stop_frame?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647')
          .describe('Last frame index'),
        'frame_filter?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Frame filter. The only supported syntax is: 'step=N'"),
        'client_files?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]')
          .describe(
            '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'server_files?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'remote_files?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'use_zip_chunks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
          ),
        'server_files_exclude?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
          ),
        'cloud_storage_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          )
            .or('null')
            .describe(
              'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
            ),
        ),
        'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
          ),
        'copy_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
          ),
        'storage_method?': StorageMethodSchema,
        'sorting_method?': SortingMethodSchema,
        'filename_pattern?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
          ),
        'job_file_mapping?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                    ),
                ).array(),
              ),
            ).array(),
          )
          .describe(
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          ),
        'upload_file_order?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          ),
        'validation_params?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              mode: ValidationModeSchema,
              'frame_selection_method?': FrameSelectionMethodSchema,
              'random_seed?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe(
                  'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                ),
              'frames?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                      ),
                  ).array(),
                )
                .describe(
                  'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                ),
              'frame_count?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe(
                  'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                ),
              'frame_share?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe(
                  'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                ),
              'frames_per_job_count?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe(
                  'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                ),
              'frames_per_job_share?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe(
                  'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                ),
            }),
          ).or('null'),
        ),
      }).describe(
        'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/meta',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/data/meta',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedDataMetaWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/dataset/export',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        format: 'string',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/preview',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'prefer?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/status',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/validation_layout',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/validation_layout',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedTaskValidationLayoutWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/backup/',
    sValidator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'location?': "'cloud_storage' | 'local'",
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', TaskFileRequestSchema),
    sValidator('form', TaskFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'first_name?': 'string',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'username?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/self', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/webhooks',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'target_url?': 'string',
        'type?': "'organization' | 'project' | 'server'",
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    sValidator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-organization?': 'string' })),
    sValidator('json', WebhookWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WebhookWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedWebhookWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id/deliveries',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id/deliveries/:delivery_id',
    sValidator(
      'param',
      type({
        delivery_id: type('string').and(/^\d+$/),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:id/deliveries/:delivery_id/redelivery',
    sValidator(
      'param',
      type({
        delivery_id: type('string').and(/^\d+$/),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:id/ping',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/events',
    sValidator('query', type({ 'type?': "'all' | 'organization' | 'project' | 'server'" })),
    (c) => { throw new Error('Not implemented') },
  )
