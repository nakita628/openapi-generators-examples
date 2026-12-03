import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuthenticationErrorSchema = v.object({
  error: v.string(),
  status: v.optional(v.literal('error')),
})

export type AuthenticationError = v.InferOutput<typeof AuthenticationErrorSchema>

export const CombinedSubmissionActionSchema = v.object({
  action_category: v.picklist(['notification', 'file_upload']),
  action_type: v.picklist(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: v.string(),
  integration_id: v.nullable(v.string()),
  result_data: v.object({}),
  state: v.picklist(['pending', 'processed', 'failed', 'error']),
})

export type CombinedSubmissionAction = v.InferOutput<typeof CombinedSubmissionActionSchema>

export const ErrorSchema = v.object({ error: v.string(), status: v.literal('error') })

export type Error = v.InferOutput<typeof ErrorSchema>

export const InvalidRequestSchema = v.object({
  errors: v.array(v.string()),
  status: v.literal('error'),
})

export type InvalidRequest = v.InferOutput<typeof InvalidRequestSchema>

export const SubmissionActionSchema = v.object({
  action_category: v.picklist(['notification', 'file_upload']),
  action_type: v.picklist(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: v.string(),
  integration_id: v.nullable(v.string()),
  result_data: v.object({}),
  state: v.picklist(['pending', 'processed', 'failed', 'error']),
})

export type SubmissionAction = v.InferOutput<typeof SubmissionActionSchema>

export const SubmissionDataRequestSchema = v.object({
  auth_phone_number_hash: v.optional(v.nullable(v.string())),
  auth_provider: v.optional(v.nullable(v.string())),
  auth_second_factor_type: v.optional(
    v.picklist(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint']),
  ),
  auth_session_id_hash: v.optional(v.nullable(v.string())),
  auth_session_started_at: v.optional(v.nullable(v.string())),
  auth_type: v.optional(
    v.picklist(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml']),
  ),
  auth_user_id_hash: v.optional(v.nullable(v.string())),
  auth_username_hash: v.optional(v.nullable(v.string())),
  completed_at: v.optional(v.nullable(v.string())),
  email: v.nullable(v.string()),
  fields: v.nullable(v.array(v.string())),
  id: v.string(),
  ip_address: v.optional(v.nullable(v.string())),
  metadata: v.object({}),
  name: v.nullable(v.string()),
  order: v.pipe(v.number(), v.integer()),
  sort_order: v.pipe(v.number(), v.integer()),
  state: v.picklist(['pending', 'completed']),
  submission_id: v.optional(v.string()),
  user_agent: v.optional(v.nullable(v.string())),
  viewed_at: v.optional(v.nullable(v.string())),
})

export type SubmissionDataRequest = v.InferOutput<typeof SubmissionDataRequestSchema>

export const SubmissionSchema = v.object({
  actions: v.optional(v.array(SubmissionActionSchema)),
  batch_id: v.optional(v.nullable(v.string())),
  data: v.optional(v.nullable(v.object({}))),
  data_requests: v.optional(v.array(SubmissionDataRequestSchema)),
  download_url: v.optional(v.nullable(v.string())),
  editable: v.optional(v.nullable(v.boolean())),
  expired: v.boolean(),
  expires_at: v.optional(v.nullable(v.string())),
  id: v.string(),
  metadata: v.optional(v.object({})),
  pdf_hash: v.optional(v.nullable(v.string())),
  permanent_download_url: v.optional(v.nullable(v.string())),
  processed_at: v.optional(v.nullable(v.string())),
  referrer: v.optional(v.nullable(v.string())),
  source: v.optional(v.nullable(v.string())),
  state: v.picklist([
    'pending',
    'processed',
    'invalid_data',
    'error',
    'image_download_failed',
    'image_processing_failed',
    'waiting_for_data_requests',
    'syntax_error',
    'account_suspended',
    'license_revoked',
    'accidental',
  ]),
  template_id: v.optional(v.string()),
  test: v.boolean(),
  truncated_text: v.optional(v.object({})),
})

export type Submission = v.InferOutput<typeof SubmissionSchema>

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}

export const getAuthenticationHandler = defineHandler({
  response: v.object({ status: v.literal('success') }),
})

export const getCombinedSubmissionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    }),
  ),
  response: v.array(
    v.object({
      actions: v.optional(v.array(CombinedSubmissionActionSchema)),
      download_url: v.optional(v.nullable(v.string())),
      error_message: v.optional(v.nullable(v.string())),
      expired: v.boolean(),
      expires_at: v.optional(v.nullable(v.string())),
      expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      id: v.string(),
      metadata: v.optional(v.object({})),
      password: v.optional(v.nullable(v.string())),
      pdf_hash: v.optional(v.nullable(v.string())),
      source_pdfs: v.array(
        v.union([
          v.strictObject({
            id: v.string(),
            type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
        ]),
      ),
      state: v.picklist(['pending', 'processed', 'error']),
      submission_ids: v.array(v.string()),
    }),
  ),
})

export const postCombinedSubmissionsHandler = defineHandler({
  json: v.pipe(
    v.object({
      expires_in: v.optional(v.pipe(v.number(), v.integer())),
      metadata: v.optional(v.object({})),
      password: v.optional(v.string()),
      submission_ids: v.array(v.string()),
      test: v.optional(v.boolean()),
    }),
    v.metadata({
      examples: [
        {
          expires_in: 300,
          metadata: { bar: 'baz', foo: 123 },
          password: 'p@ssword',
          submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
        },
      ],
    }),
  ),
  response: v.object({
    combined_submission: v.object({
      actions: v.optional(v.array(CombinedSubmissionActionSchema)),
      download_url: v.optional(v.nullable(v.string())),
      error_message: v.optional(v.nullable(v.string())),
      expired: v.boolean(),
      expires_at: v.optional(v.nullable(v.string())),
      expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      id: v.string(),
      metadata: v.optional(v.object({})),
      password: v.optional(v.nullable(v.string())),
      pdf_hash: v.optional(v.nullable(v.string())),
      source_pdfs: v.array(
        v.union([
          v.strictObject({
            id: v.string(),
            type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
        ]),
      ),
      state: v.picklist(['pending', 'processed', 'error']),
      submission_ids: v.array(v.string()),
    }),
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
  }),
})

export const getCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: v.object({ combined_submission_id: v.string() }),
  response: v.object({
    actions: v.optional(v.array(CombinedSubmissionActionSchema)),
    download_url: v.optional(v.nullable(v.string())),
    error_message: v.optional(v.nullable(v.string())),
    expired: v.boolean(),
    expires_at: v.optional(v.nullable(v.string())),
    expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    id: v.string(),
    metadata: v.optional(v.object({})),
    password: v.optional(v.nullable(v.string())),
    pdf_hash: v.optional(v.nullable(v.string())),
    source_pdfs: v.array(
      v.union([
        v.strictObject({
          id: v.string(),
          type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
        }),
        v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
      ]),
    ),
    state: v.picklist(['pending', 'processed', 'error']),
    submission_ids: v.array(v.string()),
  }),
})

export const deleteCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: v.object({ combined_submission_id: v.string() }),
  response: v.object({
    actions: v.optional(v.array(CombinedSubmissionActionSchema)),
    download_url: v.optional(v.nullable(v.string())),
    error_message: v.optional(v.nullable(v.string())),
    expired: v.boolean(),
    expires_at: v.optional(v.nullable(v.string())),
    expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    id: v.string(),
    metadata: v.optional(v.object({})),
    password: v.optional(v.nullable(v.string())),
    pdf_hash: v.optional(v.nullable(v.string())),
    source_pdfs: v.array(
      v.union([
        v.strictObject({
          id: v.string(),
          type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
        }),
        v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
      ]),
    ),
    state: v.picklist(['pending', 'processed', 'error']),
    submission_ids: v.array(v.string()),
  }),
})

export const postCombinedSubmissionsV2Handler = defineHandler({
  json: v.pipe(
    v.strictObject({
      delete_custom_files: v.optional(v.boolean()),
      expires_in: v.optional(v.pipe(v.number(), v.integer())),
      metadata: v.optional(v.object({})),
      password: v.optional(v.string()),
      source_pdfs: v.array(
        v.union([
          v.strictObject({
            id: v.string(),
            type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
        ]),
      ),
      test: v.optional(v.boolean()),
    }),
    v.metadata({
      examples: [
        {
          delete_custom_files: true,
          expires_in: 300,
          metadata: { bar: 'baz', foo: 123 },
          source_pdfs: [
            { id: 'sub_000000000000000001', type: 'submission' },
            { id: 'tpl_000000000000000001', type: 'template' },
            { id: 'sub_000000000000000002', type: 'submission' },
            { id: 'cfi_0000000000000000000000001', type: 'custom_file' },
            { id: 'com_000000000000000001', type: 'combined_submission' },
            { type: 'url', url: 'http://example.com/test-pdf.pdf' },
          ],
        },
      ],
    }),
  ),
  response: v.object({
    combined_submission: v.object({
      actions: v.optional(v.array(CombinedSubmissionActionSchema)),
      download_url: v.optional(v.nullable(v.string())),
      error_message: v.optional(v.nullable(v.string())),
      expired: v.boolean(),
      expires_at: v.optional(v.nullable(v.string())),
      expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      id: v.string(),
      metadata: v.optional(v.object({})),
      password: v.optional(v.nullable(v.string())),
      pdf_hash: v.optional(v.nullable(v.string())),
      source_pdfs: v.array(
        v.union([
          v.strictObject({
            id: v.string(),
            type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
        ]),
      ),
      state: v.picklist(['pending', 'processed', 'error']),
      submission_ids: v.array(v.string()),
    }),
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
  }),
})

export const postCustomFilesHandler = defineHandler({
  json: v.pipe(
    v.strictObject({ cache_id: v.pipe(v.string(), v.minCodePoints(1)) }),
    v.metadata({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
  ),
  response: v.object({
    custom_file: v.strictObject({ id: v.string(), url: v.string() }),
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
  }),
})

export const getDataRequestsDataRequestIdHandler = defineHandler({
  param: v.object({ data_request_id: v.string() }),
  response: SubmissionDataRequestSchema,
})

export const putDataRequestsDataRequestIdHandler = defineHandler({
  param: v.object({ data_request_id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        auth_phone_number_hash: v.nullable(v.string()),
        auth_provider: v.nullable(v.string()),
        auth_second_factor_type: v.picklist([
          'none',
          'phone_number',
          'totp',
          'mobile_push',
          'security_key',
          'fingerprint',
        ]),
        auth_session_id_hash: v.nullable(v.string()),
        auth_session_started_at: v.nullable(v.string()),
        auth_type: v.picklist([
          'none',
          'password',
          'oauth',
          'email_link',
          'phone_number',
          'ldap',
          'saml',
        ]),
        auth_user_id_hash: v.nullable(v.string()),
        auth_username_hash: v.nullable(v.string()),
        email: v.nullable(v.string()),
        fields: v.array(v.string()),
        metadata: v.object({}),
        name: v.nullable(v.string()),
        order: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.metadata({
      examples: [
        {
          auth_provider: 'google',
          auth_session_id_hash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
          auth_session_started_at: '2018-10-23 09:00:00 -0400',
          auth_type: 'oauth',
          metadata: { user_id: 123 },
        },
      ],
    }),
  ),
  response: v.object({
    data_request: SubmissionDataRequestSchema,
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
  }),
})

export const postDataRequestsDataRequestIdTokensHandler = defineHandler({
  param: v.object({ data_request_id: v.string() }),
  response: v.object({
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
    token: v.object({
      data_request_url: v.string(),
      expires_at: v.string(),
      id: v.string(),
      secret: v.string(),
    }),
  }),
})

export const getFoldersIndexHandler = defineHandler({
  query: v.partial(v.object({ parent_folder_id: v.string() })),
  response: v.array(
    v.partial(
      v.object({
        id: v.string(),
        name: v.string(),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
      }),
    ),
  ),
})

export const postFoldersIndexHandler = defineHandler({
  json: v.pipe(
    v.object({ folder: v.object({ name: v.string(), parent_folder_id: v.optional(v.string()) }) }),
    v.metadata({ examples: [{ folder: { name: 'Folder 3' } }] }),
  ),
  response: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      parent_folder_id: v.nullable(v.string()),
      path: v.string(),
    }),
  ),
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  response: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      parent_folder_id: v.nullable(v.string()),
      path: v.string(),
    }),
  ),
})

export const postFoldersFolderIdMoveHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  json: v.pipe(
    v.partial(v.object({ parent_folder_id: v.string() })),
    v.metadata({ examples: [{ parent_folder_id: 'fld_000000000000000002' }] }),
  ),
  response: v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      parent_folder_id: v.nullable(v.string()),
      path: v.string(),
    }),
  ),
})

export const postFoldersFolderIdRenameHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  json: v.pipe(v.object({ name: v.string() }), v.metadata({ examples: [{ name: 'Folder 3' }] })),
})

export const getSubmissionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      created_after: v.string(),
      created_before: v.string(),
      type: v.string(),
      include_data: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    limit: v.number(),
    next_cursor: v.nullable(v.string()),
    submissions: v.array(SubmissionSchema),
  }),
})

export const postSubmissionsBatchesHandler = defineHandler({
  json: v.pipe(
    v.object({
      metadata: v.optional(v.object({})),
      submissions: v.array(
        v.object({
          css: v.optional(v.string()),
          data: v.object({}),
          html: v.optional(v.string()),
          metadata: v.optional(v.object({})),
          template_id: v.nullable(v.string()),
          test: v.optional(v.boolean()),
        }),
      ),
      template_id: v.optional(v.nullable(v.string())),
      test: v.optional(v.boolean()),
    }),
    v.metadata({
      examples: [
        {
          metadata: { job_id: 54321 },
          submissions: [
            {
              data: { first_name: 'Johnny', last_name: 'Smith' },
              metadata: { submission_number: 1 },
              template_id: 'tpl_000000000000000001',
              test: false,
            },
            {
              data: { first_name: 'Jane', last_name: 'Doe' },
              metadata: { submission_number: 2 },
              template_id: 'tpl_000000000000000001',
            },
          ],
          template_id: null,
          test: true,
        },
      ],
    }),
  ),
  response: v.object({
    error: v.optional(v.string()),
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
    submission_batch: v.object({
      completion_percentage: v.pipe(v.number(), v.integer()),
      error_count: v.pipe(v.number(), v.integer()),
      id: v.string(),
      metadata: v.object({}),
      pending_count: v.pipe(v.number(), v.integer()),
      processed_at: v.nullable(v.string()),
      state: v.picklist(['pending', 'processed', 'error']),
      submissions: v.optional(v.array(SubmissionSchema)),
      total_count: v.pipe(v.number(), v.integer()),
    }),
    submissions: v.array(
      v.object({
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error', 'valid_but_not_saved']),
        submission: v.optional(SubmissionSchema),
      }),
    ),
  }),
})

export const getSubmissionsBatchesSubmissionBatchIdHandler = defineHandler({
  param: v.object({ submission_batch_id: v.string() }),
  query: v.partial(
    v.object({
      include_submissions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    completion_percentage: v.pipe(v.number(), v.integer()),
    error_count: v.pipe(v.number(), v.integer()),
    id: v.string(),
    metadata: v.object({}),
    pending_count: v.pipe(v.number(), v.integer()),
    processed_at: v.nullable(v.string()),
    state: v.picklist(['pending', 'processed', 'error']),
    submissions: v.optional(v.array(SubmissionSchema)),
    total_count: v.pipe(v.number(), v.integer()),
  }),
})

export const getSubmissionsSubmissionIdHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
  query: v.partial(
    v.object({
      include_data: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SubmissionSchema,
})

export const deleteSubmissionsSubmissionIdHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
  response: SubmissionSchema,
})

export const getTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      parent_folder_id: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    }),
  ),
  response: v.array(
    v.object({
      allow_additional_properties: v.boolean(),
      description: v.nullable(v.string()),
      document_url: v.nullable(v.string()),
      editable_submissions: v.boolean(),
      expiration_interval: v.picklist(['minutes', 'hours', 'days']),
      expire_after: v.number(),
      expire_submissions: v.boolean(),
      id: v.string(),
      locked: v.boolean(),
      name: v.nullable(v.string()),
      page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
      parent_folder_id: v.nullable(v.string()),
      path: v.string(),
      permanent_document_url: v.nullable(v.string()),
      public_submissions: v.boolean(),
      public_web_form: v.boolean(),
      redirect_url: v.nullable(v.string()),
      slack_webhook_url: v.nullable(v.string()),
      template_type: v.string(),
      webhook_url: v.nullable(v.string()),
    }),
  ),
})

export const postTemplatesHandler = defineHandler({
  form: v.object({
    'template[document]': v.pipe(v.file(), v.metadata({ examples: ['<Uploaded File>'] })),
    'template[name]': v.pipe(v.string(), v.metadata({ examples: ['Test Template'] })),
    'template[parent_folder_id]': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['fld_000000000000000001'] })),
    ),
  }),
  response: v.pipe(
    v.looseObject({
      allow_additional_properties: v.boolean(),
      description: v.nullable(v.string()),
      editable_submissions: v.boolean(),
      expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
      expire_after: v.optional(v.number()),
      expire_submissions: v.boolean(),
      id: v.string(),
      locked: v.boolean(),
      name: v.nullable(v.string()),
      parent_folder_id: v.optional(v.nullable(v.string())),
      path: v.optional(v.string()),
      public_submissions: v.boolean(),
      public_web_form: v.boolean(),
      redirect_url: v.nullable(v.string()),
      slack_webhook_url: v.nullable(v.string()),
      template_type: v.string(),
      webhook_url: v.nullable(v.string()),
    }),
    v.check((input) => ['page_dimensions'].every((key) => key in input)),
  ),
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  response: v.object({
    allow_additional_properties: v.boolean(),
    description: v.nullable(v.string()),
    document_url: v.nullable(v.string()),
    editable_submissions: v.boolean(),
    expiration_interval: v.picklist(['minutes', 'hours', 'days']),
    expire_after: v.number(),
    expire_submissions: v.boolean(),
    id: v.string(),
    locked: v.boolean(),
    name: v.nullable(v.string()),
    page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
    parent_folder_id: v.nullable(v.string()),
    path: v.string(),
    permanent_document_url: v.nullable(v.string()),
    public_submissions: v.boolean(),
    public_web_form: v.boolean(),
    redirect_url: v.nullable(v.string()),
    slack_webhook_url: v.nullable(v.string()),
    template_type: v.string(),
    webhook_url: v.nullable(v.string()),
  }),
})

export const putTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.object({
      template: v.partial(
        v.object({
          allow_additional_properties: v.boolean(),
          description: v.nullable(v.string()),
          editable_submissions: v.boolean(),
          expiration_interval: v.picklist(['minutes', 'hours', 'days']),
          expire_after: v.number(),
          expire_submissions: v.boolean(),
          footer_html: v.nullable(v.string()),
          header_html: v.nullable(v.string()),
          html: v.nullable(v.string()),
          name: v.nullable(v.string()),
          public_submissions: v.boolean(),
          public_web_form: v.boolean(),
          redirect_url: v.nullable(v.string()),
          scss: v.nullable(v.string()),
          slack_webhook_url: v.nullable(v.string()),
          webhook_url: v.nullable(v.string()),
        }),
      ),
    }),
    v.metadata({
      examples: [
        {
          template: {
            footer_html: 'updated footer',
            header_html: 'updated header',
            html: 'updated html',
            scss: 'updated scss',
          },
        },
      ],
    }),
  ),
  response: v.object({
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
  }),
})

export const putTemplatesTemplateIdAddFieldsHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.object({
      fields: v.array(
        v.strictObject({
          alignment: v.optional(v.picklist(['left', 'center', 'right'])),
          autoCalculateMaxLength: v.optional(v.boolean()),
          backgroundColor: v.optional(v.string()),
          backgroundColorFieldName: v.optional(v.string()),
          backgroundColorFieldRequired: v.optional(v.boolean()),
          barcodeSymbology: v.optional(v.string()),
          bold: v.optional(v.boolean()),
          characterSpacing: v.optional(v.number()),
          checkCharacter: v.optional(
            v.picklist(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;']),
          ),
          checkColor: v.optional(v.string()),
          checkColorFieldName: v.optional(v.string()),
          checkColorFieldRequired: v.optional(v.boolean()),
          color: v.optional(v.string()),
          colorFieldName: v.optional(v.string()),
          colorFieldRequired: v.optional(v.boolean()),
          comb: v.optional(v.boolean()),
          combNumberOfCells: v.optional(v.pipe(v.number(), v.minValue(0))),
          combValueOffset: v.optional(v.number()),
          combinedFieldFormat: v.optional(v.string()),
          combinedFieldNames: v.optional(v.string()),
          combinedFieldSeparator: v.optional(v.string()),
          combinedFieldType: v.optional(v.string()),
          condition: v.optional(v.string()),
          currency: v.optional(v.boolean()),
          dateTimeFormat: v.optional(v.string()),
          decimalPlaces: v.optional(v.pipe(v.number(), v.minValue(0))),
          default: v.optional(v.string()),
          description: v.optional(v.string()),
          displayType: v.optional(
            v.picklist(['text', 'check', 'qrcode', 'barcode', 'image', 'shape']),
          ),
          exclusiveMaximum: v.optional(v.boolean()),
          exclusiveMinimum: v.optional(v.boolean()),
          falseText: v.optional(v.string()),
          fontSize: v.optional(v.pipe(v.number(), v.minValue(0))),
          height: v.optional(v.pipe(v.number(), v.minValue(0))),
          hidden: v.optional(v.boolean()),
          id: v.optional(v.pipe(v.number(), v.minValue(0))),
          imageGravity: v.optional(
            v.picklist([
              'NorthWest',
              'North',
              'NorthEast',
              'West',
              'Center',
              'East',
              'SouthWest',
              'South',
              'SouthEast',
            ]),
          ),
          imageScaleType: v.optional(v.picklist(['fit', 'fill', 'stretch'])),
          includeTime: v.optional(v.boolean()),
          integer: v.optional(v.boolean()),
          invertBooleanCondition: v.optional(v.boolean()),
          maxLength: v.optional(v.number()),
          maximum: v.optional(v.number()),
          metadata: v.optional(v.string()),
          minLength: v.optional(v.number()),
          minimum: v.optional(v.number()),
          multiline: v.optional(v.boolean()),
          multilineLines: v.optional(v.pipe(v.number(), v.minValue(0))),
          name: v.string(),
          numberConditionRangeExclusiveMax: v.optional(v.boolean()),
          numberConditionRangeExclusiveMin: v.optional(v.boolean()),
          numberConditionRangeMax: v.optional(v.number()),
          numberConditionRangeMin: v.optional(v.number()),
          numberConditionType: v.optional(
            v.picklist(['equals', 'range', 'gte', 'gt', 'lte', 'lt']),
          ),
          opacity: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          optionList: v.optional(v.string()),
          overflow: v.optional(v.picklist(['shrink_to_fit', 'truncate'])),
          page: v.pipe(v.number(), v.minValue(1)),
          placeholder: v.optional(v.string()),
          qrcodeColor: v.optional(v.string()),
          qrcodeColorFieldName: v.optional(v.string()),
          qrcodeColorFieldRequired: v.optional(v.boolean()),
          required: v.optional(v.boolean()),
          rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360))),
          shapeBorderColor: v.optional(v.string()),
          shapeBorderColorFieldName: v.optional(v.string()),
          shapeBorderColorFieldRequired: v.optional(v.boolean()),
          shapeBorderWidth: v.optional(v.pipe(v.number(), v.minValue(0))),
          shapeFillColor: v.optional(v.string()),
          shapeFillColorFieldName: v.optional(v.string()),
          shapeFillColorFieldRequired: v.optional(v.boolean()),
          shapeType: v.optional(v.picklist(['square', 'rectangle', 'circle', 'ellipse'])),
          signatureAllowDraw: v.optional(v.boolean()),
          signatureAllowType: v.optional(v.boolean()),
          static: v.optional(v.boolean()),
          strikethrough: v.optional(v.boolean()),
          stringConditionType: v.optional(
            v.picklist(['equals', 'contains', 'starts_with', 'ends_with', 'regex']),
          ),
          title: v.optional(v.string()),
          trueText: v.optional(v.string()),
          type: v.optional(
            v.picklist([
              'string',
              'number',
              'boolean',
              'date',
              'address',
              'country',
              'email',
              'url',
              'image',
              'signature',
              'barcode',
              'combined',
            ]),
          ),
          typeface: v.optional(v.string()),
          uppercase: v.optional(v.boolean()),
          vAlignment: v.optional(v.picklist(['bottom', 'center', 'top'])),
          width: v.optional(v.pipe(v.number(), v.minValue(0))),
          x: v.optional(v.pipe(v.number(), v.minValue(0))),
          y: v.optional(v.pipe(v.number(), v.minValue(0))),
        }),
      ),
    }),
    v.metadata({
      examples: [
        {
          fields: [
            { name: 'new_field1', page: 1 },
            {
              default: 'default text',
              displayType: 'text',
              name: 'new_field2',
              overflow: 'truncate',
              page: 1,
              rotation: 10,
              type: 'string',
            },
            {
              displayType: 'text',
              integer: true,
              name: 'new_field3',
              page: 2,
              rotation: 0,
              type: 'number',
            },
            {
              displayType: 'text',
              integer: true,
              name: 'new_field4',
              page: 3,
              rotation: 0,
              type: 'number',
            },
            {
              displayType: 'text',
              height: 50,
              id: 99,
              integer: true,
              name: 'new_field5',
              page: 2,
              rotation: 0,
              type: 'number',
              width: 150,
              x: 20,
              y: 60,
            },
            {
              description: 'updated description for existing field',
              displayType: 'text',
              height: 50,
              integer: true,
              maximum: 100,
              minimum: 10,
              name: 'first_name',
              page: 1,
              rotation: 0,
              type: 'number',
              width: 150,
              x: 40,
              y: 60,
            },
          ],
        },
      ],
    }),
  ),
  response: v.object({
    errors: v.optional(v.array(v.string())),
    new_field_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
    status: v.picklist(['success', 'error']),
  }),
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.object({ name: v.optional(v.string()), parent_folder_id: v.string() }),
    v.metadata({
      examples: [{ name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' }],
    }),
  ),
  response: v.object({
    allow_additional_properties: v.boolean(),
    description: v.nullable(v.string()),
    document_url: v.nullable(v.string()),
    editable_submissions: v.boolean(),
    expiration_interval: v.picklist(['minutes', 'hours', 'days']),
    expire_after: v.number(),
    expire_submissions: v.boolean(),
    id: v.string(),
    locked: v.boolean(),
    name: v.nullable(v.string()),
    page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
    parent_folder_id: v.nullable(v.string()),
    path: v.string(),
    permanent_document_url: v.nullable(v.string()),
    public_submissions: v.boolean(),
    public_web_form: v.boolean(),
    redirect_url: v.nullable(v.string()),
    slack_webhook_url: v.nullable(v.string()),
    template_type: v.string(),
    webhook_url: v.nullable(v.string()),
  }),
})

export const postTemplatesTemplateIdMoveHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.object({ parent_folder_id: v.string() }),
    v.metadata({ examples: [{ parent_folder_id: 'fld_000000000000000001' }] }),
  ),
  response: v.object({
    allow_additional_properties: v.boolean(),
    description: v.nullable(v.string()),
    document_url: v.nullable(v.string()),
    editable_submissions: v.boolean(),
    expiration_interval: v.picklist(['minutes', 'hours', 'days']),
    expire_after: v.number(),
    expire_submissions: v.boolean(),
    id: v.string(),
    locked: v.boolean(),
    name: v.nullable(v.string()),
    page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
    parent_folder_id: v.nullable(v.string()),
    path: v.string(),
    permanent_document_url: v.nullable(v.string()),
    public_submissions: v.boolean(),
    public_web_form: v.boolean(),
    redirect_url: v.nullable(v.string()),
    slack_webhook_url: v.nullable(v.string()),
    template_type: v.string(),
    webhook_url: v.nullable(v.string()),
  }),
})

export const getTemplatesTemplateIdSchemaHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  response: v.strictObject({
    $schema: v.optional(v.pipe(v.string(), v.url())),
    additionalProperties: v.optional(v.boolean()),
    definitions: v.optional(v.object({}), {}),
    description: v.optional(v.string()),
    id: v.optional(v.string()),
    properties: v.optional(v.object({})),
    required: v.optional(v.array(v.any())),
    title: v.optional(v.string()),
    type: v.optional(v.string()),
  }),
})

export const getTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      created_after: v.string(),
      created_before: v.string(),
      type: v.string(),
      include_data: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    limit: v.number(),
    next_cursor: v.nullable(v.string()),
    submissions: v.array(SubmissionSchema),
  }),
})

export const postTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.object({
      css: v.optional(v.string()),
      data: v.object({}),
      data_requests: v.optional(
        v.array(
          v.object({
            auth_phone_number_hash: v.optional(v.nullable(v.string())),
            auth_provider: v.optional(v.nullable(v.string())),
            auth_second_factor_type: v.optional(
              v.picklist([
                'none',
                'phone_number',
                'totp',
                'mobile_push',
                'security_key',
                'fingerprint',
              ]),
            ),
            auth_session_id_hash: v.optional(v.nullable(v.string())),
            auth_session_started_at: v.optional(v.nullable(v.string())),
            auth_type: v.picklist([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
            auth_user_id_hash: v.optional(v.nullable(v.string())),
            auth_username_hash: v.optional(v.nullable(v.string())),
            email: v.nullable(v.string()),
            fields: v.optional(v.nullable(v.array(v.string()))),
            metadata: v.optional(v.object({})),
            name: v.optional(v.nullable(v.string())),
            order: v.optional(v.pipe(v.number(), v.integer())),
          }),
        ),
      ),
      expires_in: v.optional(v.pipe(v.number(), v.integer())),
      field_overrides: v.optional(v.object({})),
      html: v.optional(v.string()),
      metadata: v.optional(v.object({})),
      password: v.optional(v.string()),
      test: v.optional(v.boolean()),
    }),
    v.metadata({
      examples: [
        {
          data: { first_name: 'John', last_name: 'Smith', phone_number: '+11234567890' },
          expires_in: 300,
          metadata: { bar: 'baz', foo: 123 },
        },
      ],
    }),
  ),
  response: v.object({
    errors: v.optional(v.array(v.string())),
    status: v.picklist(['success', 'error']),
    submission: SubmissionSchema,
  }),
})

export const postTemplatesTemplateIdSubmissionsBatchHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.object({
      css: v.optional(v.string()),
      data: v.object({}),
      data_requests: v.optional(
        v.array(
          v.object({
            auth_phone_number_hash: v.optional(v.nullable(v.string())),
            auth_provider: v.optional(v.nullable(v.string())),
            auth_second_factor_type: v.optional(
              v.picklist([
                'none',
                'phone_number',
                'totp',
                'mobile_push',
                'security_key',
                'fingerprint',
              ]),
            ),
            auth_session_id_hash: v.optional(v.nullable(v.string())),
            auth_session_started_at: v.optional(v.nullable(v.string())),
            auth_type: v.picklist([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
            auth_user_id_hash: v.optional(v.nullable(v.string())),
            auth_username_hash: v.optional(v.nullable(v.string())),
            email: v.nullable(v.string()),
            fields: v.optional(v.nullable(v.array(v.string()))),
            metadata: v.optional(v.object({})),
            name: v.optional(v.nullable(v.string())),
            order: v.optional(v.pipe(v.number(), v.integer())),
          }),
        ),
      ),
      html: v.optional(v.string()),
      metadata: v.optional(v.object({})),
      test: v.optional(v.boolean()),
    }),
    v.metadata({
      examples: [
        [
          {
            data: { first_name: 'Johnny', last_name: 'Smith' },
            metadata: { submission_number: 1 },
          },
          { data: { first_name: 'Jane', last_name: 'Doe' }, metadata: { submission_number: 2 } },
        ],
      ],
    }),
  ),
  response: v.array(
    v.object({
      errors: v.optional(v.array(v.string())),
      status: v.picklist(['success', 'error']),
      submission: SubmissionSchema,
    }),
  ),
})

export const getTemplatesTemplateIdFullTrueHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  response: v.object({
    allow_additional_properties: v.boolean(),
    defaults: v.object({
      color: v.nullable(v.string()),
      fontSize: v.number(),
      typeface: v.string(),
    }),
    demo: v.boolean(),
    description: v.nullable(v.string()),
    document_filename: v.nullable(v.string()),
    document_md5: v.nullable(v.string()),
    document_parse_error: v.boolean(),
    document_processed: v.boolean(),
    document_state: v.string(),
    document_url: v.nullable(v.string()),
    editable_submissions: v.boolean(),
    embed_domains: v.nullable(v.array(v.string())),
    encrypt_pdfs: v.boolean(),
    encrypt_pdfs_password: v.nullable(v.string()),
    expiration_interval: v.picklist(['minutes', 'hours', 'days']),
    expire_after: v.number(),
    expire_submissions: v.boolean(),
    field_order: v.array(v.array(v.number())),
    fields: v.object({}),
    first_template: v.boolean(),
    footer_html: v.nullable(v.string()),
    header_html: v.nullable(v.string()),
    html: v.nullable(v.string()),
    id: v.string(),
    locked: v.boolean(),
    name: v.nullable(v.string()),
    page_count: v.number(),
    page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
    parent_folder_id: v.nullable(v.string()),
    path: v.string(),
    permanent_document_url: v.nullable(v.string()),
    public_submissions: v.boolean(),
    public_web_form: v.boolean(),
    redirect_url: v.nullable(v.string()),
    scss: v.nullable(v.string()),
    shared_field_data: v.object({}),
    slack_webhook_url: v.nullable(v.string()),
    template_type: v.string(),
    webhook_url: v.nullable(v.string()),
  }),
})

export const postTemplatesDescCachedUploadHandler = defineHandler({
  json: v.pipe(
    v.object({
      template: v.object({
        allow_additional_properties: v.optional(v.boolean()),
        description: v.optional(v.nullable(v.string())),
        document: v.optional(
          v.object({
            id: v.string(),
            metadata: v.object({
              filename: v.string(),
              mime_type: v.literal('application/pdf'),
              size: v.pipe(v.number(), v.integer()),
            }),
            storage: v.literal('cache'),
          }),
        ),
        editable_submissions: v.optional(v.boolean()),
        expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
        expire_after: v.optional(v.number()),
        expire_submissions: v.optional(v.boolean()),
        footer_html: v.optional(v.nullable(v.string())),
        header_html: v.optional(v.nullable(v.string())),
        html: v.optional(v.nullable(v.string())),
        name: v.nullable(v.string()),
        public_submissions: v.optional(v.boolean()),
        public_web_form: v.optional(v.boolean()),
        redirect_url: v.optional(v.nullable(v.string())),
        scss: v.optional(v.nullable(v.string())),
        slack_webhook_url: v.optional(v.nullable(v.string())),
        template_type: v.optional(v.picklist(['pdf', 'html'])),
        webhook_url: v.optional(v.nullable(v.string())),
      }),
    }),
    v.metadata({
      examples: [
        {
          template: {
            document: {
              id: 'b6903dbfb15c13bbad1444c35064df9e',
              metadata: {
                filename: 'fw8ben-presigned.pdf',
                mime_type: 'application/pdf',
                size: 5885,
              },
              storage: 'cache',
            },
            name: 'Test Template Presigned',
          },
        },
      ],
    }),
  ),
  response: v.pipe(
    v.looseObject({
      allow_additional_properties: v.boolean(),
      description: v.nullable(v.string()),
      editable_submissions: v.boolean(),
      expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
      expire_after: v.optional(v.number()),
      expire_submissions: v.boolean(),
      id: v.string(),
      locked: v.boolean(),
      name: v.nullable(v.string()),
      parent_folder_id: v.optional(v.nullable(v.string())),
      path: v.optional(v.string()),
      public_submissions: v.boolean(),
      public_web_form: v.boolean(),
      redirect_url: v.nullable(v.string()),
      slack_webhook_url: v.nullable(v.string()),
      template_type: v.string(),
      webhook_url: v.nullable(v.string()),
    }),
    v.check((input) => ['page_dimensions'].every((key) => key in input)),
  ),
})

export const postTemplatesDescHtmlHandler = defineHandler({
  json: v.pipe(
    v.object({
      template: v.object({
        allow_additional_properties: v.optional(v.boolean()),
        description: v.optional(v.nullable(v.string())),
        editable_submissions: v.optional(v.boolean()),
        expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
        expire_after: v.optional(v.number()),
        expire_submissions: v.optional(v.boolean()),
        footer_html: v.optional(v.nullable(v.string())),
        header_html: v.optional(v.nullable(v.string())),
        html: v.optional(v.nullable(v.string())),
        name: v.nullable(v.string()),
        public_submissions: v.optional(v.boolean()),
        public_web_form: v.optional(v.boolean()),
        redirect_url: v.optional(v.nullable(v.string())),
        scss: v.optional(v.nullable(v.string())),
        slack_webhook_url: v.optional(v.nullable(v.string())),
        template_type: v.optional(v.picklist(['pdf', 'html'])),
        webhook_url: v.optional(v.nullable(v.string())),
      }),
    }),
    v.metadata({
      examples: [
        {
          template: {
            description: 'HTML template created via API',
            footer_html: 'Test Footer',
            header_html: 'Test Header',
            html: '<html><body><p>Test Content</p></body></html>',
            name: 'Test HTML Template',
            scss: 'body { color: #444; }',
            template_type: 'html',
          },
        },
      ],
    }),
  ),
  response: v.pipe(
    v.looseObject({
      allow_additional_properties: v.boolean(),
      description: v.nullable(v.string()),
      editable_submissions: v.boolean(),
      expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
      expire_after: v.optional(v.number()),
      expire_submissions: v.boolean(),
      id: v.string(),
      locked: v.boolean(),
      name: v.nullable(v.string()),
      parent_folder_id: v.optional(v.nullable(v.string())),
      path: v.optional(v.string()),
      public_submissions: v.boolean(),
      public_web_form: v.boolean(),
      redirect_url: v.nullable(v.string()),
      slack_webhook_url: v.nullable(v.string()),
      template_type: v.string(),
      webhook_url: v.nullable(v.string()),
    }),
    v.check((input) => ['page_dimensions'].every((key) => key in input)),
  ),
})

export const getUploadsPresignHandler = defineHandler({
  response: v.strictObject({
    fields: v.strictObject({
      key: v.string(),
      policy: v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-date': v.string(),
      'x-amz-signature': v.string(),
    }),
    headers: v.object({}),
    method: v.optional(v.literal('post')),
    url: v.string(),
  }),
})
