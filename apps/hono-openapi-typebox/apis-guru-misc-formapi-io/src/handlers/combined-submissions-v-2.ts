import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationErrorSchema,
  CombinedSubmissionActionSchema,
  ErrorSchema,
  InvalidRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  combined_submission: Type.Object({
                    actions: Type.Optional(Type.Array(CombinedSubmissionActionSchema)),
                    download_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    expired: Type.Boolean(),
                    expires_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    expires_in: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                    id: Type.String(),
                    metadata: Type.Optional(Type.Object({})),
                    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    pdf_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    source_pdfs: Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            id: Type.String(),
                            type: Type.Union([
                              Type.Literal('submission'),
                              Type.Literal('combined_submission'),
                              Type.Literal('template'),
                              Type.Literal('custom_file'),
                            ]),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          { type: Type.Literal('url'), url: Type.String({ format: 'uri' }) },
                          { additionalProperties: false },
                        ),
                      ]),
                    ),
                    state: Type.Union([
                      Type.Literal('pending'),
                      Type.Literal('processed'),
                      Type.Literal('error'),
                    ]),
                    submission_ids: Type.Array(Type.String()),
                  }),
                  errors: Type.Optional(Type.Array(Type.String())),
                  status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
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
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
          },
        },
        description: 'invalid JSON',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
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
            schema: resolver(toStandardSchemaV1(InvalidRequestSchema)),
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
    toStandardSchemaV1(
      Type.Object(
        {
          delete_custom_files: Type.Optional(Type.Boolean()),
          expires_in: Type.Optional(Type.Integer()),
          metadata: Type.Optional(Type.Object({})),
          password: Type.Optional(Type.String()),
          source_pdfs: Type.Array(
            Type.Union([
              Type.Object(
                {
                  id: Type.String(),
                  type: Type.Union([
                    Type.Literal('submission'),
                    Type.Literal('combined_submission'),
                    Type.Literal('template'),
                    Type.Literal('custom_file'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                { type: Type.Literal('url'), url: Type.String({ format: 'uri' }) },
                { additionalProperties: false },
              ),
            ]),
          ),
          test: Type.Optional(Type.Boolean()),
        },
        {
          additionalProperties: false,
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
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
