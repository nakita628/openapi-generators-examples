import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  VoiceTranslateCreateJobRequestSchema,
  VoiceTranslateCreateJobResponseSchema,
  VoiceTranslateJobStatusResponseSchema,
  QualityEvaluationProcessingSchema,
  QualityEvaluationDoneSchema,
  QualityEvaluationFailedSchema,
  QualityEvaluationApiErrorSchema,
  VoiceTranslateJobBadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/jobs/voice/translate',
    describeRoute({
      tags: ['VoiceTranslateJob'],
      operationId: 'createVoiceTranslateJob',
      summary: 'Create a voice translation job',
      description:
        'Creates an async voice translation job. The response includes an upload URL for the source audio file.',
      security: [{ auth_header: [] }],
      responses: {
        '201': {
          description: 'Job created successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoiceTranslateCreateJobResponseSchema)),
              example: {
                job_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
                upload_url:
                  'https://assets.deepl.com/collections/a74d88fb-ed2a-4943-a664-a4512398b994/assets/b1c2d3e4-f5a6-7890-abcd-ef1234567890',
                signature: 'eyJhbGciOiJIUzI1NiIs...',
              },
            },
          },
        },
        '400': VoiceTranslateJobBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('signed_url'))),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VoiceTranslateCreateJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/voice/translate/:job_id',
    describeRoute({
      tags: ['VoiceTranslateJob'],
      operationId: 'getVoiceTranslateJobStatus',
      summary: 'Get voice translation job status',
      description:
        "Returns the current status of a voice translation job, including per-target result statuses.\n\nWhen a target's status is `complete`, the response includes a `download_url` and `signature` for that target. Results are returned in the same order as the targets in the create request.",
      security: [{ auth_header: [] }],
      responses: {
        '200': {
          description: 'Job status retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoiceTranslateJobStatusResponseSchema)),
              examples: {
                processing: {
                  summary: 'Job still processing',
                  value: {
                    job_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
                    product: 'voice',
                    operation: 'translate',
                    created_at: '2026-10-01T01:03:03.444Z',
                    updated_at: '2026-10-01T04:03:03.333Z',
                    usage: { storage_used: 31457280 },
                    source_file: {
                      name: 'podcast-episode-42.mp3',
                      content_type: 'audio/mpeg',
                      content_length: 15728640,
                    },
                    parameters: { source_language: 'en' },
                    targets: [
                      { language: 'de', type: 'text/plain' },
                      { language: 'es', type: 'audio/pcm;encoding=s16le;rate=16000' },
                    ],
                    results: [{ status: 'processing' }, { status: 'processing' }],
                  },
                },
                complete: {
                  summary: 'Job with mixed results',
                  value: {
                    job_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
                    product: 'voice',
                    operation: 'translate',
                    created_at: '2026-10-01T01:03:03.444Z',
                    updated_at: '2026-10-01T04:03:03.333Z',
                    usage: { storage_used: 31457280 },
                    source_file: {
                      name: 'podcast-episode-42.mp3',
                      content_type: 'audio/mpeg',
                      content_length: 15728640,
                    },
                    parameters: { source_language: 'en' },
                    targets: [
                      { language: 'de', type: 'text/plain' },
                      { language: 'es', type: 'audio/pcm;encoding=s16le;rate=16000' },
                    ],
                    results: [
                      {
                        status: 'complete',
                        download_url:
                          'https://assets.deepl.com/collections/a74d88fb/assets/c3d4e5f6',
                        signature: 'eyJhbGciOiJIUzI1NiIs...',
                      },
                      { status: 'failed', error: { message: 'processing failed' } },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('signed_url'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quality-evaluations/:job_id',
    describeRoute({
      tags: ['QualityEvaluation'],
      summary: 'Poll for the evaluation result',
      operationId: 'pollQualityEvaluation',
      description:
        'Returns the current state of a quality evaluation. While the evaluation is in progress the response carries only status information; once it completes, the response carries the full report.\n\nEvaluations are requested with `enable_quality_evaluation` on [`POST /v2/document`](/api-reference/document/upload-and-translate-a-document). There is no public endpoint for starting one.',
      responses: {
        '200': {
          description:
            'Polling result. The response shape depends on the `status` field. `done` carries the full report; `error` carries error details.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]),
                ),
              ),
              example: {
                job_id: '04DE5AD98A02647D83285A36021911C6',
                status: 'done',
                segments: [
                  {
                    segment_index: 0,
                    segment_score: 38.5,
                    source: 'Our Q3 revenue came in 5% above forecast.',
                    target: 'Unser Q3-Umsatz lag 5 % unter der Prognose.',
                    applied_glossary_term_pairs: [
                      {
                        source_term: 'forecast',
                        target_term: 'Prognose',
                        ranges: [{ start: 34, end: 42 }],
                      },
                    ],
                    errors: [
                      {
                        type: 'Accuracy',
                        sub_type: 'Mistranslation',
                        severity: 'Critical',
                        explanation:
                          "The source says revenue was '5% above forecast' but the translation says '5 % unter der Prognose' (5% below forecast). This completely reverses the meaning and has financial implications.",
                        source_spans: [{ start: 23, end: 31 }],
                        target_spans: [{ start: 20, end: 29 }],
                      },
                    ],
                  },
                  {
                    segment_index: 1,
                    segment_score: 62,
                    source: 'Please share these results with your teams by Friday.',
                    target: 'Bitte teilen Sie diese Ergebnisse mit Ihrem Team.',
                    errors: [
                      {
                        type: 'Accuracy',
                        sub_type: 'Omission',
                        severity: 'Major',
                        explanation:
                          "The source specifies the deadline 'by Friday' but the translation omits this temporal information entirely.",
                        source_spans: [{ start: 43, end: 52 }],
                        target_spans: [],
                      },
                      {
                        type: 'Accuracy',
                        sub_type: 'Mistranslation',
                        severity: 'Minor',
                        explanation:
                          "The source says 'your teams' (plural) but the translation says 'Ihrem Team' (singular). This changes the scope of the instruction.",
                        source_spans: [{ start: 32, end: 42 }],
                        target_spans: [{ start: 38, end: 48 }],
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
        '202': {
          description:
            'The evaluation is still running. Continue polling after the time suggested by the `Retry-After` header.',
          headers: {
            'Retry-After': {
              description: 'Suggested number of seconds to wait before polling again.',
              schema: { type: 'integer' },
              example: 5,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityEvaluationProcessingSchema)),
              example: { job_id: '04DE5AD98A02647D83285A36021911C6', status: 'processing' },
            },
          },
        },
        '400': {
          description: 'The `job_id` is not a well-formed identifier.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityEvaluationApiErrorSchema)),
              example: { message: 'job_id must be a valid UUID.' },
            },
          },
        },
        '404': {
          description:
            'No evaluation exists for this `job_id`, it belongs to another account, or it has expired. See [Report retention](/api-reference/quality-evaluations/poll#report-retention).',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityEvaluationApiErrorSchema)),
              example: { message: 'Quality estimation job not found.' },
            },
          },
        },
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.annotate({
            jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
