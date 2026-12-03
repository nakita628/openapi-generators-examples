import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  VerificationTypeSchema,
  VerificationIdSchema,
  VerificationSchema,
} from '../components'

export const verificationsHandler = new Hono()
  .get(
    '/verifications',
    describeRoute({
      operationId: 'list-verifications',
      summary: 'List verifications',
      description:
        "Returns a paginated list of verifications. Use the query parameters to page through results.\n\nFilter by `verification_type=onboarding` and use the returned verification's `status` to check whether your account is ready for live payments or needs action.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(VerificationSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List verifications (200)': {
                  summary: 'List verifications (200)',
                  value: {
                    data: [
                      {
                        id: 'slrvrf_01jjr5d4c14h4y3lqlk9bedkw7',
                        verification_type: 'onboarding',
                        status: 'action_required',
                        steps: [
                          {
                            id: 'slrvrfstp_01jjr5d4c14h4y3lqlk9bedkw8',
                            key: 'account_setup',
                            status: 'completed',
                            expires_at: null,
                            created_at: '2025-03-10T10:30:00.00Z',
                            updated_at: '2025-03-10T10:30:00.00Z',
                          },
                          {
                            id: 'slrvrfstp_01jjr5d4c14h4y3lqlk9bedkw9',
                            key: 'automated_review',
                            status: 'action_required',
                            expires_at: null,
                            created_at: '2025-03-10T10:30:00.00Z',
                            updated_at: '2025-03-10T10:30:00.00Z',
                          },
                        ],
                        created_at: '2025-03-10T10:30:00.00Z',
                        updated_at: '2025-03-10T10:30:00.00Z',
                      },
                    ],
                    meta: {
                      pagination: {
                        per_page: 50,
                        estimated_total: 1,
                        next: 'https://api.paddle.com/verifications?after=slrvrf_01jjr5d4c14h4y3lqlk9bedkw7',
                        has_more: false,
                      },
                      request_id: '80e30719-f099-52de-92c4-1d2b7b7247f3',
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Verifications'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/verifications/list-verifications',
        description: 'List verifications',
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          verification_type: Schema.optionalKey(VerificationTypeSchema),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verifications/:verification_id',
    describeRoute({
      operationId: 'get-verification',
      summary: 'Get a verification',
      description:
        'Returns a verification using its ID.\n\nThe response includes the verification steps.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: VerificationSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a verification (200)': {
                  summary: 'Get a verification (200)',
                  value: {
                    data: {
                      id: 'slrvrf_01jjr5d4c14h4y3lqlk9bedkw7',
                      verification_type: 'onboarding',
                      status: 'action_required',
                      steps: [
                        {
                          id: 'slrvrfstp_01jjr5d4c14h4y3lqlk9bedkw8',
                          key: 'account_setup',
                          status: 'completed',
                          expires_at: null,
                          created_at: '2025-03-10T10:30:00.00Z',
                          updated_at: '2025-03-10T10:30:00.00Z',
                        },
                        {
                          id: 'slrvrfstp_01jjr5d4c14h4y3lqlk9bedkw9',
                          key: 'automated_review',
                          status: 'action_required',
                          expires_at: null,
                          created_at: '2025-03-10T10:30:00.00Z',
                          updated_at: '2025-03-10T10:30:00.00Z',
                        },
                      ],
                      created_at: '2025-03-10T10:30:00.00Z',
                      updated_at: '2025-03-10T10:30:00.00Z',
                    },
                    meta: { request_id: '80e30719-f099-52de-92c4-1d2b7b7247f3' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Verifications'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/verifications/get-verification',
        description: 'Get a verification',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ verification_id: VerificationIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
