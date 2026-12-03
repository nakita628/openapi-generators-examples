import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({ data: v.array(VerificationSchema), meta: PaginatedMetaSchema }),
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
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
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
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        verification_type: v.optional(VerificationTypeSchema),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    ),
    validator('header', v.partial(v.object({ 'skip-count': v.string() }))),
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
              schema: resolver(v.object({ data: VerificationSchema, meta: MetaSchema })),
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
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Verifications'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/verifications/get-verification',
        description: 'Get a verification',
      },
    }),
    validator('param', v.object({ verification_id: VerificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
