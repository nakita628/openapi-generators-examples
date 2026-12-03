import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthenticationErrorSchema = type({ error: 'string', 'status?': "'error'" })

export type AuthenticationError = typeof AuthenticationErrorSchema.infer

export const CombinedSubmissionActionSchema = type({
  action_category: "'notification' | 'file_upload'",
  action_type: "'webhook' | 'slack_webhook' | 'email' | 'aws_s3_upload'",
  id: 'string',
  integration_id: 'string | null',
  result_data: type({}),
  state: "'pending' | 'processed' | 'failed' | 'error'",
})

export type CombinedSubmissionAction = typeof CombinedSubmissionActionSchema.infer

export const ErrorSchema = type({ error: 'string', status: "'error'" })

export type Error = typeof ErrorSchema.infer

export const InvalidRequestSchema = type({ errors: 'string[]', status: "'error'" })

export type InvalidRequest = typeof InvalidRequestSchema.infer

export const SubmissionActionSchema = type({
  action_category: "'notification' | 'file_upload'",
  action_type: "'webhook' | 'slack_webhook' | 'email' | 'aws_s3_upload'",
  id: 'string',
  integration_id: 'string | null',
  result_data: type({}),
  state: "'pending' | 'processed' | 'failed' | 'error'",
})

export type SubmissionAction = typeof SubmissionActionSchema.infer

export const SubmissionDataRequestSchema = type({
  'auth_phone_number_hash?': 'string | null',
  'auth_provider?': 'string | null',
  'auth_second_factor_type?':
    "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
  'auth_session_id_hash?': 'string | null',
  'auth_session_started_at?': 'string | null',
  'auth_type?': "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
  'auth_user_id_hash?': 'string | null',
  'auth_username_hash?': 'string | null',
  'completed_at?': 'string | null',
  email: 'string | null',
  fields: 'string[] | null',
  id: 'string',
  'ip_address?': 'string | null',
  metadata: type({}),
  name: 'string | null',
  order: 'number.integer',
  sort_order: 'number.integer',
  state: "'pending' | 'completed'",
  'submission_id?': 'string',
  'user_agent?': 'string | null',
  'viewed_at?': 'string | null',
})

export type SubmissionDataRequest = typeof SubmissionDataRequestSchema.infer

export const SubmissionSchema = type({
  'actions?': type(SubmissionActionSchema).array(),
  'batch_id?': 'string | null',
  'data?': type(type({})).or('null'),
  'data_requests?': type(SubmissionDataRequestSchema).array(),
  'download_url?': 'string | null',
  'editable?': 'boolean | null',
  expired: 'boolean',
  'expires_at?': 'string | null',
  id: 'string',
  'metadata?': type({}),
  'pdf_hash?': 'string | null',
  'permanent_download_url?': 'string | null',
  'processed_at?': 'string | null',
  'referrer?': 'string | null',
  'source?': 'string | null',
  state:
    "'pending' | 'processed' | 'invalid_data' | 'error' | 'image_download_failed' | 'image_processing_failed' | 'waiting_for_data_requests' | 'syntax_error' | 'account_suspended' | 'license_revoked' | 'accidental'",
  'template_id?': 'string',
  test: 'boolean',
  'truncated_text?': type({}),
})

export type Submission = typeof SubmissionSchema.infer

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}

export const getAuthenticationHandler = defineHandler({
  response: { '~standard': type({ status: "'success'" })['~standard'] },
})

export const getCombinedSubmissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
      }),
    ).array()['~standard'],
  },
})

export const postCombinedSubmissionsHandler = defineHandler({
  json: {
    '~standard': type({
      'expires_in?': 'number.integer',
      'metadata?': type({}),
      'password?': 'string',
      submission_ids: 'string[]',
      'test?': 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type({
      combined_submission: type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
      }),
      'errors?': 'string[]',
      status: "'success' | 'error'",
    })['~standard'],
  },
})

export const getCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: { '~standard': type({ combined_submission_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'actions?': type(CombinedSubmissionActionSchema).array(),
      'download_url?': 'string | null',
      'error_message?': 'string | null',
      expired: 'boolean',
      'expires_at?': 'string | null',
      'expires_in?': 'number.integer | null',
      id: 'string',
      'metadata?': type({}),
      'password?': 'string | null',
      'pdf_hash?': 'string | null',
      source_pdfs: type(
        type(
          type({
            id: 'string',
            type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
            '+': 'reject',
          }),
        ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
      ).array(),
      state: "'pending' | 'processed' | 'error'",
      submission_ids: 'string[]',
    })['~standard'],
  },
})

export const deleteCombinedSubmissionsCombinedSubmissionIdHandler = defineHandler({
  param: { '~standard': type({ combined_submission_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'actions?': type(CombinedSubmissionActionSchema).array(),
      'download_url?': 'string | null',
      'error_message?': 'string | null',
      expired: 'boolean',
      'expires_at?': 'string | null',
      'expires_in?': 'number.integer | null',
      id: 'string',
      'metadata?': type({}),
      'password?': 'string | null',
      'pdf_hash?': 'string | null',
      source_pdfs: type(
        type(
          type({
            id: 'string',
            type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
            '+': 'reject',
          }),
        ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
      ).array(),
      state: "'pending' | 'processed' | 'error'",
      submission_ids: 'string[]',
    })['~standard'],
  },
})

export const postCombinedSubmissionsV2Handler = defineHandler({
  json: {
    '~standard': type({
      'delete_custom_files?': 'boolean',
      'expires_in?': 'number.integer',
      'metadata?': type({}),
      'password?': 'string',
      source_pdfs: type(
        type(
          type({
            id: 'string',
            type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
            '+': 'reject',
          }),
        ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
      ).array(),
      'test?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      combined_submission: type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
      }),
      'errors?': 'string[]',
      status: "'success' | 'error'",
    })['~standard'],
  },
})

export const postCustomFilesHandler = defineHandler({
  json: {
    '~standard': type({
      cache_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      custom_file: type({ id: 'string', url: 'string', '+': 'reject' }),
      'errors?': 'string[]',
      status: "'success' | 'error'",
    })['~standard'],
  },
})

export const getDataRequestsDataRequestIdHandler = defineHandler({
  param: { '~standard': type({ data_request_id: 'string' })['~standard'] },
  response: { '~standard': SubmissionDataRequestSchema['~standard'] },
})

export const putDataRequestsDataRequestIdHandler = defineHandler({
  param: { '~standard': type({ data_request_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'auth_phone_number_hash?': 'string | null',
      'auth_provider?': 'string | null',
      'auth_second_factor_type?':
        "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
      'auth_session_id_hash?': 'string | null',
      'auth_session_started_at?': 'string | null',
      'auth_type?':
        "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
      'auth_user_id_hash?': 'string | null',
      'auth_username_hash?': 'string | null',
      'email?': 'string | null',
      'fields?': 'string[]',
      'metadata?': type({}),
      'name?': 'string | null',
      'order?': 'number.integer',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data_request: SubmissionDataRequestSchema,
      'errors?': 'string[]',
      status: "'success' | 'error'",
    })['~standard'],
  },
})

export const postDataRequestsDataRequestIdTokensHandler = defineHandler({
  param: { '~standard': type({ data_request_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'errors?': 'string[]',
      status: "'success' | 'error'",
      token: type({
        data_request_url: 'string',
        expires_at: 'string',
        id: 'string',
        secret: 'string',
      }),
    })['~standard'],
  },
})

export const getFoldersIndexHandler = defineHandler({
  query: { '~standard': type({ 'parent_folder_id?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const postFoldersIndexHandler = defineHandler({
  json: {
    '~standard': type({ folder: type({ name: 'string', 'parent_folder_id?': 'string' }) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
    })['~standard'],
  },
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
    })['~standard'],
  },
})

export const postFoldersFolderIdMoveHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  json: { '~standard': type({ 'parent_folder_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': 'string',
      'name?': 'string',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
    })['~standard'],
  },
})

export const postFoldersFolderIdRenameHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  json: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getSubmissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'created_after?': 'string',
      'created_before?': 'string',
      'type?': 'string',
      'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      limit: 'number',
      next_cursor: 'string | null',
      submissions: type(SubmissionSchema).array(),
    })['~standard'],
  },
})

export const postSubmissionsBatchesHandler = defineHandler({
  json: {
    '~standard': type({
      'metadata?': type({}),
      submissions: type(
        type({
          'css?': 'string',
          data: type({}),
          'html?': 'string',
          'metadata?': type({}),
          template_id: 'string | null',
          'test?': 'boolean',
        }),
      ).array(),
      'template_id?': 'string | null',
      'test?': 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'error?': 'string',
      'errors?': 'string[]',
      status: "'success' | 'error'",
      submission_batch: type({
        completion_percentage: 'number.integer',
        error_count: 'number.integer',
        id: 'string',
        metadata: type({}),
        pending_count: 'number.integer',
        processed_at: 'string | null',
        state: "'pending' | 'processed' | 'error'",
        'submissions?': type(SubmissionSchema).array(),
        total_count: 'number.integer',
      }),
      submissions: type(
        type({
          'errors?': 'string[]',
          status: "'success' | 'error' | 'valid_but_not_saved'",
          'submission?': SubmissionSchema,
        }),
      ).array(),
    })['~standard'],
  },
})

export const getSubmissionsBatchesSubmissionBatchIdHandler = defineHandler({
  param: { '~standard': type({ submission_batch_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_submissions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      completion_percentage: 'number.integer',
      error_count: 'number.integer',
      id: 'string',
      metadata: type({}),
      pending_count: 'number.integer',
      processed_at: 'string | null',
      state: "'pending' | 'processed' | 'error'",
      'submissions?': type(SubmissionSchema).array(),
      total_count: 'number.integer',
    })['~standard'],
  },
})

export const getSubmissionsSubmissionIdHandler = defineHandler({
  param: { '~standard': type({ submission_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SubmissionSchema['~standard'] },
})

export const deleteSubmissionsSubmissionIdHandler = defineHandler({
  param: { '~standard': type({ submission_id: 'string' })['~standard'] },
  response: { '~standard': SubmissionSchema['~standard'] },
})

export const getTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'parent_folder_id?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        allow_additional_properties: 'boolean',
        description: 'string | null',
        document_url: 'string | null',
        editable_submissions: 'boolean',
        expiration_interval: "'minutes' | 'hours' | 'days'",
        expire_after: 'number',
        expire_submissions: 'boolean',
        id: 'string',
        locked: 'boolean',
        name: 'string | null',
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
        parent_folder_id: 'string | null',
        path: 'string',
        permanent_document_url: 'string | null',
        public_submissions: 'boolean',
        public_web_form: 'boolean',
        redirect_url: 'string | null',
        slack_webhook_url: 'string | null',
        template_type: 'string',
        webhook_url: 'string | null',
      }),
    ).array()['~standard'],
  },
})

export const postTemplatesHandler = defineHandler({
  form: {
    '~standard': type({
      'template[document]': 'File',
      'template[name]': 'string',
      'template[parent_folder_id]?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      allow_additional_properties: 'boolean',
      description: 'string | null',
      editable_submissions: 'boolean',
      'expiration_interval?': "'minutes' | 'hours' | 'days'",
      'expire_after?': 'number',
      expire_submissions: 'boolean',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
      page_dimensions: 'unknown',
    })['~standard'],
  },
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      allow_additional_properties: 'boolean',
      description: 'string | null',
      document_url: 'string | null',
      editable_submissions: 'boolean',
      expiration_interval: "'minutes' | 'hours' | 'days'",
      expire_after: 'number',
      expire_submissions: 'boolean',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
      parent_folder_id: 'string | null',
      path: 'string',
      permanent_document_url: 'string | null',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
    })['~standard'],
  },
})

export const putTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      template: type({
        'allow_additional_properties?': 'boolean',
        'description?': 'string | null',
        'editable_submissions?': 'boolean',
        'expiration_interval?': "'minutes' | 'hours' | 'days'",
        'expire_after?': 'number',
        'expire_submissions?': 'boolean',
        'footer_html?': 'string | null',
        'header_html?': 'string | null',
        'html?': 'string | null',
        'name?': 'string | null',
        'public_submissions?': 'boolean',
        'public_web_form?': 'boolean',
        'redirect_url?': 'string | null',
        'scss?': 'string | null',
        'slack_webhook_url?': 'string | null',
        'webhook_url?': 'string | null',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'errors?': 'string[]', status: "'success' | 'error'" })['~standard'],
  },
})

export const putTemplatesTemplateIdAddFieldsHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      fields: type(
        type({
          'alignment?': "'left' | 'center' | 'right'",
          'autoCalculateMaxLength?': 'boolean',
          'backgroundColor?': 'string',
          'backgroundColorFieldName?': 'string',
          'backgroundColorFieldRequired?': 'boolean',
          'barcodeSymbology?': 'string',
          'bold?': 'boolean',
          'characterSpacing?': 'number',
          'checkCharacter?': "'&#10003;' | '&#10004;' | '&#10006;' | '&#10007;' | '&#10008;'",
          'checkColor?': 'string',
          'checkColorFieldName?': 'string',
          'checkColorFieldRequired?': 'boolean',
          'color?': 'string',
          'colorFieldName?': 'string',
          'colorFieldRequired?': 'boolean',
          'comb?': 'boolean',
          'combNumberOfCells?': 'number >= 0',
          'combValueOffset?': 'number',
          'combinedFieldFormat?': 'string',
          'combinedFieldNames?': 'string',
          'combinedFieldSeparator?': 'string',
          'combinedFieldType?': 'string',
          'condition?': 'string',
          'currency?': 'boolean',
          'dateTimeFormat?': 'string',
          'decimalPlaces?': 'number >= 0',
          'default?': 'string',
          'description?': 'string',
          'displayType?': "'text' | 'check' | 'qrcode' | 'barcode' | 'image' | 'shape'",
          'exclusiveMaximum?': 'boolean',
          'exclusiveMinimum?': 'boolean',
          'falseText?': 'string',
          'fontSize?': 'number >= 0',
          'height?': 'number >= 0',
          'hidden?': 'boolean',
          'id?': 'number >= 0',
          'imageGravity?':
            "'NorthWest' | 'North' | 'NorthEast' | 'West' | 'Center' | 'East' | 'SouthWest' | 'South' | 'SouthEast'",
          'imageScaleType?': "'fit' | 'fill' | 'stretch'",
          'includeTime?': 'boolean',
          'integer?': 'boolean',
          'invertBooleanCondition?': 'boolean',
          'maxLength?': 'number',
          'maximum?': 'number',
          'metadata?': 'string',
          'minLength?': 'number',
          'minimum?': 'number',
          'multiline?': 'boolean',
          'multilineLines?': 'number >= 0',
          name: 'string',
          'numberConditionRangeExclusiveMax?': 'boolean',
          'numberConditionRangeExclusiveMin?': 'boolean',
          'numberConditionRangeMax?': 'number',
          'numberConditionRangeMin?': 'number',
          'numberConditionType?': "'equals' | 'range' | 'gte' | 'gt' | 'lte' | 'lt'",
          'opacity?': 'number >= 0 & number <= 1',
          'optionList?': 'string',
          'overflow?': "'shrink_to_fit' | 'truncate'",
          page: 'number >= 1',
          'placeholder?': 'string',
          'qrcodeColor?': 'string',
          'qrcodeColorFieldName?': 'string',
          'qrcodeColorFieldRequired?': 'boolean',
          'required?': 'boolean',
          'rotation?': 'number >= 0 & number <= 360',
          'shapeBorderColor?': 'string',
          'shapeBorderColorFieldName?': 'string',
          'shapeBorderColorFieldRequired?': 'boolean',
          'shapeBorderWidth?': 'number >= 0',
          'shapeFillColor?': 'string',
          'shapeFillColorFieldName?': 'string',
          'shapeFillColorFieldRequired?': 'boolean',
          'shapeType?': "'square' | 'rectangle' | 'circle' | 'ellipse'",
          'signatureAllowDraw?': 'boolean',
          'signatureAllowType?': 'boolean',
          'static?': 'boolean',
          'strikethrough?': 'boolean',
          'stringConditionType?': "'equals' | 'contains' | 'starts_with' | 'ends_with' | 'regex'",
          'title?': 'string',
          'trueText?': 'string',
          'type?':
            "'string' | 'number' | 'boolean' | 'date' | 'address' | 'country' | 'email' | 'url' | 'image' | 'signature' | 'barcode' | 'combined'",
          'typeface?': 'string',
          'uppercase?': 'boolean',
          'vAlignment?': "'bottom' | 'center' | 'top'",
          'width?': 'number >= 0',
          'x?': 'number >= 0',
          'y?': 'number >= 0',
          '+': 'reject',
        }),
      ).array(),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'errors?': 'string[]',
      'new_field_ids?': 'number.integer[]',
      status: "'success' | 'error'",
    })['~standard'],
  },
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: { '~standard': type({ 'name?': 'string', parent_folder_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      allow_additional_properties: 'boolean',
      description: 'string | null',
      document_url: 'string | null',
      editable_submissions: 'boolean',
      expiration_interval: "'minutes' | 'hours' | 'days'",
      expire_after: 'number',
      expire_submissions: 'boolean',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
      parent_folder_id: 'string | null',
      path: 'string',
      permanent_document_url: 'string | null',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
    })['~standard'],
  },
})

export const postTemplatesTemplateIdMoveHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: { '~standard': type({ parent_folder_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      allow_additional_properties: 'boolean',
      description: 'string | null',
      document_url: 'string | null',
      editable_submissions: 'boolean',
      expiration_interval: "'minutes' | 'hours' | 'days'",
      expire_after: 'number',
      expire_submissions: 'boolean',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
      parent_folder_id: 'string | null',
      path: 'string',
      permanent_document_url: 'string | null',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
    })['~standard'],
  },
})

export const getTemplatesTemplateIdSchemaHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '$schema?': 'string.url',
      'additionalProperties?': 'boolean',
      'definitions?': type({}),
      'description?': 'string',
      'id?': 'string',
      'properties?': type({}),
      'required?': 'unknown[]',
      'title?': 'string',
      'type?': 'string',
      '+': 'reject',
    })['~standard'],
  },
})

export const getTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'created_after?': 'string',
      'created_before?': 'string',
      'type?': 'string',
      'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      limit: 'number',
      next_cursor: 'string | null',
      submissions: type(SubmissionSchema).array(),
    })['~standard'],
  },
})

export const postTemplatesTemplateIdSubmissionsHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'css?': 'string',
      data: type({}),
      'data_requests?': type(
        type({
          'auth_phone_number_hash?': 'string | null',
          'auth_provider?': 'string | null',
          'auth_second_factor_type?':
            "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
          'auth_session_id_hash?': 'string | null',
          'auth_session_started_at?': 'string | null',
          auth_type:
            "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
          'auth_user_id_hash?': 'string | null',
          'auth_username_hash?': 'string | null',
          email: 'string | null',
          'fields?': 'string[] | null',
          'metadata?': type({}),
          'name?': 'string | null',
          'order?': 'number.integer',
        }),
      ).array(),
      'expires_in?': 'number.integer',
      'field_overrides?': type({}),
      'html?': 'string',
      'metadata?': type({}),
      'password?': 'string',
      'test?': 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'errors?': 'string[]',
      status: "'success' | 'error'",
      submission: SubmissionSchema,
    })['~standard'],
  },
})

export const postTemplatesTemplateIdSubmissionsBatchHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'css?': 'string',
      data: type({}),
      'data_requests?': type(
        type({
          'auth_phone_number_hash?': 'string | null',
          'auth_provider?': 'string | null',
          'auth_second_factor_type?':
            "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
          'auth_session_id_hash?': 'string | null',
          'auth_session_started_at?': 'string | null',
          auth_type:
            "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
          'auth_user_id_hash?': 'string | null',
          'auth_username_hash?': 'string | null',
          email: 'string | null',
          'fields?': 'string[] | null',
          'metadata?': type({}),
          'name?': 'string | null',
          'order?': 'number.integer',
        }),
      ).array(),
      'html?': 'string',
      'metadata?': type({}),
      'test?': 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ 'errors?': 'string[]', status: "'success' | 'error'", submission: SubmissionSchema }),
    ).array()['~standard'],
  },
})

export const getTemplatesTemplateIdFullTrueHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      allow_additional_properties: 'boolean',
      defaults: type({ color: 'string | null', fontSize: 'number', typeface: 'string' }),
      demo: 'boolean',
      description: 'string | null',
      document_filename: 'string | null',
      document_md5: 'string | null',
      document_parse_error: 'boolean',
      document_processed: 'boolean',
      document_state: 'string',
      document_url: 'string | null',
      editable_submissions: 'boolean',
      embed_domains: 'string[] | null',
      encrypt_pdfs: 'boolean',
      encrypt_pdfs_password: 'string | null',
      expiration_interval: "'minutes' | 'hours' | 'days'",
      expire_after: 'number',
      expire_submissions: 'boolean',
      field_order: 'number[][]',
      fields: type({}),
      first_template: 'boolean',
      footer_html: 'string | null',
      header_html: 'string | null',
      html: 'string | null',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      page_count: 'number',
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
      parent_folder_id: 'string | null',
      path: 'string',
      permanent_document_url: 'string | null',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      scss: 'string | null',
      shared_field_data: type({}),
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
    })['~standard'],
  },
})

export const postTemplatesDescCachedUploadHandler = defineHandler({
  json: {
    '~standard': type({
      template: type({
        'allow_additional_properties?': 'boolean',
        'description?': 'string | null',
        'document?': type({
          id: 'string',
          metadata: type({
            filename: 'string',
            mime_type: "'application/pdf'",
            size: 'number.integer',
          }),
          storage: "'cache'",
        }),
        'editable_submissions?': 'boolean',
        'expiration_interval?': "'minutes' | 'hours' | 'days'",
        'expire_after?': 'number',
        'expire_submissions?': 'boolean',
        'footer_html?': 'string | null',
        'header_html?': 'string | null',
        'html?': 'string | null',
        name: 'string | null',
        'public_submissions?': 'boolean',
        'public_web_form?': 'boolean',
        'redirect_url?': 'string | null',
        'scss?': 'string | null',
        'slack_webhook_url?': 'string | null',
        'template_type?': "'pdf' | 'html'",
        'webhook_url?': 'string | null',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      allow_additional_properties: 'boolean',
      description: 'string | null',
      editable_submissions: 'boolean',
      'expiration_interval?': "'minutes' | 'hours' | 'days'",
      'expire_after?': 'number',
      expire_submissions: 'boolean',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
      page_dimensions: 'unknown',
    })['~standard'],
  },
})

export const postTemplatesDescHtmlHandler = defineHandler({
  json: {
    '~standard': type({
      template: type({
        'allow_additional_properties?': 'boolean',
        'description?': 'string | null',
        'editable_submissions?': 'boolean',
        'expiration_interval?': "'minutes' | 'hours' | 'days'",
        'expire_after?': 'number',
        'expire_submissions?': 'boolean',
        'footer_html?': 'string | null',
        'header_html?': 'string | null',
        'html?': 'string | null',
        name: 'string | null',
        'public_submissions?': 'boolean',
        'public_web_form?': 'boolean',
        'redirect_url?': 'string | null',
        'scss?': 'string | null',
        'slack_webhook_url?': 'string | null',
        'template_type?': "'pdf' | 'html'",
        'webhook_url?': 'string | null',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      allow_additional_properties: 'boolean',
      description: 'string | null',
      editable_submissions: 'boolean',
      'expiration_interval?': "'minutes' | 'hours' | 'days'",
      'expire_after?': 'number',
      expire_submissions: 'boolean',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
      page_dimensions: 'unknown',
    })['~standard'],
  },
})

export const getUploadsPresignHandler = defineHandler({
  response: {
    '~standard': type({
      fields: type({
        key: 'string',
        policy: 'string',
        'x-amz-algorithm': 'string',
        'x-amz-credential': 'string',
        'x-amz-date': 'string',
        'x-amz-signature': 'string',
        '+': 'reject',
      }),
      headers: type({}),
      'method?': "'post'",
      url: 'string',
      '+': 'reject',
    })['~standard'],
  },
})
