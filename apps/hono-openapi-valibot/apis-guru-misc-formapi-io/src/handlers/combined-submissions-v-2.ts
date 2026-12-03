import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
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
                        type: v.picklist([
                          'submission',
                          'combined_submission',
                          'template',
                          'custom_file',
                        ]),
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
            schema: resolver(ErrorSchema),
          },
        },
        description: 'invalid JSON',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(AuthenticationErrorSchema),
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
            schema: resolver(InvalidRequestSchema),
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
    v.pipe(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
