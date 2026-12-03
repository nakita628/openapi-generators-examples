import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  VerificationTypeSchema,
  VerificationIdSchema,
  VerificationSchema,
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Array(VerificationSchema), meta: PaginatedMetaSchema }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String())),
          after: Type.Optional(Type.String()),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          verification_type: Type.Optional(VerificationTypeSchema),
          order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(Type.Object({ data: VerificationSchema, meta: MetaSchema })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Verifications'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/verifications/get-verification',
        description: 'Get a verification',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verification_id: VerificationIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
