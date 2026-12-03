import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        guide_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().meta({ writeOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/assets/:uuid', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/assets/:uuid', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/auth/access_tokens',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        read_only: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/access_tokens', sValidator('json', AccessTokenWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/auth/access_tokens/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/auth/access_tokens/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/auth/access_tokens/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        credentials_type: z
          .enum([
            'KEY_SECRET_KEY_PAIR',
            'ACCOUNT_NAME_TOKEN_PAIR',
            'KEY_FILE_PATH',
            'ANONYMOUS_ACCESS',
            'CONNECTION_STRING',
          ])
          .exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider_type: z
          .enum(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE'])
          .exactOptional(),
        resource: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cloudstorages',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', CloudStorageWriteRequestSchema),
    sValidator(
      'form',
      z.object({
        provider_type: ProviderTypeEnumSchema,
        resource: z.string().min(1).max(222),
        display_name: z.string().min(1).max(63),
        owner: BasicUserRequestSchema.exactOptional(),
        credentials_type: CredentialsTypeEnumSchema,
        session_token: z.string().max(440).exactOptional(),
        account_name: z.string().max(24).exactOptional(),
        key: z.string().max(40).exactOptional(),
        secret_key: z.string().max(64).exactOptional(),
        connection_string: z.string().max(1024).exactOptional(),
        key_file: z.file().exactOptional(),
        specific_attributes: z.string().max(1024).exactOptional(),
        description: z.string().exactOptional(),
        manifests: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).max(1024)),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cloudstorages/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cloudstorages/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedCloudStorageWriteRequestSchema),
    sValidator(
      'form',
      z.object({
        provider_type: ProviderTypeEnumSchema.exactOptional(),
        resource: z.string().min(1).max(222).exactOptional(),
        display_name: z.string().min(1).max(63).exactOptional(),
        owner: BasicUserRequestSchema.exactOptional(),
        credentials_type: CredentialsTypeEnumSchema.exactOptional(),
        session_token: z.string().max(440).exactOptional(),
        account_name: z.string().max(24).exactOptional(),
        key: z.string().max(40).exactOptional(),
        secret_key: z.string().max(64).exactOptional(),
        connection_string: z.string().max(1024).exactOptional(),
        key_file: z.file().exactOptional(),
        specific_attributes: z.string().max(1024).exactOptional(),
        description: z.string().exactOptional(),
        manifests: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).max(1024)),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/actions',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/content-v2',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        manifest_path: z.string().exactOptional(),
        next_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        prefix: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/preview',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/status',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        frame_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        issue_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', CommentWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/comments/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/comments/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consensus/settings/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consensus/settings/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedConsensusSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    sValidator(
      'query',
      z.object({
        action: z.literal('download').exactOptional(),
        filename: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query_id: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', ClientEventsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events/export',
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/growth',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/growth/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/growth/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchedUserGrowthDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/guides', sValidator('json', AnnotationGuideWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/guides/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/guides/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/guides/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedAnnotationGuideWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invitations',
    sValidator(
      'query',
      z.object({
        accepted: z.stringbool().exactOptional(),
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', InvitationWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/invitations/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/invitations/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/invitations/:key/accept',
    sValidator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/decline',
    sValidator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/resend',
    sValidator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/issues',
    sValidator(
      'query',
      z.object({
        assignee: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        frame_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resolved: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/issues',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', IssueWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/issues/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/issues/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/issues/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedIssueWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    sValidator(
      'query',
      z.object({
        assignee: z.string().exactOptional(),
        dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
        filter: z.string().exactOptional(),
        media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
        mode: z.enum(['annotation', 'interpolation']).exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        stage: z.enum(['annotation', 'validation', 'acceptance']).exactOptional(),
        state: z.enum(['new', 'in progress', 'completed', 'rejected']).exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        task_name: z.string().exactOptional(),
        type: z.enum(['annotation', 'ground_truth', 'replica']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jobs', sValidator('json', JobWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedJobWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', LabeledDataRequestSchema),
    sValidator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        use_default_location: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ action: z.enum(['create', 'delete', 'update']) })),
    sValidator('json', PatchedLabeledDataRequestSchema),
    sValidator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        quality: z.enum(['compressed', 'original']).exactOptional(),
        type: z.enum(['chunk', 'context_image', 'frame']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data/meta',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/data/meta',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedJobDataMetaWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/dataset/export',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/preview',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ prefer: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/validation_layout',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/validation_layout',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedJobValidationLayoutWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels',
    sValidator(
      'query',
      z.object({
        color: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent: z.string().exactOptional(),
        parent_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .enum([
            'any',
            'cuboid',
            'ellipse',
            'mask',
            'points',
            'polygon',
            'polyline',
            'rectangle',
            'skeleton',
            'interval',
            'tag',
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/labels/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/labels/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/lambda/functions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/lambda/functions/:func_id',
    sValidator('param', z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/functions/:func_id',
    sValidator('param', z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
    sValidator('json', OnlineFunctionCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/lambda/requests', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/lambda/requests',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', FunctionCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/lambda/requests/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/lambda/requests/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/memberships',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        role: z.enum(['worker', 'supervisor', 'maintainer', 'owner']).exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memberships/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memberships/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memberships/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedMembershipWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/organizations', sValidator('json', OrganizationWriteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/organizations/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedOrganizationWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects',
    sValidator(
      'query',
      z.object({
        assignee: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', ProjectWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/projects/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/projects/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedProjectWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/backup/export',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        lightweight: z.stringbool().default(true).exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/dataset/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id/preview',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ prefer: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/backup/',
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', ProjectFileRequestSchema),
    sValidator('form', ProjectFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/conflicts',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        frame: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        report_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        severity: z.literal('error').exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .enum([
            'missing_annotation',
            'extra_annotation',
            'mismatching_label',
            'mismatching_direction',
            'mismatching_attributes',
            'mismatching_groups',
            'covered_annotation',
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        include_legacy: z.stringbool().default(false).exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        target: z.enum(['job', 'project', 'task']).exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/reports',
    sValidator('query', z.object({ rq_id: z.string().exactOptional() })),
    sValidator('json', QualityReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/confusion',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/confusion/matrix',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        format: z.enum(['csv', 'json']).default('json').exactOptional(),
        requirement: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/data',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ format: z.literal('json').default('json').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        inherit: z.stringbool().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_type: z.enum(['project', 'task']).exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/quality/settings/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', QualitySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/quality/settings/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedQualitySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/requirements',
    sValidator(
      'query',
      z.object({
        annotation_type: z
          .enum([
            'tag',
            'rectangle',
            'skeleton',
            'skeleton_keypoint',
            'points',
            'polyline',
            'mask',
            'polygon',
            'ellipse',
          ])
          .exactOptional(),
        enabled: z.stringbool().exactOptional(),
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        settings_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/quality/settings/requirements/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', QualityRequirementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/quality/settings/requirements/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/quality/settings/requirements/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        action: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        format: z.string().exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['queued', 'started', 'failed', 'finished']).exactOptional(),
        subresource: z.string().exactOptional(),
        target: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/requests/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/requests/:id/cancel', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/schema/',
    sValidator(
      'query',
      z.object({
        lang: z
          .enum([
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
          ])
          .exactOptional(),
        scheme: z.enum(['json', 'yaml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/server/about', (c) => { throw new Error('Not implemented') })
  .get('/api/server/annotation/formats', (c) => { throw new Error('Not implemented') })
  .get('/api/server/plugins', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/server/share',
    sValidator(
      'query',
      z.object({ directory: z.string().exactOptional(), search: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    sValidator(
      'query',
      z.object({
        assignee: z.string().exactOptional(),
        dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
        filter: z.string().exactOptional(),
        media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
        mode: z.enum(['annotation', 'interpolation']).exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
        subset: z.string().exactOptional(),
        tracker_link: z.string().exactOptional(),
        validation_mode: z.enum(['gt', 'gt_pool']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', TaskWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tasks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedTaskWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', LabeledDataRequestSchema),
    sValidator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        use_default_location: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/annotations/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ action: z.enum(['create', 'delete', 'update']) })),
    sValidator('json', PatchedLabeledDataRequestSchema),
    sValidator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/backup/export',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        lightweight: z.stringbool().default(true).exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        quality: z.enum(['compressed', 'original']).exactOptional(),
        type: z.enum(['chunk', 'context_image', 'frame']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/data/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'upload-finish': z.stringbool().exactOptional(),
        'upload-multiple': z.stringbool().exactOptional(),
        'upload-start': z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', DataRequestSchema),
    sValidator(
      'form',
      z
        .object({
          chunk_size: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0).max(2147483647),
                )
                .nullable()
                .meta({ description: 'Maximum number of frames per chunk' }),
            )
            .exactOptional(),
          image_quality: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            )
            .meta({
              description:
                'Image quality to use during annotation, required for image and video-based tasks',
            })
            .exactOptional(),
          start_frame: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(2147483647),
            )
            .meta({ description: 'First frame index' })
            .exactOptional(),
          stop_frame: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(2147483647),
            )
            .meta({ description: 'Last frame index' })
            .exactOptional(),
          frame_filter: z
            .string()
            .max(256)
            .meta({ description: "Frame filter. The only supported syntax is: 'step=N'" })
            .exactOptional(),
          client_files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .default([])
            .meta({
              description:
                '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            })
            .exactOptional(),
          server_files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .default([])
            .meta({
              description:
                '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            })
            .exactOptional(),
          remote_files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .default([])
            .meta({
              description:
                '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            })
            .exactOptional(),
          use_zip_chunks: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
            })
            .exactOptional(),
          server_files_exclude: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .default([])
            .meta({
              description:
                "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
            })
            .exactOptional(),
          cloud_storage_id: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .nullable()
                .meta({
                  description:
                    'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
                  writeOnly: true,
                }),
            )
            .exactOptional(),
          use_cache: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
            })
            .exactOptional(),
          copy_data: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
            })
            .exactOptional(),
          storage_method: StorageMethodSchema.exactOptional(),
          sorting_method: SortingMethodSchema.exactOptional(),
          filename_pattern: z
            .string()
            .min(1)
            .nullable()
            .meta({
              description:
                'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
            })
            .exactOptional(),
          job_file_mapping: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().min(1).max(1024)),
                ),
              ),
            )
            .meta({
              description:
                '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
              writeOnly: true,
            })
            .exactOptional(),
          upload_file_order: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .meta({
              description:
                'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
              writeOnly: true,
            })
            .exactOptional(),
          validation_params: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .object({
                  mode: ValidationModeSchema,
                  frame_selection_method: FrameSelectionMethodSchema.exactOptional(),
                  random_seed: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .meta({
                      description:
                        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                    })
                    .exactOptional(),
                  frames: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().min(1).max(1024)),
                    )
                    .meta({
                      description:
                        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                      writeOnly: true,
                    })
                    .exactOptional(),
                  frame_count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    )
                    .meta({
                      description:
                        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                    })
                    .exactOptional(),
                  frame_share: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                    })
                    .exactOptional(),
                  frames_per_job_count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    )
                    .meta({
                      description:
                        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                    })
                    .exactOptional(),
                  frames_per_job_share: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                    })
                    .exactOptional(),
                })
                .nullable(),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/meta',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/data/meta',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedDataMetaWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/dataset/export',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/preview',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ prefer: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/status',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/validation_layout',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/validation_layout',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedTaskValidationLayoutWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/backup/',
    sValidator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', TaskFileRequestSchema),
    sValidator('form', TaskFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        is_active: z.stringbool().exactOptional(),
        last_name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        target_url: z.string().exactOptional(),
        type: z.enum(['organization', 'project', 'server']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    sValidator('json', WebhookWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhooks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WebhookWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedWebhookWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id/deliveries',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id/deliveries/:delivery_id',
    sValidator(
      'param',
      z.object({
        delivery_id: z.string().regex(/^\d+$/),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:id/deliveries/:delivery_id/redelivery',
    sValidator(
      'param',
      z.object({
        delivery_id: z.string().regex(/^\d+$/),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:id/ping',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/events',
    sValidator(
      'query',
      z.object({
        type: z.enum(['all', 'organization', 'project', 'server']).default('all').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
