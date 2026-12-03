import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthenticationErrorSchema = z.object({
  error: z.string(),
  status: z.literal('error').exactOptional(),
})

export type AuthenticationError = z.infer<typeof AuthenticationErrorSchema>

export const CombinedSubmissionActionSchema = z.object({
  action_category: z.enum(['notification', 'file_upload']),
  action_type: z.enum(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: z.string(),
  integration_id: z.string().nullable(),
  result_data: z.object({}),
  state: z.enum(['pending', 'processed', 'failed', 'error']),
})

export type CombinedSubmissionAction = z.infer<typeof CombinedSubmissionActionSchema>

export const ErrorSchema = z.object({ error: z.string(), status: z.literal('error') })

export type Error = z.infer<typeof ErrorSchema>

export const InvalidRequestSchema = z.object({
  errors: z.array(z.string()),
  status: z.literal('error'),
})

export type InvalidRequest = z.infer<typeof InvalidRequestSchema>

export const SubmissionActionSchema = z.object({
  action_category: z.enum(['notification', 'file_upload']),
  action_type: z.enum(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: z.string(),
  integration_id: z.string().nullable(),
  result_data: z.object({}),
  state: z.enum(['pending', 'processed', 'failed', 'error']),
})

export type SubmissionAction = z.infer<typeof SubmissionActionSchema>

export const SubmissionDataRequestSchema = z.object({
  auth_phone_number_hash: z.string().nullable().exactOptional(),
  auth_provider: z.string().nullable().exactOptional(),
  auth_second_factor_type: z
    .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
    .exactOptional(),
  auth_session_id_hash: z.string().nullable().exactOptional(),
  auth_session_started_at: z.string().nullable().exactOptional(),
  auth_type: z
    .enum(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml'])
    .exactOptional(),
  auth_user_id_hash: z.string().nullable().exactOptional(),
  auth_username_hash: z.string().nullable().exactOptional(),
  completed_at: z.string().nullable().exactOptional(),
  email: z.string().nullable(),
  fields: z.array(z.string()).nullable(),
  id: z.string(),
  ip_address: z.string().nullable().exactOptional(),
  metadata: z.object({}),
  name: z.string().nullable(),
  order: z.int(),
  sort_order: z.int(),
  state: z.enum(['pending', 'completed']),
  submission_id: z.string().exactOptional(),
  user_agent: z.string().nullable().exactOptional(),
  viewed_at: z.string().nullable().exactOptional(),
})

export type SubmissionDataRequest = z.infer<typeof SubmissionDataRequestSchema>

export const SubmissionSchema = z.object({
  actions: z.array(SubmissionActionSchema).exactOptional(),
  batch_id: z.string().nullable().exactOptional(),
  data: z.object({}).nullable().exactOptional(),
  data_requests: z.array(SubmissionDataRequestSchema).exactOptional(),
  download_url: z.string().nullable().exactOptional(),
  editable: z.boolean().nullable().exactOptional(),
  expired: z.boolean(),
  expires_at: z.string().nullable().exactOptional(),
  id: z.string(),
  metadata: z.object({}).exactOptional(),
  pdf_hash: z.string().nullable().exactOptional(),
  permanent_download_url: z.string().nullable().exactOptional(),
  processed_at: z.string().nullable().exactOptional(),
  referrer: z.string().nullable().exactOptional(),
  source: z.string().nullable().exactOptional(),
  state: z.enum([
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
  template_id: z.string().exactOptional(),
  test: z.boolean(),
  truncated_text: z.object({}).exactOptional(),
})

export type Submission = z.infer<typeof SubmissionSchema>

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}

export const getAuthenticationHandler = defineHandler({
  response: z.object({ status: z.literal('success') }),
})

export const getCombinedSubmissionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
      download_url: z.string().nullable().exactOptional(),
      error_message: z.string().nullable().exactOptional(),
      expired: z.boolean(),
      expires_at: z.string().nullable().exactOptional(),
      expires_in: z.int().nullable().exactOptional(),
      id: z.string(),
      metadata: z.object({}).exactOptional(),
      password: z.string().nullable().exactOptional(),
      pdf_hash: z.string().nullable().exactOptional(),
      source_pdfs: z.array(
        z.xor([
          z.strictObject({
            id: z.string(),
            type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          z.strictObject({ type: z.literal('url'), url: z.url() }),
        ]),
      ),
      state: z.enum(['pending', 'processed', 'error']),
      submission_ids: z.array(z.string()),
    }),
  ),
})

export const postCombinedSubmissionsHandler = defineHandler({
  json: z
    .object({
      expires_in: z.int().exactOptional(),
      metadata: z.object({}).exactOptional(),
      password: z.string().exactOptional(),
      submission_ids: z.array(z.string()),
      test: z.boolean().exactOptional(),
    })
    .meta({
      examples: [
        {
          expires_in: 300,
          metadata: { bar: 'baz', foo: 123 },
          password: 'p@ssword',
          submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
        },
      ],
    }),
  response: z.object({
    combined_submission: z.object({
      actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
      download_url: z.string().nullable().exactOptional(),
      error_message: z.string().nullable().exactOptional(),
      expired: z.boolean(),
      expires_at: z.string().nullable().exactOptional(),
      expires_in: z.int().nullable().exactOptional(),
      id: z.string(),
      metadata: z.object({}).exactOptional(),
      password: z.string().nullable().exactOptional(),
      pdf_hash: z.string().nullable().exactOptional(),
      source_pdfs: z.array(
        z.xor([
          z.strictObject({
            id: z.string(),
            type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          z.strictObject({ type: z.literal('url'), url: z.url() }),
        ]),
      ),
      state: z.enum(['pending', 'processed', 'error']),
      submission_ids: z.array(z.string()),
    }),
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
  }),
})

export const getCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: z.object({ combined_submission_id: z.string() }),
  response: z.object({
    actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
    download_url: z.string().nullable().exactOptional(),
    error_message: z.string().nullable().exactOptional(),
    expired: z.boolean(),
    expires_at: z.string().nullable().exactOptional(),
    expires_in: z.int().nullable().exactOptional(),
    id: z.string(),
    metadata: z.object({}).exactOptional(),
    password: z.string().nullable().exactOptional(),
    pdf_hash: z.string().nullable().exactOptional(),
    source_pdfs: z.array(
      z.xor([
        z.strictObject({
          id: z.string(),
          type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
        }),
        z.strictObject({ type: z.literal('url'), url: z.url() }),
      ]),
    ),
    state: z.enum(['pending', 'processed', 'error']),
    submission_ids: z.array(z.string()),
  }),
})

export const deleteCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: z.object({ combined_submission_id: z.string() }),
  response: z.object({
    actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
    download_url: z.string().nullable().exactOptional(),
    error_message: z.string().nullable().exactOptional(),
    expired: z.boolean(),
    expires_at: z.string().nullable().exactOptional(),
    expires_in: z.int().nullable().exactOptional(),
    id: z.string(),
    metadata: z.object({}).exactOptional(),
    password: z.string().nullable().exactOptional(),
    pdf_hash: z.string().nullable().exactOptional(),
    source_pdfs: z.array(
      z.xor([
        z.strictObject({
          id: z.string(),
          type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
        }),
        z.strictObject({ type: z.literal('url'), url: z.url() }),
      ]),
    ),
    state: z.enum(['pending', 'processed', 'error']),
    submission_ids: z.array(z.string()),
  }),
})

export const postCombinedSubmissionsV2Handler = defineHandler({
  json: z
    .strictObject({
      delete_custom_files: z.boolean().exactOptional(),
      expires_in: z.int().exactOptional(),
      metadata: z.object({}).exactOptional(),
      password: z.string().exactOptional(),
      source_pdfs: z.array(
        z.xor([
          z.strictObject({
            id: z.string(),
            type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          z.strictObject({ type: z.literal('url'), url: z.url() }),
        ]),
      ),
      test: z.boolean().exactOptional(),
    })
    .meta({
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
  response: z.object({
    combined_submission: z.object({
      actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
      download_url: z.string().nullable().exactOptional(),
      error_message: z.string().nullable().exactOptional(),
      expired: z.boolean(),
      expires_at: z.string().nullable().exactOptional(),
      expires_in: z.int().nullable().exactOptional(),
      id: z.string(),
      metadata: z.object({}).exactOptional(),
      password: z.string().nullable().exactOptional(),
      pdf_hash: z.string().nullable().exactOptional(),
      source_pdfs: z.array(
        z.xor([
          z.strictObject({
            id: z.string(),
            type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          z.strictObject({ type: z.literal('url'), url: z.url() }),
        ]),
      ),
      state: z.enum(['pending', 'processed', 'error']),
      submission_ids: z.array(z.string()),
    }),
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
  }),
})

export const postCustomFilesHandler = defineHandler({
  json: z
    .strictObject({ cache_id: z.string().min(1) })
    .meta({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
  response: z.object({
    custom_file: z.strictObject({ id: z.string(), url: z.string() }),
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
  }),
})

export const getDataRequestsDataRequestIdHandler = defineHandler({
  param: z.object({ data_request_id: z.string() }),
  response: SubmissionDataRequestSchema,
})

export const putDataRequestsDataRequestIdHandler = defineHandler({
  param: z.object({ data_request_id: z.string() }),
  json: z
    .object({
      auth_phone_number_hash: z.string().nullable().exactOptional(),
      auth_provider: z.string().nullable().exactOptional(),
      auth_second_factor_type: z
        .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
        .exactOptional(),
      auth_session_id_hash: z.string().nullable().exactOptional(),
      auth_session_started_at: z.string().nullable().exactOptional(),
      auth_type: z
        .enum(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml'])
        .exactOptional(),
      auth_user_id_hash: z.string().nullable().exactOptional(),
      auth_username_hash: z.string().nullable().exactOptional(),
      email: z.string().nullable().exactOptional(),
      fields: z.array(z.string()).exactOptional(),
      metadata: z.object({}).exactOptional(),
      name: z.string().nullable().exactOptional(),
      order: z.int().exactOptional(),
    })
    .meta({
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
  response: z.object({
    data_request: SubmissionDataRequestSchema,
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
  }),
})

export const postDataRequestsDataRequestIdTokensHandler = defineHandler({
  param: z.object({ data_request_id: z.string() }),
  response: z.object({
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
    token: z.object({
      data_request_url: z.string(),
      expires_at: z.string(),
      id: z.string(),
      secret: z.string(),
    }),
  }),
})

export const getFoldersIndexHandler = defineHandler({
  query: z.object({ parent_folder_id: z.string().exactOptional() }),
  response: z.array(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      parent_folder_id: z.string().nullable().exactOptional(),
      path: z.string().exactOptional(),
    }),
  ),
})

export const postFoldersIndexHandler = defineHandler({
  json: z
    .object({
      folder: z.object({ name: z.string(), parent_folder_id: z.string().exactOptional() }),
    })
    .meta({ examples: [{ folder: { name: 'Folder 3' } }] }),
  response: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    parent_folder_id: z.string().nullable().exactOptional(),
    path: z.string().exactOptional(),
  }),
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  response: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    parent_folder_id: z.string().nullable().exactOptional(),
    path: z.string().exactOptional(),
  }),
})

export const postFoldersFolderIdMoveHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  json: z
    .object({ parent_folder_id: z.string().exactOptional() })
    .meta({ examples: [{ parent_folder_id: 'fld_000000000000000002' }] }),
  response: z.object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    parent_folder_id: z.string().nullable().exactOptional(),
    path: z.string().exactOptional(),
  }),
})

export const postFoldersFolderIdRenameHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  json: z.object({ name: z.string() }).meta({ examples: [{ name: 'Folder 3' }] }),
})

export const getSubmissionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    created_after: z.string().exactOptional(),
    created_before: z.string().exactOptional(),
    type: z.string().exactOptional(),
    include_data: z.stringbool().exactOptional(),
  }),
  response: z.object({
    limit: z.number(),
    next_cursor: z.string().nullable(),
    submissions: z.array(SubmissionSchema),
  }),
})

export const postSubmissionsBatchesHandler = defineHandler({
  json: z
    .object({
      metadata: z.object({}).exactOptional(),
      submissions: z.array(
        z.object({
          css: z.string().exactOptional(),
          data: z.object({}),
          html: z.string().exactOptional(),
          metadata: z.object({}).exactOptional(),
          template_id: z.string().nullable(),
          test: z.boolean().exactOptional(),
        }),
      ),
      template_id: z.string().nullable().exactOptional(),
      test: z.boolean().exactOptional(),
    })
    .meta({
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
  response: z.object({
    error: z.string().exactOptional(),
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
    submission_batch: z.object({
      completion_percentage: z.int(),
      error_count: z.int(),
      id: z.string(),
      metadata: z.object({}),
      pending_count: z.int(),
      processed_at: z.string().nullable(),
      state: z.enum(['pending', 'processed', 'error']),
      submissions: z.array(SubmissionSchema).exactOptional(),
      total_count: z.int(),
    }),
    submissions: z.array(
      z.object({
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error', 'valid_but_not_saved']),
        submission: SubmissionSchema.exactOptional(),
      }),
    ),
  }),
})

export const getSubmissionsBatchesSubmissionBatchIdHandler = defineHandler({
  param: z.object({ submission_batch_id: z.string() }),
  query: z.object({ include_submissions: z.stringbool().exactOptional() }),
  response: z.object({
    completion_percentage: z.int(),
    error_count: z.int(),
    id: z.string(),
    metadata: z.object({}),
    pending_count: z.int(),
    processed_at: z.string().nullable(),
    state: z.enum(['pending', 'processed', 'error']),
    submissions: z.array(SubmissionSchema).exactOptional(),
    total_count: z.int(),
  }),
})

export const getSubmissionsSubmissionIdHandler = defineHandler({
  param: z.object({ submission_id: z.string() }),
  query: z.object({ include_data: z.stringbool().exactOptional() }),
  response: SubmissionSchema,
})

export const deleteSubmissionsSubmissionIdHandler = defineHandler({
  param: z.object({ submission_id: z.string() }),
  response: SubmissionSchema,
})

export const getTemplatesHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    parent_folder_id: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      allow_additional_properties: z.boolean(),
      description: z.string().nullable(),
      document_url: z.string().nullable(),
      editable_submissions: z.boolean(),
      expiration_interval: z.enum(['minutes', 'hours', 'days']),
      expire_after: z.number(),
      expire_submissions: z.boolean(),
      id: z.string(),
      locked: z.boolean(),
      name: z.string().nullable(),
      page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
      parent_folder_id: z.string().nullable(),
      path: z.string(),
      permanent_document_url: z.string().nullable(),
      public_submissions: z.boolean(),
      public_web_form: z.boolean(),
      redirect_url: z.string().nullable(),
      slack_webhook_url: z.string().nullable(),
      template_type: z.string(),
      webhook_url: z.string().nullable(),
    }),
  ),
})

export const postTemplatesHandler = defineHandler({
  form: z.object({
    'template[document]': z.file().meta({ examples: ['<Uploaded File>'] }),
    'template[name]': z.string().meta({ examples: ['Test Template'] }),
    'template[parent_folder_id]': z
      .string()
      .meta({ examples: ['fld_000000000000000001'] })
      .exactOptional(),
  }),
  response: z
    .looseObject({
      allow_additional_properties: z.boolean(),
      description: z.string().nullable(),
      editable_submissions: z.boolean(),
      expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
      expire_after: z.number().exactOptional(),
      expire_submissions: z.boolean(),
      id: z.string(),
      locked: z.boolean(),
      name: z.string().nullable(),
      parent_folder_id: z.string().nullable().exactOptional(),
      path: z.string().exactOptional(),
      public_submissions: z.boolean(),
      public_web_form: z.boolean(),
      redirect_url: z.string().nullable(),
      slack_webhook_url: z.string().nullable(),
      template_type: z.string(),
      webhook_url: z.string().nullable(),
    })
    .refine((val) => ['page_dimensions'].every((key) => key in val)),
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: z.object({
    allow_additional_properties: z.boolean(),
    description: z.string().nullable(),
    document_url: z.string().nullable(),
    editable_submissions: z.boolean(),
    expiration_interval: z.enum(['minutes', 'hours', 'days']),
    expire_after: z.number(),
    expire_submissions: z.boolean(),
    id: z.string(),
    locked: z.boolean(),
    name: z.string().nullable(),
    page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
    parent_folder_id: z.string().nullable(),
    path: z.string(),
    permanent_document_url: z.string().nullable(),
    public_submissions: z.boolean(),
    public_web_form: z.boolean(),
    redirect_url: z.string().nullable(),
    slack_webhook_url: z.string().nullable(),
    template_type: z.string(),
    webhook_url: z.string().nullable(),
  }),
})

export const putTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({
      template: z.object({
        allow_additional_properties: z.boolean().exactOptional(),
        description: z.string().nullable().exactOptional(),
        editable_submissions: z.boolean().exactOptional(),
        expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
        expire_after: z.number().exactOptional(),
        expire_submissions: z.boolean().exactOptional(),
        footer_html: z.string().nullable().exactOptional(),
        header_html: z.string().nullable().exactOptional(),
        html: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        public_submissions: z.boolean().exactOptional(),
        public_web_form: z.boolean().exactOptional(),
        redirect_url: z.string().nullable().exactOptional(),
        scss: z.string().nullable().exactOptional(),
        slack_webhook_url: z.string().nullable().exactOptional(),
        webhook_url: z.string().nullable().exactOptional(),
      }),
    })
    .meta({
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
  response: z.object({
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
  }),
})

export const putTemplatesTemplateIdAddFieldsHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({
      fields: z.array(
        z.strictObject({
          alignment: z.enum(['left', 'center', 'right']).exactOptional(),
          autoCalculateMaxLength: z.boolean().exactOptional(),
          backgroundColor: z.string().exactOptional(),
          backgroundColorFieldName: z.string().exactOptional(),
          backgroundColorFieldRequired: z.boolean().exactOptional(),
          barcodeSymbology: z.string().exactOptional(),
          bold: z.boolean().exactOptional(),
          characterSpacing: z.number().exactOptional(),
          checkCharacter: z
            .enum(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;'])
            .exactOptional(),
          checkColor: z.string().exactOptional(),
          checkColorFieldName: z.string().exactOptional(),
          checkColorFieldRequired: z.boolean().exactOptional(),
          color: z.string().exactOptional(),
          colorFieldName: z.string().exactOptional(),
          colorFieldRequired: z.boolean().exactOptional(),
          comb: z.boolean().exactOptional(),
          combNumberOfCells: z.number().min(0).exactOptional(),
          combValueOffset: z.number().exactOptional(),
          combinedFieldFormat: z.string().exactOptional(),
          combinedFieldNames: z.string().exactOptional(),
          combinedFieldSeparator: z.string().exactOptional(),
          combinedFieldType: z.string().exactOptional(),
          condition: z.string().exactOptional(),
          currency: z.boolean().exactOptional(),
          dateTimeFormat: z.string().exactOptional(),
          decimalPlaces: z.number().min(0).exactOptional(),
          default: z.string().exactOptional(),
          description: z.string().exactOptional(),
          displayType: z
            .enum(['text', 'check', 'qrcode', 'barcode', 'image', 'shape'])
            .exactOptional(),
          exclusiveMaximum: z.boolean().exactOptional(),
          exclusiveMinimum: z.boolean().exactOptional(),
          falseText: z.string().exactOptional(),
          fontSize: z.number().min(0).exactOptional(),
          height: z.number().min(0).exactOptional(),
          hidden: z.boolean().exactOptional(),
          id: z.number().min(0).exactOptional(),
          imageGravity: z
            .enum([
              'NorthWest',
              'North',
              'NorthEast',
              'West',
              'Center',
              'East',
              'SouthWest',
              'South',
              'SouthEast',
            ])
            .exactOptional(),
          imageScaleType: z.enum(['fit', 'fill', 'stretch']).exactOptional(),
          includeTime: z.boolean().exactOptional(),
          integer: z.boolean().exactOptional(),
          invertBooleanCondition: z.boolean().exactOptional(),
          maxLength: z.number().exactOptional(),
          maximum: z.number().exactOptional(),
          metadata: z.string().exactOptional(),
          minLength: z.number().exactOptional(),
          minimum: z.number().exactOptional(),
          multiline: z.boolean().exactOptional(),
          multilineLines: z.number().min(0).exactOptional(),
          name: z.string(),
          numberConditionRangeExclusiveMax: z.boolean().exactOptional(),
          numberConditionRangeExclusiveMin: z.boolean().exactOptional(),
          numberConditionRangeMax: z.number().exactOptional(),
          numberConditionRangeMin: z.number().exactOptional(),
          numberConditionType: z
            .enum(['equals', 'range', 'gte', 'gt', 'lte', 'lt'])
            .exactOptional(),
          opacity: z.number().min(0).max(1).exactOptional(),
          optionList: z.string().exactOptional(),
          overflow: z.enum(['shrink_to_fit', 'truncate']).exactOptional(),
          page: z.number().min(1),
          placeholder: z.string().exactOptional(),
          qrcodeColor: z.string().exactOptional(),
          qrcodeColorFieldName: z.string().exactOptional(),
          qrcodeColorFieldRequired: z.boolean().exactOptional(),
          required: z.boolean().exactOptional(),
          rotation: z.number().min(0).max(360).exactOptional(),
          shapeBorderColor: z.string().exactOptional(),
          shapeBorderColorFieldName: z.string().exactOptional(),
          shapeBorderColorFieldRequired: z.boolean().exactOptional(),
          shapeBorderWidth: z.number().min(0).exactOptional(),
          shapeFillColor: z.string().exactOptional(),
          shapeFillColorFieldName: z.string().exactOptional(),
          shapeFillColorFieldRequired: z.boolean().exactOptional(),
          shapeType: z.enum(['square', 'rectangle', 'circle', 'ellipse']).exactOptional(),
          signatureAllowDraw: z.boolean().exactOptional(),
          signatureAllowType: z.boolean().exactOptional(),
          static: z.boolean().exactOptional(),
          strikethrough: z.boolean().exactOptional(),
          stringConditionType: z
            .enum(['equals', 'contains', 'starts_with', 'ends_with', 'regex'])
            .exactOptional(),
          title: z.string().exactOptional(),
          trueText: z.string().exactOptional(),
          type: z
            .enum([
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
            ])
            .exactOptional(),
          typeface: z.string().exactOptional(),
          uppercase: z.boolean().exactOptional(),
          vAlignment: z.enum(['bottom', 'center', 'top']).exactOptional(),
          width: z.number().min(0).exactOptional(),
          x: z.number().min(0).exactOptional(),
          y: z.number().min(0).exactOptional(),
        }),
      ),
    })
    .meta({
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
  response: z.object({
    errors: z.array(z.string()).exactOptional(),
    new_field_ids: z.array(z.int()).exactOptional(),
    status: z.enum(['success', 'error']),
  }),
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({ name: z.string().exactOptional(), parent_folder_id: z.string() })
    .meta({
      examples: [{ name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' }],
    }),
  response: z.object({
    allow_additional_properties: z.boolean(),
    description: z.string().nullable(),
    document_url: z.string().nullable(),
    editable_submissions: z.boolean(),
    expiration_interval: z.enum(['minutes', 'hours', 'days']),
    expire_after: z.number(),
    expire_submissions: z.boolean(),
    id: z.string(),
    locked: z.boolean(),
    name: z.string().nullable(),
    page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
    parent_folder_id: z.string().nullable(),
    path: z.string(),
    permanent_document_url: z.string().nullable(),
    public_submissions: z.boolean(),
    public_web_form: z.boolean(),
    redirect_url: z.string().nullable(),
    slack_webhook_url: z.string().nullable(),
    template_type: z.string(),
    webhook_url: z.string().nullable(),
  }),
})

export const postTemplatesTemplateIdMoveHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({ parent_folder_id: z.string() })
    .meta({ examples: [{ parent_folder_id: 'fld_000000000000000001' }] }),
  response: z.object({
    allow_additional_properties: z.boolean(),
    description: z.string().nullable(),
    document_url: z.string().nullable(),
    editable_submissions: z.boolean(),
    expiration_interval: z.enum(['minutes', 'hours', 'days']),
    expire_after: z.number(),
    expire_submissions: z.boolean(),
    id: z.string(),
    locked: z.boolean(),
    name: z.string().nullable(),
    page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
    parent_folder_id: z.string().nullable(),
    path: z.string(),
    permanent_document_url: z.string().nullable(),
    public_submissions: z.boolean(),
    public_web_form: z.boolean(),
    redirect_url: z.string().nullable(),
    slack_webhook_url: z.string().nullable(),
    template_type: z.string(),
    webhook_url: z.string().nullable(),
  }),
})

export const getTemplatesTemplateIdSchemaHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: z.strictObject({
    $schema: z.url().exactOptional(),
    additionalProperties: z.boolean().exactOptional(),
    definitions: z.object({}).default({}).exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    properties: z.object({}).exactOptional(),
    required: z.array(z.any()).exactOptional(),
    title: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
})

export const getTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    created_after: z.string().exactOptional(),
    created_before: z.string().exactOptional(),
    type: z.string().exactOptional(),
    include_data: z.stringbool().exactOptional(),
  }),
  response: z.object({
    limit: z.number(),
    next_cursor: z.string().nullable(),
    submissions: z.array(SubmissionSchema),
  }),
})

export const postTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({
      css: z.string().exactOptional(),
      data: z.object({}),
      data_requests: z
        .array(
          z.object({
            auth_phone_number_hash: z.string().nullable().exactOptional(),
            auth_provider: z.string().nullable().exactOptional(),
            auth_second_factor_type: z
              .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
              .exactOptional(),
            auth_session_id_hash: z.string().nullable().exactOptional(),
            auth_session_started_at: z.string().nullable().exactOptional(),
            auth_type: z.enum([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
            auth_user_id_hash: z.string().nullable().exactOptional(),
            auth_username_hash: z.string().nullable().exactOptional(),
            email: z.string().nullable(),
            fields: z.array(z.string()).nullable().exactOptional(),
            metadata: z.object({}).exactOptional(),
            name: z.string().nullable().exactOptional(),
            order: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
      expires_in: z.int().exactOptional(),
      field_overrides: z.object({}).exactOptional(),
      html: z.string().exactOptional(),
      metadata: z.object({}).exactOptional(),
      password: z.string().exactOptional(),
      test: z.boolean().exactOptional(),
    })
    .meta({
      examples: [
        {
          data: { first_name: 'John', last_name: 'Smith', phone_number: '+11234567890' },
          expires_in: 300,
          metadata: { bar: 'baz', foo: 123 },
        },
      ],
    }),
  response: z.object({
    errors: z.array(z.string()).exactOptional(),
    status: z.enum(['success', 'error']),
    submission: SubmissionSchema,
  }),
})

export const postTemplatesTemplateIdSubmissionsBatchHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z
    .object({
      css: z.string().exactOptional(),
      data: z.object({}),
      data_requests: z
        .array(
          z.object({
            auth_phone_number_hash: z.string().nullable().exactOptional(),
            auth_provider: z.string().nullable().exactOptional(),
            auth_second_factor_type: z
              .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
              .exactOptional(),
            auth_session_id_hash: z.string().nullable().exactOptional(),
            auth_session_started_at: z.string().nullable().exactOptional(),
            auth_type: z.enum([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
            auth_user_id_hash: z.string().nullable().exactOptional(),
            auth_username_hash: z.string().nullable().exactOptional(),
            email: z.string().nullable(),
            fields: z.array(z.string()).nullable().exactOptional(),
            metadata: z.object({}).exactOptional(),
            name: z.string().nullable().exactOptional(),
            order: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
      html: z.string().exactOptional(),
      metadata: z.object({}).exactOptional(),
      test: z.boolean().exactOptional(),
    })
    .meta({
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
  response: z.array(
    z.object({
      errors: z.array(z.string()).exactOptional(),
      status: z.enum(['success', 'error']),
      submission: SubmissionSchema,
    }),
  ),
})

export const getTemplatesTemplateIdFullTrueHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: z.object({
    allow_additional_properties: z.boolean(),
    defaults: z.object({
      color: z.string().nullable(),
      fontSize: z.number(),
      typeface: z.string(),
    }),
    demo: z.boolean(),
    description: z.string().nullable(),
    document_filename: z.string().nullable(),
    document_md5: z.string().nullable(),
    document_parse_error: z.boolean(),
    document_processed: z.boolean(),
    document_state: z.string(),
    document_url: z.string().nullable(),
    editable_submissions: z.boolean(),
    embed_domains: z.array(z.string()).nullable(),
    encrypt_pdfs: z.boolean(),
    encrypt_pdfs_password: z.string().nullable(),
    expiration_interval: z.enum(['minutes', 'hours', 'days']),
    expire_after: z.number(),
    expire_submissions: z.boolean(),
    field_order: z.array(z.array(z.number())),
    fields: z.object({}),
    first_template: z.boolean(),
    footer_html: z.string().nullable(),
    header_html: z.string().nullable(),
    html: z.string().nullable(),
    id: z.string(),
    locked: z.boolean(),
    name: z.string().nullable(),
    page_count: z.number(),
    page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
    parent_folder_id: z.string().nullable(),
    path: z.string(),
    permanent_document_url: z.string().nullable(),
    public_submissions: z.boolean(),
    public_web_form: z.boolean(),
    redirect_url: z.string().nullable(),
    scss: z.string().nullable(),
    shared_field_data: z.object({}),
    slack_webhook_url: z.string().nullable(),
    template_type: z.string(),
    webhook_url: z.string().nullable(),
  }),
})

export const postTemplatesDescCachedUploadHandler = defineHandler({
  json: z
    .object({
      template: z.object({
        allow_additional_properties: z.boolean().exactOptional(),
        description: z.string().nullable().exactOptional(),
        document: z
          .object({
            id: z.string(),
            metadata: z.object({
              filename: z.string(),
              mime_type: z.literal('application/pdf'),
              size: z.int(),
            }),
            storage: z.literal('cache'),
          })
          .exactOptional(),
        editable_submissions: z.boolean().exactOptional(),
        expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
        expire_after: z.number().exactOptional(),
        expire_submissions: z.boolean().exactOptional(),
        footer_html: z.string().nullable().exactOptional(),
        header_html: z.string().nullable().exactOptional(),
        html: z.string().nullable().exactOptional(),
        name: z.string().nullable(),
        public_submissions: z.boolean().exactOptional(),
        public_web_form: z.boolean().exactOptional(),
        redirect_url: z.string().nullable().exactOptional(),
        scss: z.string().nullable().exactOptional(),
        slack_webhook_url: z.string().nullable().exactOptional(),
        template_type: z.enum(['pdf', 'html']).exactOptional(),
        webhook_url: z.string().nullable().exactOptional(),
      }),
    })
    .meta({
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
  response: z
    .looseObject({
      allow_additional_properties: z.boolean(),
      description: z.string().nullable(),
      editable_submissions: z.boolean(),
      expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
      expire_after: z.number().exactOptional(),
      expire_submissions: z.boolean(),
      id: z.string(),
      locked: z.boolean(),
      name: z.string().nullable(),
      parent_folder_id: z.string().nullable().exactOptional(),
      path: z.string().exactOptional(),
      public_submissions: z.boolean(),
      public_web_form: z.boolean(),
      redirect_url: z.string().nullable(),
      slack_webhook_url: z.string().nullable(),
      template_type: z.string(),
      webhook_url: z.string().nullable(),
    })
    .refine((val) => ['page_dimensions'].every((key) => key in val)),
})

export const postTemplatesDescHtmlHandler = defineHandler({
  json: z
    .object({
      template: z.object({
        allow_additional_properties: z.boolean().exactOptional(),
        description: z.string().nullable().exactOptional(),
        editable_submissions: z.boolean().exactOptional(),
        expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
        expire_after: z.number().exactOptional(),
        expire_submissions: z.boolean().exactOptional(),
        footer_html: z.string().nullable().exactOptional(),
        header_html: z.string().nullable().exactOptional(),
        html: z.string().nullable().exactOptional(),
        name: z.string().nullable(),
        public_submissions: z.boolean().exactOptional(),
        public_web_form: z.boolean().exactOptional(),
        redirect_url: z.string().nullable().exactOptional(),
        scss: z.string().nullable().exactOptional(),
        slack_webhook_url: z.string().nullable().exactOptional(),
        template_type: z.enum(['pdf', 'html']).exactOptional(),
        webhook_url: z.string().nullable().exactOptional(),
      }),
    })
    .meta({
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
  response: z
    .looseObject({
      allow_additional_properties: z.boolean(),
      description: z.string().nullable(),
      editable_submissions: z.boolean(),
      expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
      expire_after: z.number().exactOptional(),
      expire_submissions: z.boolean(),
      id: z.string(),
      locked: z.boolean(),
      name: z.string().nullable(),
      parent_folder_id: z.string().nullable().exactOptional(),
      path: z.string().exactOptional(),
      public_submissions: z.boolean(),
      public_web_form: z.boolean(),
      redirect_url: z.string().nullable(),
      slack_webhook_url: z.string().nullable(),
      template_type: z.string(),
      webhook_url: z.string().nullable(),
    })
    .refine((val) => ['page_dimensions'].every((key) => key in val)),
})

export const getUploadsPresignHandler = defineHandler({
  response: z.strictObject({
    fields: z.strictObject({
      key: z.string(),
      policy: z.string(),
      'x-amz-algorithm': z.string(),
      'x-amz-credential': z.string(),
      'x-amz-date': z.string(),
      'x-amz-signature': z.string(),
    }),
    headers: z.object({}),
    method: z.literal('post').exactOptional(),
    url: z.string(),
  }),
})
