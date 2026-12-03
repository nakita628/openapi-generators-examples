import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthenticationErrorSchema = Schema.Struct({
  error: Schema.String,
  status: Schema.optionalKey(Schema.Literal('error')),
})

export type AuthenticationError = Schema.Schema.Type<typeof AuthenticationErrorSchema>

export const CombinedSubmissionActionSchema = Schema.Struct({
  action_category: Schema.Literals(['notification', 'file_upload']),
  action_type: Schema.Literals(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: Schema.String,
  integration_id: Schema.NullOr(Schema.String),
  result_data: Schema.Struct({}),
  state: Schema.Literals(['pending', 'processed', 'failed', 'error']),
})

export type CombinedSubmissionAction = Schema.Schema.Type<typeof CombinedSubmissionActionSchema>

export const ErrorSchema = Schema.Struct({ error: Schema.String, status: Schema.Literal('error') })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const InvalidRequestSchema = Schema.Struct({
  errors: Schema.Array(Schema.String),
  status: Schema.Literal('error'),
})

export type InvalidRequest = Schema.Schema.Type<typeof InvalidRequestSchema>

export const SubmissionActionSchema = Schema.Struct({
  action_category: Schema.Literals(['notification', 'file_upload']),
  action_type: Schema.Literals(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: Schema.String,
  integration_id: Schema.NullOr(Schema.String),
  result_data: Schema.Struct({}),
  state: Schema.Literals(['pending', 'processed', 'failed', 'error']),
})

export type SubmissionAction = Schema.Schema.Type<typeof SubmissionActionSchema>

export const SubmissionDataRequestSchema = Schema.Struct({
  auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_second_factor_type: Schema.optionalKey(
    Schema.Literals(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint']),
  ),
  auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_type: Schema.optionalKey(
    Schema.Literals(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml']),
  ),
  auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  completed_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  email: Schema.NullOr(Schema.String),
  fields: Schema.NullOr(Schema.Array(Schema.String)),
  id: Schema.String,
  ip_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.Struct({}),
  name: Schema.NullOr(Schema.String),
  order: Schema.Number.check(Schema.isInt()),
  sort_order: Schema.Number.check(Schema.isInt()),
  state: Schema.Literals(['pending', 'completed']),
  submission_id: Schema.optionalKey(Schema.String),
  user_agent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  viewed_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SubmissionDataRequest = Schema.Schema.Type<typeof SubmissionDataRequestSchema>

export const SubmissionSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(SubmissionActionSchema)),
  batch_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  data_requests: Schema.optionalKey(Schema.Array(SubmissionDataRequestSchema)),
  download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  expired: Schema.Boolean,
  expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.String,
  metadata: Schema.optionalKey(Schema.Struct({})),
  pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  permanent_download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  processed_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  referrer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.Literals([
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
  template_id: Schema.optionalKey(Schema.String),
  test: Schema.Boolean,
  truncated_text: Schema.optionalKey(Schema.Struct({})),
})

export type Submission = Schema.Schema.Type<typeof SubmissionSchema>

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}

export const getAuthenticationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.Literal('success') })),
})

export const getCombinedSubmissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
        download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        expired: Schema.Boolean,
        expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
        expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        id: Schema.String,
        metadata: Schema.optionalKey(Schema.Struct({})),
        password: Schema.optionalKey(Schema.NullOr(Schema.String)),
        pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
        source_pdfs: Schema.Array(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literals([
                  'submission',
                  'combined_submission',
                  'template',
                  'custom_file',
                ]),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'type'].includes(key)),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('url'),
                url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'url'].includes(key)),
              ),
            ),
          ]),
        ),
        state: Schema.Literals(['pending', 'processed', 'error']),
        submission_ids: Schema.Array(Schema.String),
      }),
    ),
  ),
})

export const postCombinedSubmissionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      metadata: Schema.optionalKey(Schema.Struct({})),
      password: Schema.optionalKey(Schema.String),
      submission_ids: Schema.Array(Schema.String),
      test: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [
        {
          expires_in: 300,
          metadata: { bar: 'baz', foo: 123 },
          password: 'p@ssword',
          submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      combined_submission: Schema.Struct({
        actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
        download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        expired: Schema.Boolean,
        expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
        expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        id: Schema.String,
        metadata: Schema.optionalKey(Schema.Struct({})),
        password: Schema.optionalKey(Schema.NullOr(Schema.String)),
        pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
        source_pdfs: Schema.Array(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literals([
                  'submission',
                  'combined_submission',
                  'template',
                  'custom_file',
                ]),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'type'].includes(key)),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('url'),
                url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'url'].includes(key)),
              ),
            ),
          ]),
        ),
        state: Schema.Literals(['pending', 'processed', 'error']),
        submission_ids: Schema.Array(Schema.String),
      }),
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
    }),
  ),
})

export const getCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
      download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
      error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
      expired: Schema.Boolean,
      expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
      expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
      id: Schema.String,
      metadata: Schema.optionalKey(Schema.Struct({})),
      password: Schema.optionalKey(Schema.NullOr(Schema.String)),
      pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
      source_pdfs: Schema.Array(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              type: Schema.Literals([
                'submission',
                'combined_submission',
                'template',
                'custom_file',
              ]),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'type'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('url'),
              url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['type', 'url'].includes(key)),
            ),
          ),
        ]),
      ),
      state: Schema.Literals(['pending', 'processed', 'error']),
      submission_ids: Schema.Array(Schema.String),
    }),
  ),
})

export const deleteCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
      download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
      error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
      expired: Schema.Boolean,
      expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
      expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
      id: Schema.String,
      metadata: Schema.optionalKey(Schema.Struct({})),
      password: Schema.optionalKey(Schema.NullOr(Schema.String)),
      pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
      source_pdfs: Schema.Array(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              type: Schema.Literals([
                'submission',
                'combined_submission',
                'template',
                'custom_file',
              ]),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'type'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('url'),
              url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['type', 'url'].includes(key)),
            ),
          ),
        ]),
      ),
      state: Schema.Literals(['pending', 'processed', 'error']),
      submission_ids: Schema.Array(Schema.String),
    }),
  ),
})

export const postCombinedSubmissionsV2Handler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        delete_custom_files: Schema.optionalKey(Schema.Boolean),
        expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        metadata: Schema.optionalKey(Schema.Struct({})),
        password: Schema.optionalKey(Schema.String),
        source_pdfs: Schema.Array(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literals([
                  'submission',
                  'combined_submission',
                  'template',
                  'custom_file',
                ]),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'type'].includes(key)),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('url'),
                url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'url'].includes(key)),
              ),
            ),
          ]),
        ),
        test: Schema.optionalKey(Schema.Boolean),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'delete_custom_files',
              'expires_in',
              'metadata',
              'password',
              'source_pdfs',
              'test',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      combined_submission: Schema.Struct({
        actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
        download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        expired: Schema.Boolean,
        expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
        expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        id: Schema.String,
        metadata: Schema.optionalKey(Schema.Struct({})),
        password: Schema.optionalKey(Schema.NullOr(Schema.String)),
        pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
        source_pdfs: Schema.Array(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literals([
                  'submission',
                  'combined_submission',
                  'template',
                  'custom_file',
                ]),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'type'].includes(key)),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('url'),
                url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'url'].includes(key)),
              ),
            ),
          ]),
        ),
        state: Schema.Literals(['pending', 'processed', 'error']),
        submission_ids: Schema.Array(Schema.String),
      }),
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
    }),
  ),
})

export const postCustomFilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        cache_id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['cache_id'].includes(key))),
      )
      .annotate({ jsonSchemaExamples: [{ cache_id: '00000000000000001.pdf' }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      custom_file: Schema.StructWithRest(Schema.Struct({ id: Schema.String, url: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'url'].includes(key)),
        ),
      ),
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
    }),
  ),
})

export const getDataRequestsDataRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SubmissionDataRequestSchema),
})

export const putDataRequestsDataRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
      auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
      auth_second_factor_type: Schema.optionalKey(
        Schema.Literals([
          'none',
          'phone_number',
          'totp',
          'mobile_push',
          'security_key',
          'fingerprint',
        ]),
      ),
      auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
      auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
      auth_type: Schema.optionalKey(
        Schema.Literals([
          'none',
          'password',
          'oauth',
          'email_link',
          'phone_number',
          'ldap',
          'saml',
        ]),
      ),
      auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
      auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
      email: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.Array(Schema.String)),
      metadata: Schema.optionalKey(Schema.Struct({})),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data_request: SubmissionDataRequestSchema,
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
    }),
  ),
})

export const postDataRequestsDataRequestIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
      token: Schema.Struct({
        data_request_url: Schema.String,
        expires_at: Schema.String,
        id: Schema.String,
        secret: Schema.String,
      }),
    }),
  ),
})

export const getFoldersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ parent_folder_id: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
        path: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const postFoldersIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.Struct({
        name: Schema.String,
        parent_folder_id: Schema.optionalKey(Schema.String),
      }),
    }).annotate({ jsonSchemaExamples: [{ folder: { name: 'Folder 3' } }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      path: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      path: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postFoldersFolderIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ parent_folder_id: Schema.optionalKey(Schema.String) }).annotate({
      jsonSchemaExamples: [{ parent_folder_id: 'fld_000000000000000002' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      path: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postFoldersFolderIdRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String }).annotate({ jsonSchemaExamples: [{ name: 'Folder 3' }] }),
  ),
})

export const getSubmissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      created_after: Schema.optionalKey(Schema.String),
      created_before: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      include_data: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.Number,
      next_cursor: Schema.NullOr(Schema.String),
      submissions: Schema.Array(SubmissionSchema),
    }),
  ),
})

export const postSubmissionsBatchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata: Schema.optionalKey(Schema.Struct({})),
      submissions: Schema.Array(
        Schema.Struct({
          css: Schema.optionalKey(Schema.String),
          data: Schema.Struct({}),
          html: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Struct({})),
          template_id: Schema.NullOr(Schema.String),
          test: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      template_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      test: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.optionalKey(Schema.String),
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
      submission_batch: Schema.Struct({
        completion_percentage: Schema.Number.check(Schema.isInt()),
        error_count: Schema.Number.check(Schema.isInt()),
        id: Schema.String,
        metadata: Schema.Struct({}),
        pending_count: Schema.Number.check(Schema.isInt()),
        processed_at: Schema.NullOr(Schema.String),
        state: Schema.Literals(['pending', 'processed', 'error']),
        submissions: Schema.optionalKey(Schema.Array(SubmissionSchema)),
        total_count: Schema.Number.check(Schema.isInt()),
      }),
      submissions: Schema.Array(
        Schema.Struct({
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Literals(['success', 'error', 'valid_but_not_saved']),
          submission: Schema.optionalKey(SubmissionSchema),
        }),
      ),
    }),
  ),
})

export const getSubmissionsBatchesSubmissionBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_batch_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_submissions: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      completion_percentage: Schema.Number.check(Schema.isInt()),
      error_count: Schema.Number.check(Schema.isInt()),
      id: Schema.String,
      metadata: Schema.Struct({}),
      pending_count: Schema.Number.check(Schema.isInt()),
      processed_at: Schema.NullOr(Schema.String),
      state: Schema.Literals(['pending', 'processed', 'error']),
      submissions: Schema.optionalKey(Schema.Array(SubmissionSchema)),
      total_count: Schema.Number.check(Schema.isInt()),
    }),
  ),
})

export const getSubmissionsSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_data: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(SubmissionSchema),
})

export const deleteSubmissionsSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SubmissionSchema),
})

export const getTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      parent_folder_id: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        allow_additional_properties: Schema.Boolean,
        description: Schema.NullOr(Schema.String),
        document_url: Schema.NullOr(Schema.String),
        editable_submissions: Schema.Boolean,
        expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
        expire_after: Schema.Number,
        expire_submissions: Schema.Boolean,
        id: Schema.String,
        locked: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        page_dimensions: Schema.NullOr(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
        ),
        parent_folder_id: Schema.NullOr(Schema.String),
        path: Schema.String,
        permanent_document_url: Schema.NullOr(Schema.String),
        public_submissions: Schema.Boolean,
        public_web_form: Schema.Boolean,
        redirect_url: Schema.NullOr(Schema.String),
        slack_webhook_url: Schema.NullOr(Schema.String),
        template_type: Schema.String,
        webhook_url: Schema.NullOr(Schema.String),
      }),
    ),
  ),
})

export const postTemplatesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'template[document]': Schema.instanceOf(File).annotate({
        jsonSchemaExamples: ['<Uploaded File>'],
      }),
      'template[name]': Schema.String.annotate({ jsonSchemaExamples: ['Test Template'] }),
      'template[parent_folder_id]': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fld_000000000000000001'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        allow_additional_properties: Schema.Boolean,
        description: Schema.NullOr(Schema.String),
        editable_submissions: Schema.Boolean,
        expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
        expire_after: Schema.optionalKey(Schema.Number),
        expire_submissions: Schema.Boolean,
        id: Schema.String,
        locked: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
        path: Schema.optionalKey(Schema.String),
        public_submissions: Schema.Boolean,
        public_web_form: Schema.Boolean,
        redirect_url: Schema.NullOr(Schema.String),
        slack_webhook_url: Schema.NullOr(Schema.String),
        template_type: Schema.String,
        webhook_url: Schema.NullOr(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['page_dimensions'].every((key) => key in input))),
  ),
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allow_additional_properties: Schema.Boolean,
      description: Schema.NullOr(Schema.String),
      document_url: Schema.NullOr(Schema.String),
      editable_submissions: Schema.Boolean,
      expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
      expire_after: Schema.Number,
      expire_submissions: Schema.Boolean,
      id: Schema.String,
      locked: Schema.Boolean,
      name: Schema.NullOr(Schema.String),
      page_dimensions: Schema.NullOr(
        Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
      ),
      parent_folder_id: Schema.NullOr(Schema.String),
      path: Schema.String,
      permanent_document_url: Schema.NullOr(Schema.String),
      public_submissions: Schema.Boolean,
      public_web_form: Schema.Boolean,
      redirect_url: Schema.NullOr(Schema.String),
      slack_webhook_url: Schema.NullOr(Schema.String),
      template_type: Schema.String,
      webhook_url: Schema.NullOr(Schema.String),
    }),
  ),
})

export const putTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      template: Schema.Struct({
        allow_additional_properties: Schema.optionalKey(Schema.Boolean),
        description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        editable_submissions: Schema.optionalKey(Schema.Boolean),
        expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
        expire_after: Schema.optionalKey(Schema.Number),
        expire_submissions: Schema.optionalKey(Schema.Boolean),
        footer_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        header_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        public_submissions: Schema.optionalKey(Schema.Boolean),
        public_web_form: Schema.optionalKey(Schema.Boolean),
        redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        scss: Schema.optionalKey(Schema.NullOr(Schema.String)),
        slack_webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
    }),
  ),
})

export const putTemplatesTemplateIdAddFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            alignment: Schema.optionalKey(Schema.Literals(['left', 'center', 'right'])),
            autoCalculateMaxLength: Schema.optionalKey(Schema.Boolean),
            backgroundColor: Schema.optionalKey(Schema.String),
            backgroundColorFieldName: Schema.optionalKey(Schema.String),
            backgroundColorFieldRequired: Schema.optionalKey(Schema.Boolean),
            barcodeSymbology: Schema.optionalKey(Schema.String),
            bold: Schema.optionalKey(Schema.Boolean),
            characterSpacing: Schema.optionalKey(Schema.Number),
            checkCharacter: Schema.optionalKey(
              Schema.Literals(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;']),
            ),
            checkColor: Schema.optionalKey(Schema.String),
            checkColorFieldName: Schema.optionalKey(Schema.String),
            checkColorFieldRequired: Schema.optionalKey(Schema.Boolean),
            color: Schema.optionalKey(Schema.String),
            colorFieldName: Schema.optionalKey(Schema.String),
            colorFieldRequired: Schema.optionalKey(Schema.Boolean),
            comb: Schema.optionalKey(Schema.Boolean),
            combNumberOfCells: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
            ),
            combValueOffset: Schema.optionalKey(Schema.Number),
            combinedFieldFormat: Schema.optionalKey(Schema.String),
            combinedFieldNames: Schema.optionalKey(Schema.String),
            combinedFieldSeparator: Schema.optionalKey(Schema.String),
            combinedFieldType: Schema.optionalKey(Schema.String),
            condition: Schema.optionalKey(Schema.String),
            currency: Schema.optionalKey(Schema.Boolean),
            dateTimeFormat: Schema.optionalKey(Schema.String),
            decimalPlaces: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
            ),
            default: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            displayType: Schema.optionalKey(
              Schema.Literals(['text', 'check', 'qrcode', 'barcode', 'image', 'shape']),
            ),
            exclusiveMaximum: Schema.optionalKey(Schema.Boolean),
            exclusiveMinimum: Schema.optionalKey(Schema.Boolean),
            falseText: Schema.optionalKey(Schema.String),
            fontSize: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
            height: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
            hidden: Schema.optionalKey(Schema.Boolean),
            id: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
            imageGravity: Schema.optionalKey(
              Schema.Literals([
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
            imageScaleType: Schema.optionalKey(Schema.Literals(['fit', 'fill', 'stretch'])),
            includeTime: Schema.optionalKey(Schema.Boolean),
            integer: Schema.optionalKey(Schema.Boolean),
            invertBooleanCondition: Schema.optionalKey(Schema.Boolean),
            maxLength: Schema.optionalKey(Schema.Number),
            maximum: Schema.optionalKey(Schema.Number),
            metadata: Schema.optionalKey(Schema.String),
            minLength: Schema.optionalKey(Schema.Number),
            minimum: Schema.optionalKey(Schema.Number),
            multiline: Schema.optionalKey(Schema.Boolean),
            multilineLines: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
            ),
            name: Schema.String,
            numberConditionRangeExclusiveMax: Schema.optionalKey(Schema.Boolean),
            numberConditionRangeExclusiveMin: Schema.optionalKey(Schema.Boolean),
            numberConditionRangeMax: Schema.optionalKey(Schema.Number),
            numberConditionRangeMin: Schema.optionalKey(Schema.Number),
            numberConditionType: Schema.optionalKey(
              Schema.Literals(['equals', 'range', 'gte', 'gt', 'lte', 'lt']),
            ),
            opacity: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            optionList: Schema.optionalKey(Schema.String),
            overflow: Schema.optionalKey(Schema.Literals(['shrink_to_fit', 'truncate'])),
            page: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)),
            placeholder: Schema.optionalKey(Schema.String),
            qrcodeColor: Schema.optionalKey(Schema.String),
            qrcodeColorFieldName: Schema.optionalKey(Schema.String),
            qrcodeColorFieldRequired: Schema.optionalKey(Schema.Boolean),
            required: Schema.optionalKey(Schema.Boolean),
            rotation: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(360),
              ),
            ),
            shapeBorderColor: Schema.optionalKey(Schema.String),
            shapeBorderColorFieldName: Schema.optionalKey(Schema.String),
            shapeBorderColorFieldRequired: Schema.optionalKey(Schema.Boolean),
            shapeBorderWidth: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
            ),
            shapeFillColor: Schema.optionalKey(Schema.String),
            shapeFillColorFieldName: Schema.optionalKey(Schema.String),
            shapeFillColorFieldRequired: Schema.optionalKey(Schema.Boolean),
            shapeType: Schema.optionalKey(
              Schema.Literals(['square', 'rectangle', 'circle', 'ellipse']),
            ),
            signatureAllowDraw: Schema.optionalKey(Schema.Boolean),
            signatureAllowType: Schema.optionalKey(Schema.Boolean),
            static: Schema.optionalKey(Schema.Boolean),
            strikethrough: Schema.optionalKey(Schema.Boolean),
            stringConditionType: Schema.optionalKey(
              Schema.Literals(['equals', 'contains', 'starts_with', 'ends_with', 'regex']),
            ),
            title: Schema.optionalKey(Schema.String),
            trueText: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(
              Schema.Literals([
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
            typeface: Schema.optionalKey(Schema.String),
            uppercase: Schema.optionalKey(Schema.Boolean),
            vAlignment: Schema.optionalKey(Schema.Literals(['bottom', 'center', 'top'])),
            width: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
            x: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
            y: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'alignment',
                'autoCalculateMaxLength',
                'backgroundColor',
                'backgroundColorFieldName',
                'backgroundColorFieldRequired',
                'barcodeSymbology',
                'bold',
                'characterSpacing',
                'checkCharacter',
                'checkColor',
                'checkColorFieldName',
                'checkColorFieldRequired',
                'color',
                'colorFieldName',
                'colorFieldRequired',
                'comb',
                'combNumberOfCells',
                'combValueOffset',
                'combinedFieldFormat',
                'combinedFieldNames',
                'combinedFieldSeparator',
                'combinedFieldType',
                'condition',
                'currency',
                'dateTimeFormat',
                'decimalPlaces',
                'default',
                'description',
                'displayType',
                'exclusiveMaximum',
                'exclusiveMinimum',
                'falseText',
                'fontSize',
                'height',
                'hidden',
                'id',
                'imageGravity',
                'imageScaleType',
                'includeTime',
                'integer',
                'invertBooleanCondition',
                'maxLength',
                'maximum',
                'metadata',
                'minLength',
                'minimum',
                'multiline',
                'multilineLines',
                'name',
                'numberConditionRangeExclusiveMax',
                'numberConditionRangeExclusiveMin',
                'numberConditionRangeMax',
                'numberConditionRangeMin',
                'numberConditionType',
                'opacity',
                'optionList',
                'overflow',
                'page',
                'placeholder',
                'qrcodeColor',
                'qrcodeColorFieldName',
                'qrcodeColorFieldRequired',
                'required',
                'rotation',
                'shapeBorderColor',
                'shapeBorderColorFieldName',
                'shapeBorderColorFieldRequired',
                'shapeBorderWidth',
                'shapeFillColor',
                'shapeFillColorFieldName',
                'shapeFillColorFieldRequired',
                'shapeType',
                'signatureAllowDraw',
                'signatureAllowType',
                'static',
                'strikethrough',
                'stringConditionType',
                'title',
                'trueText',
                'type',
                'typeface',
                'uppercase',
                'vAlignment',
                'width',
                'x',
                'y',
              ].includes(key),
            ),
          ),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      new_field_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      status: Schema.Literals(['success', 'error']),
    }),
  ),
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      parent_folder_id: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        { name: 'Copied Template Name', parent_folder_id: 'fld_000000000000000001' },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allow_additional_properties: Schema.Boolean,
      description: Schema.NullOr(Schema.String),
      document_url: Schema.NullOr(Schema.String),
      editable_submissions: Schema.Boolean,
      expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
      expire_after: Schema.Number,
      expire_submissions: Schema.Boolean,
      id: Schema.String,
      locked: Schema.Boolean,
      name: Schema.NullOr(Schema.String),
      page_dimensions: Schema.NullOr(
        Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
      ),
      parent_folder_id: Schema.NullOr(Schema.String),
      path: Schema.String,
      permanent_document_url: Schema.NullOr(Schema.String),
      public_submissions: Schema.Boolean,
      public_web_form: Schema.Boolean,
      redirect_url: Schema.NullOr(Schema.String),
      slack_webhook_url: Schema.NullOr(Schema.String),
      template_type: Schema.String,
      webhook_url: Schema.NullOr(Schema.String),
    }),
  ),
})

export const postTemplatesTemplateIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ parent_folder_id: Schema.String }).annotate({
      jsonSchemaExamples: [{ parent_folder_id: 'fld_000000000000000001' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allow_additional_properties: Schema.Boolean,
      description: Schema.NullOr(Schema.String),
      document_url: Schema.NullOr(Schema.String),
      editable_submissions: Schema.Boolean,
      expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
      expire_after: Schema.Number,
      expire_submissions: Schema.Boolean,
      id: Schema.String,
      locked: Schema.Boolean,
      name: Schema.NullOr(Schema.String),
      page_dimensions: Schema.NullOr(
        Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
      ),
      parent_folder_id: Schema.NullOr(Schema.String),
      path: Schema.String,
      permanent_document_url: Schema.NullOr(Schema.String),
      public_submissions: Schema.Boolean,
      public_web_form: Schema.Boolean,
      redirect_url: Schema.NullOr(Schema.String),
      slack_webhook_url: Schema.NullOr(Schema.String),
      template_type: Schema.String,
      webhook_url: Schema.NullOr(Schema.String),
    }),
  ),
})

export const getTemplatesTemplateIdSchemaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        $schema: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        additionalProperties: Schema.optionalKey(Schema.Boolean),
        definitions: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
        description: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        properties: Schema.optionalKey(Schema.Struct({})),
        required: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        title: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            '$schema',
            'additionalProperties',
            'definitions',
            'description',
            'id',
            'properties',
            'required',
            'title',
            'type',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      created_after: Schema.optionalKey(Schema.String),
      created_before: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      include_data: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.Number,
      next_cursor: Schema.NullOr(Schema.String),
      submissions: Schema.Array(SubmissionSchema),
    }),
  ),
})

export const postTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      css: Schema.optionalKey(Schema.String),
      data: Schema.Struct({}),
      data_requests: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_second_factor_type: Schema.optionalKey(
              Schema.Literals([
                'none',
                'phone_number',
                'totp',
                'mobile_push',
                'security_key',
                'fingerprint',
              ]),
            ),
            auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_type: Schema.Literals([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
            auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            email: Schema.NullOr(Schema.String),
            fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
            metadata: Schema.optionalKey(Schema.Struct({})),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      field_overrides: Schema.optionalKey(Schema.Struct({})),
      html: Schema.optionalKey(Schema.String),
      metadata: Schema.optionalKey(Schema.Struct({})),
      password: Schema.optionalKey(Schema.String),
      test: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [
        {
          data: { first_name: 'John', last_name: 'Smith', phone_number: '+11234567890' },
          expires_in: 300,
          metadata: { bar: 'baz', foo: 123 },
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      errors: Schema.optionalKey(Schema.Array(Schema.String)),
      status: Schema.Literals(['success', 'error']),
      submission: SubmissionSchema,
    }),
  ),
})

export const postTemplatesTemplateIdSubmissionsBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      css: Schema.optionalKey(Schema.String),
      data: Schema.Struct({}),
      data_requests: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_second_factor_type: Schema.optionalKey(
              Schema.Literals([
                'none',
                'phone_number',
                'totp',
                'mobile_push',
                'security_key',
                'fingerprint',
              ]),
            ),
            auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_type: Schema.Literals([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
            auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            email: Schema.NullOr(Schema.String),
            fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
            metadata: Schema.optionalKey(Schema.Struct({})),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      html: Schema.optionalKey(Schema.String),
      metadata: Schema.optionalKey(Schema.Struct({})),
      test: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        errors: Schema.optionalKey(Schema.Array(Schema.String)),
        status: Schema.Literals(['success', 'error']),
        submission: SubmissionSchema,
      }),
    ),
  ),
})

export const getTemplatesTemplateIdFullTrueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allow_additional_properties: Schema.Boolean,
      defaults: Schema.Struct({
        color: Schema.NullOr(Schema.String),
        fontSize: Schema.Number,
        typeface: Schema.String,
      }),
      demo: Schema.Boolean,
      description: Schema.NullOr(Schema.String),
      document_filename: Schema.NullOr(Schema.String),
      document_md5: Schema.NullOr(Schema.String),
      document_parse_error: Schema.Boolean,
      document_processed: Schema.Boolean,
      document_state: Schema.String,
      document_url: Schema.NullOr(Schema.String),
      editable_submissions: Schema.Boolean,
      embed_domains: Schema.NullOr(Schema.Array(Schema.String)),
      encrypt_pdfs: Schema.Boolean,
      encrypt_pdfs_password: Schema.NullOr(Schema.String),
      expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
      expire_after: Schema.Number,
      expire_submissions: Schema.Boolean,
      field_order: Schema.Array(Schema.Array(Schema.Number)),
      fields: Schema.Struct({}),
      first_template: Schema.Boolean,
      footer_html: Schema.NullOr(Schema.String),
      header_html: Schema.NullOr(Schema.String),
      html: Schema.NullOr(Schema.String),
      id: Schema.String,
      locked: Schema.Boolean,
      name: Schema.NullOr(Schema.String),
      page_count: Schema.Number,
      page_dimensions: Schema.NullOr(
        Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
      ),
      parent_folder_id: Schema.NullOr(Schema.String),
      path: Schema.String,
      permanent_document_url: Schema.NullOr(Schema.String),
      public_submissions: Schema.Boolean,
      public_web_form: Schema.Boolean,
      redirect_url: Schema.NullOr(Schema.String),
      scss: Schema.NullOr(Schema.String),
      shared_field_data: Schema.Struct({}),
      slack_webhook_url: Schema.NullOr(Schema.String),
      template_type: Schema.String,
      webhook_url: Schema.NullOr(Schema.String),
    }),
  ),
})

export const postTemplatesDescCachedUploadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      template: Schema.Struct({
        allow_additional_properties: Schema.optionalKey(Schema.Boolean),
        description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        document: Schema.optionalKey(
          Schema.Struct({
            id: Schema.String,
            metadata: Schema.Struct({
              filename: Schema.String,
              mime_type: Schema.Literal('application/pdf'),
              size: Schema.Number.check(Schema.isInt()),
            }),
            storage: Schema.Literal('cache'),
          }),
        ),
        editable_submissions: Schema.optionalKey(Schema.Boolean),
        expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
        expire_after: Schema.optionalKey(Schema.Number),
        expire_submissions: Schema.optionalKey(Schema.Boolean),
        footer_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        header_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        name: Schema.NullOr(Schema.String),
        public_submissions: Schema.optionalKey(Schema.Boolean),
        public_web_form: Schema.optionalKey(Schema.Boolean),
        redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        scss: Schema.optionalKey(Schema.NullOr(Schema.String)),
        slack_webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        template_type: Schema.optionalKey(Schema.Literals(['pdf', 'html'])),
        webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        allow_additional_properties: Schema.Boolean,
        description: Schema.NullOr(Schema.String),
        editable_submissions: Schema.Boolean,
        expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
        expire_after: Schema.optionalKey(Schema.Number),
        expire_submissions: Schema.Boolean,
        id: Schema.String,
        locked: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
        path: Schema.optionalKey(Schema.String),
        public_submissions: Schema.Boolean,
        public_web_form: Schema.Boolean,
        redirect_url: Schema.NullOr(Schema.String),
        slack_webhook_url: Schema.NullOr(Schema.String),
        template_type: Schema.String,
        webhook_url: Schema.NullOr(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['page_dimensions'].every((key) => key in input))),
  ),
})

export const postTemplatesDescHtmlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      template: Schema.Struct({
        allow_additional_properties: Schema.optionalKey(Schema.Boolean),
        description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        editable_submissions: Schema.optionalKey(Schema.Boolean),
        expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
        expire_after: Schema.optionalKey(Schema.Number),
        expire_submissions: Schema.optionalKey(Schema.Boolean),
        footer_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        header_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        name: Schema.NullOr(Schema.String),
        public_submissions: Schema.optionalKey(Schema.Boolean),
        public_web_form: Schema.optionalKey(Schema.Boolean),
        redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        scss: Schema.optionalKey(Schema.NullOr(Schema.String)),
        slack_webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        template_type: Schema.optionalKey(Schema.Literals(['pdf', 'html'])),
        webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        allow_additional_properties: Schema.Boolean,
        description: Schema.NullOr(Schema.String),
        editable_submissions: Schema.Boolean,
        expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
        expire_after: Schema.optionalKey(Schema.Number),
        expire_submissions: Schema.Boolean,
        id: Schema.String,
        locked: Schema.Boolean,
        name: Schema.NullOr(Schema.String),
        parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
        path: Schema.optionalKey(Schema.String),
        public_submissions: Schema.Boolean,
        public_web_form: Schema.Boolean,
        redirect_url: Schema.NullOr(Schema.String),
        slack_webhook_url: Schema.NullOr(Schema.String),
        template_type: Schema.String,
        webhook_url: Schema.NullOr(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['page_dimensions'].every((key) => key in input))),
  ),
})

export const getUploadsPresignHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        fields: Schema.StructWithRest(
          Schema.Struct({
            key: Schema.String,
            policy: Schema.String,
            'x-amz-algorithm': Schema.String,
            'x-amz-credential': Schema.String,
            'x-amz-date': Schema.String,
            'x-amz-signature': Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'key',
                'policy',
                'x-amz-algorithm',
                'x-amz-credential',
                'x-amz-date',
                'x-amz-signature',
              ].includes(key),
            ),
          ),
        ),
        headers: Schema.Struct({}),
        method: Schema.optionalKey(Schema.Literal('post')),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['fields', 'headers', 'method', 'url'].includes(key)),
      ),
    ),
  ),
})
