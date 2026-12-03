import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AuthenticationErrorSchema,
  CombinedSubmissionActionSchema,
  ErrorSchema,
  InvalidRequestSchema,
} from '../components'

export const combinedSubmissionsHandler = new Hono()
  .get(
    '/combined_submissions',
    describeRoute({
      operationId: 'listCombinedSubmissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      actions: [],
                      download_url: null,
                      error_message: null,
                      expired: false,
                      expires_at: null,
                      expires_in: null,
                      id: 'com_000000000000000001',
                      metadata: {},
                      password: null,
                      pdf_hash: null,
                      processed_at: null,
                      source_pdfs: [],
                      state: 'pending',
                      submission_ids: [],
                    },
                    {
                      actions: [],
                      download_url:
                        'https://example.com/combined_submissions/combined_submission.pdf',
                      error_message: null,
                      expired: false,
                      expires_at: null,
                      expires_in: null,
                      id: 'com_000000000000000002',
                      metadata: {},
                      password: null,
                      pdf_hash: null,
                      processed_at: '2023-01-05T14:00:00Z',
                      source_pdfs: [],
                      state: 'processed',
                      submission_ids: [],
                    },
                    {
                      actions: [],
                      download_url: null,
                      error_message: 'Something went wrong',
                      expired: false,
                      expires_at: null,
                      expires_in: 123,
                      id: 'com_000000000000000003',
                      metadata: {},
                      password: null,
                      pdf_hash: null,
                      processed_at: null,
                      source_pdfs: [],
                      state: 'error',
                      submission_ids: [],
                    },
                    {
                      actions: [],
                      download_url: null,
                      error_message: null,
                      expired: true,
                      expires_at: '2023-01-05T14:05:00Z',
                      expires_in: 345,
                      id: 'com_000000000000000004',
                      metadata: {},
                      password: null,
                      pdf_hash: null,
                      processed_at: '2023-01-05T14:00:00Z',
                      source_pdfs: [],
                      state: 'processed',
                      submission_ids: [],
                    },
                  ],
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
                      download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      expired: Schema.Boolean,
                      expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      expires_in: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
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
                              url: Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                              ),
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
              ),
            },
          },
          description: 'enumerate all combined submissions',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Get a list of all combined submissions',
      tags: ['PDF'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(50),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/combined_submissions',
    describeRoute({
      operationId: 'combineSubmissions',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    combined_submission: {
                      actions: [],
                      download_url: null,
                      error_message: null,
                      expired: false,
                      expires_at: null,
                      expires_in: 300,
                      id: 'com_000000000000000001',
                      metadata: { bar: 'baz', foo: 123 },
                      password: 'p@ssword',
                      pdf_hash: null,
                      processed_at: null,
                      source_pdfs: [],
                      state: 'pending',
                      submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
                    },
                    status: 'success',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    combined_submission: Schema.Struct({
                      actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
                      download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      expired: Schema.Boolean,
                      expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      expires_in: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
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
                              url: Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                              ),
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
              ),
            },
          },
          description: 'combined submission created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error:
                      'There was a problem with the JSON you submitted: unexpected character at line 1, column 37 in \'{ "submission_ids": ["123", "345"], metadata: { "user_id": "@#)(*%$)@(#*%@&%" }}',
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
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: ['source_pdfs: Could not find Submission with ID: MISSING_ID'],
                    status: 'error',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Merge generated PDFs together',
      tags: ['PDF'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/combined_submissions/:combined_submission_id',
    describeRoute({
      operationId: 'getCombinedSubmission',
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
                        id: 'csa_000000000000000001',
                        integration_id: 'aci_000000000000000001',
                        result_data: {
                          s3_bucket: 'docspring-custom-s3-test',
                          s3_key: 'acc_1234/2018/combined_submissions/20181005090010-com_1234.pdf',
                          s3_region: 'us-east-1',
                          s3_url:
                            'https://docspring-custom-s3-test.s3.amazonaws.com/acc_1234/2018/combined_submissions/20181005090010-com_1234.pdf',
                        },
                        state: 'processed',
                      },
                    ],
                    download_url:
                      'https://example.com/combined_submissions/combined_submission.pdf',
                    error_message: null,
                    expired: false,
                    expires_at: '2018-10-20T13:05:00Z',
                    expires_in: 300,
                    id: 'com_000000000000000001',
                    metadata: { qux: 'abc', user_id: 42 },
                    password: 'p@ssword',
                    pdf_hash: '12342342471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                    processed_at: '2020-05-14T02:00:00Z',
                    source_pdfs: [],
                    state: 'processed',
                    submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
                    download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    expired: Schema.Boolean,
                    expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    expires_in: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    ),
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
                            url: Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ),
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
            },
          },
          description: 'processed combined submission found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: 'Combined submission not found.', status: 'error' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'combined submission not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Check the status of a combined submission (merged PDFs)',
      tags: ['PDF'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/combined_submissions/:combined_submission_id',
    describeRoute({
      operationId: 'expireCombinedSubmission',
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
                        id: 'csa_000000000000000001',
                        integration_id: 'aci_000000000000000001',
                        result_data: {
                          s3_bucket: 'docspring-custom-s3-test',
                          s3_key: 'acc_1234/2018/combined_submissions/20181005090010-com_1234.pdf',
                          s3_region: 'us-east-1',
                          s3_url:
                            'https://docspring-custom-s3-test.s3.amazonaws.com/acc_1234/2018/combined_submissions/20181005090010-com_1234.pdf',
                        },
                        state: 'processed',
                      },
                    ],
                    download_url: null,
                    error_message: null,
                    expired: true,
                    expires_at: '2018-10-20T13:00:00Z',
                    expires_in: 300,
                    id: 'com_000000000000000001',
                    metadata: { qux: 'abc', user_id: 42 },
                    password: 'p@ssword',
                    pdf_hash: '12342342471442006963e3244a1b43610e066165c09770978221f91bd7ace8f5',
                    processed_at: '2020-05-14T02:00:00Z',
                    source_pdfs: [],
                    state: 'processed',
                    submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
                    download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    expired: Schema.Boolean,
                    expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    expires_in: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    ),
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
                            url: Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ),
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
            },
          },
          description: 'submission was expired',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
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
                    error: 'You must use a live API token to expire a combined submission.',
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
                response: { value: { error: 'Combined submission not found.', status: 'error' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'combined submission not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Expire a combined submission',
      tags: ['PDF'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
