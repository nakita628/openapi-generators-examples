import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AuthenticationErrorSchema, ErrorSchema, SubmissionSchema } from '../components'

export const submissionsHandler = new Hono()
  .get(
    '/submissions',
    describeRoute({
      operationId: 'listSubmissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    limit: 3,
                    next_cursor: 'sub_list_000003',
                    submissions: [
                      {
                        actions: [],
                        batch_id: null,
                        data: {
                          first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                          last_name: 'Smith',
                          phone_number: '+11234567890',
                        },
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: '2020-10-27T13:00:00Z',
                        id: 'sub_list_000001',
                        json_schema_errors: [],
                        metadata: { qux: 'abc', user_id: 42 },
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_list_000001/download',
                        processed_at: '2020-05-14T02:00:00Z',
                        referrer: null,
                        source: 'api',
                        state: 'processed',
                        template_id: 'tpl_000000000000000001',
                        test: true,
                        truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                      },
                      {
                        actions: [],
                        batch_id: null,
                        data: {
                          first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                          last_name: 'Smith',
                          phone_number: '+11234567890',
                        },
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: '2020-10-27T13:00:00Z',
                        id: 'sub_list_000002',
                        json_schema_errors: [],
                        metadata: { qux: 'abc', user_id: 42 },
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_list_000002/download',
                        processed_at: '2020-05-14T02:00:00Z',
                        referrer: null,
                        source: 'api',
                        state: 'processed',
                        template_id: 'tpl_000000000000000001',
                        test: true,
                        truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                      },
                      {
                        actions: [],
                        batch_id: null,
                        data: {
                          first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                          last_name: 'Smith',
                          phone_number: '+11234567890',
                        },
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: '2020-10-27T13:00:00Z',
                        id: 'sub_list_000003',
                        json_schema_errors: [],
                        metadata: { qux: 'abc', user_id: 42 },
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_list_000003/download',
                        processed_at: '2020-05-14T02:00:00Z',
                        referrer: null,
                        source: 'api',
                        state: 'processed',
                        template_id: 'tpl_000000000000000001',
                        test: true,
                        truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    limit: Schema.Number,
                    next_cursor: Schema.NullOr(Schema.String),
                    submissions: Schema.Array(SubmissionSchema),
                  }),
                ),
              ),
            },
          },
          description: 'listing submissions',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: "Invalid submission type: 'foo'", status: 'error' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'invalid type',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'List all submissions',
      tags: ['PDF'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/submissions/batches',
    describeRoute({
      operationId: 'batchGeneratePdfs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    status: 'error',
                    submission_batch: {
                      completion_percentage: 100,
                      error_count: 1,
                      id: 'sbb_000000000000000001',
                      metadata: { job_id: 54321 },
                      pending_count: 0,
                      processed_at: null,
                      state: 'error',
                      total_count: 2,
                    },
                    submissions: [
                      { status: 'valid_but_not_saved' },
                      {
                        errors: [
                          "Your submission data did not contain a required property of 'first_name'",
                        ],
                        status: 'error',
                        submission: {
                          actions: [],
                          batch_id: 'sbb_000000000000000001',
                          data_requests: [],
                          download_url: null,
                          editable: null,
                          expired: false,
                          expires_at: null,
                          id: 'sub_000000000000000001',
                          json_schema_errors: [
                            "Your submission data did not contain a required property of 'first_name'",
                          ],
                          metadata: { submission_number: 2 },
                          password: null,
                          pdf_hash: null,
                          permanent_download_url: null,
                          processed_at: null,
                          state: 'invalid_data',
                          template_id: 'tpl_000000000000000001',
                          test: true,
                          truncated_text: {},
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'some PDFs with invalid data',
        },
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    status: 'success',
                    submission_batch: {
                      completion_percentage: 0,
                      error_count: 0,
                      id: 'sbb_000000000000000001',
                      metadata: { job_id: 54321 },
                      pending_count: 2,
                      processed_at: null,
                      state: 'pending',
                      total_count: 2,
                    },
                    submissions: [
                      {
                        status: 'success',
                        submission: {
                          actions: [],
                          batch_id: 'sbb_000000000000000001',
                          data_requests: [],
                          download_url: null,
                          editable: null,
                          expired: false,
                          expires_at: null,
                          id: 'sub_000000000000000001',
                          json_schema_errors: [],
                          metadata: { submission_number: 1 },
                          password: null,
                          pdf_hash: null,
                          permanent_download_url: null,
                          processed_at: null,
                          state: 'pending',
                          template_id: 'tpl_000000000000000001',
                          test: false,
                          truncated_text: {},
                        },
                      },
                      {
                        status: 'success',
                        submission: {
                          actions: [],
                          batch_id: 'sbb_000000000000000001',
                          data_requests: [],
                          download_url: null,
                          editable: null,
                          expired: false,
                          expires_at: null,
                          id: 'sub_000000000000000002',
                          json_schema_errors: [],
                          metadata: { submission_number: 2 },
                          password: null,
                          pdf_hash: null,
                          permanent_download_url: null,
                          processed_at: null,
                          state: 'pending',
                          template_id: 'tpl_000000000000000001',
                          test: true,
                          truncated_text: {},
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'submissions created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error:
                      'There was a problem with the JSON you submitted: unexpected character at line 1, column 25 in \'{ "first_name": "John", last_name: "Smith" }',
                    status: 'error',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'invalid JSON',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Generates multiple PDFs',
      tags: ['PDF'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/batches/:submission_batch_id',
    describeRoute({
      operationId: 'getSubmissionBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    completion_percentage: 100,
                    error_count: 2,
                    id: 'sbb_000000000000000001',
                    metadata: { qux: 'abc' },
                    pending_count: 0,
                    processed_at: null,
                    state: 'error',
                    submissions: [
                      {
                        actions: [],
                        batch_id: 'sbb_000000000000000001',
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: null,
                        id: 'sub_000000000000000001',
                        json_schema_errors: [],
                        metadata: {},
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_000000000000000001/download',
                        processed_at: null,
                        state: 'processed',
                        template_id: 'tpl_000000000000000001',
                        test: false,
                        truncated_text: {},
                      },
                      {
                        actions: [],
                        batch_id: 'sbb_000000000000000001',
                        data_requests: [],
                        download_url: 'https://example.com/submissions/submission.pdf',
                        editable: false,
                        expired: false,
                        expires_at: null,
                        id: 'sub_000000000000000002',
                        json_schema_errors: [],
                        metadata: {},
                        password: null,
                        pdf_hash:
                          'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                        permanent_download_url:
                          'http://app.docspring.local/submissions/sub_000000000000000002/download',
                        processed_at: null,
                        state: 'processed',
                        template_id: 'tpl_000000000000000001',
                        test: false,
                        truncated_text: {},
                      },
                    ],
                    total_count: 10,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'processed submission batch found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: 'Submission batch not found.', status: 'error' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'submission batch not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of a submission batch job',
      tags: ['PDF'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ submission_batch_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/:submission_id',
    describeRoute({
      operationId: 'getSubmission',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    actions: [
                      {
                        action_category: 'file_upload',
                        action_type: 'aws_s3_upload',
                        id: 'sba_000000000000000001',
                        integration_id: 'aci_000000000000000001',
                        result_data: {
                          s3_bucket: 'docspring-custom-s3-test',
                          s3_key: 'templates/tpl_eGc5CmFbPnCCmerqsx/sub_gzYpKDYFqEHxzca4kK.pdf',
                          s3_region: 'us-east-1',
                          s3_url:
                            'https://docspring-custom-s3-test.s3.amazonaws.com/templates/tpl_eGc5CmFbPnCCmerqsx/sub_gzYpKDYFqEHxzca4kK.pdf',
                        },
                        state: 'processed',
                      },
                    ],
                    batch_id: null,
                    data: {
                      first_name: 'John C. D. Rom Laserdisk F. Scott Fitzgerald',
                      last_name: 'Smith',
                      phone_number: '+11234567890',
                    },
                    data_requests: [],
                    download_url: 'https://example.com/submissions/submission.pdf',
                    editable: false,
                    expired: false,
                    expires_at: '2018-10-27T13:00:00Z',
                    id: 'sub_000000000000000001',
                    json_schema_errors: [],
                    metadata: { qux: 'abc', user_id: 42 },
                    password: null,
                    pdf_hash: 'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                    permanent_download_url:
                      'http://app.docspring.local/submissions/sub_000000000000000001/download',
                    processed_at: '2020-05-14T02:00:00Z',
                    referrer: null,
                    source: 'api',
                    state: 'processed',
                    template_id: 'tpl_000000000000000001',
                    test: true,
                    truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubmissionSchema)),
            },
          },
          description: 'processed submission found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized', status: 'error' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: 'Submission not found.', status: 'error' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'submission not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of a PDF',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/submissions/:submission_id',
    describeRoute({
      operationId: 'expireSubmission',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    actions: [
                      {
                        action_category: 'file_upload',
                        action_type: 'aws_s3_upload',
                        id: 'sba_000000000000000001',
                        integration_id: 'aci_000000000000000001',
                        result_data: {
                          s3_bucket: 'docspring-custom-s3-test',
                          s3_key: 'templates/tpl_eGc5CmFbPnCCmerqsx/sub_gzYpKDYFqEHxzca4kK.pdf',
                          s3_region: 'us-east-1',
                          s3_url:
                            'https://docspring-custom-s3-test.s3.amazonaws.com/templates/tpl_eGc5CmFbPnCCmerqsx/sub_gzYpKDYFqEHxzca4kK.pdf',
                        },
                        state: 'processed',
                      },
                    ],
                    batch_id: null,
                    data_requests: [],
                    download_url: null,
                    editable: false,
                    expired: true,
                    expires_at: '2018-10-20T13:00:00Z',
                    id: 'sub_000000000000000001',
                    json_schema_errors: [],
                    metadata: { qux: 'abc', user_id: 42 },
                    password: null,
                    pdf_hash: 'bbc369dd471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                    permanent_download_url: null,
                    processed_at: '2020-05-14T02:00:00Z',
                    state: 'processed',
                    template_id: 'tpl_000000000000000001',
                    test: true,
                    truncated_text: { first_name: ['F. Scott Fitzgerald'] },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubmissionSchema)),
            },
          },
          description: 'submission was expired',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: 'You must use a live API token to expire a submission.',
                    status: 'error',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'test API token used',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: 'Submission not found.', status: 'error' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'submission not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Expire a PDF submission',
      tags: ['PDF'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
