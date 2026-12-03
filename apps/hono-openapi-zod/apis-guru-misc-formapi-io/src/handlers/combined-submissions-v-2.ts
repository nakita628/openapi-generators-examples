import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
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
                        type: z.enum([
                          'submission',
                          'combined_submission',
                          'template',
                          'custom_file',
                        ]),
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
    z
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
  ),
  (c) => { throw new Error('Not implemented') },
)
