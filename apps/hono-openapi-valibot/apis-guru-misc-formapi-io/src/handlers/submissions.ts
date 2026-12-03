import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  limit: v.number(),
                  next_cursor: v.nullable(v.string()),
                  submissions: v.array(SubmissionSchema),
                }),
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'invalid type',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(AuthenticationErrorSchema),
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
      v.partial(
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
                v.object({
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
                v.object({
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'invalid JSON',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(AuthenticationErrorSchema),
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
      v.pipe(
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
                v.object({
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
              ),
            },
          },
          description: 'processed submission batch found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(AuthenticationErrorSchema),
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'submission batch not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of a submission batch job',
      tags: ['PDF'],
    }),
    validator('param', v.object({ submission_batch_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          include_submissions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(SubmissionSchema),
            },
          },
          description: 'processed submission found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized', status: 'error' } } },
              schema: resolver(AuthenticationErrorSchema),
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'submission not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of a PDF',
      tags: ['PDF'],
    }),
    validator('param', v.object({ submission_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          include_data: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(SubmissionSchema),
            },
          },
          description: 'submission was expired',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(AuthenticationErrorSchema),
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
              schema: resolver(ErrorSchema),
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
              schema: resolver(ErrorSchema),
            },
          },
          description: 'submission not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Expire a PDF submission',
      tags: ['PDF'],
    }),
    validator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
