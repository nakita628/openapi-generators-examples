import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AuthenticationErrorSchema,
  CombinedSubmissionActionSchema,
  ErrorSchema,
  InvalidRequestSchema,
} from '../components'

export const combinedSubmissionsV2Handler = new Hono().post(
  '/combined_submissions?v=2',
  describeRoute({
    operationId: 'combinePdfs',
    responses: {
      '201': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  combined_submission: {
                    actions: [
                      {
                        action_category: 'file_upload',
                        action_type: 'aws_s3_upload',
                        id: 'csa_000000000000000002',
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
                    expired: false,
                    expires_at: null,
                    expires_in: 300,
                    id: 'com_000000000000000002',
                    metadata: { bar: 'baz', foo: 123 },
                    password: null,
                    pdf_hash: null,
                    processed_at: null,
                    source_pdfs: [
                      { id: 'sub_000000000000000001', type: 'submission' },
                      { id: 'tpl_000000000000000001', type: 'template' },
                      { id: 'sub_000000000000000002', type: 'submission' },
                      { id: 'cfi_0000000000000000000000001', type: 'custom_file' },
                      { id: 'com_000000000000000001', type: 'combined_submission' },
                      { type: 'url', url: 'http://example.com/test-pdf.pdf' },
                    ],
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
                    'There was a problem with the JSON you submitted: unexpected character at line 1, column 34 in \'{ "source_pdfs": ["123", "345"], metadata: { "user_id": "@#*&%)(@*#%&(@#!" }}',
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
                  errors: [
                    'source_pdfs: Could not find Submission with ID: MISSING_SUBMISSION_ID',
                    'source_pdfs: Template document is not processed: tpl_000000000000000001 (state: pending)',
                    'source_pdfs: Could not find Template with ID: MISSING_TEMPLATE_ID',
                    'source_pdfs: Could not find Custom File with ID: MISSING_CUSTOM_FILE_ID',
                    'source_pdfs: Could not find Combined Submission with ID: MISSING_COMBINED_SUBMISSION_ID',
                  ],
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
    summary: 'Merge submission PDFs, template PDFs, or custom files',
    tags: ['PDF'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
