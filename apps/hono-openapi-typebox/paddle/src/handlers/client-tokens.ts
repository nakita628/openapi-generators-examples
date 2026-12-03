import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  ClientTokensStatusQuerySchema,
  ClientTokenSchema,
  ClientTokenCreateSchema,
  ClientTokenUpdateSchema,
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

export const clientTokensHandler = new Hono()
  .get(
    '/client-tokens',
    describeRoute({
      operationId: 'list-client-tokens',
      summary: 'List client-side tokens',
      description:
        'Returns a paginated list of client-side tokens. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Array(ClientTokenSchema), meta: PaginatedMetaSchema }),
                ),
              ),
              examples: {
                'List client-side tokens (200)': {
                  summary: 'List client-side tokens (200)',
                  value: {
                    data: [
                      {
                        id: 'ctkn_01jppmjcn2ydvfrf861sptq6zh',
                        token: 'live_7d279f61a3499fed520f7cd8c08',
                        name: 'In-app subscription management',
                        description:
                          "Used to allow logged-in users to upgrade/downgrade their subscriptions directly within our web app's account settings.",
                        status: 'active',
                        created_at: '2025-06-25T15:30:14.321Z',
                        updated_at: '2025-06-25T15:30:14.321Z',
                        revoked_at: null,
                      },
                      {
                        id: 'ctkn_01ghbkd0frb9k95cnhwd1bxpvk',
                        token: 'live_7d279f61a3499fed520f7cd8c08',
                        name: 'Pricing page integration',
                        description:
                          'Used to display prices and open checkout within our pricing page on our marketing domain.',
                        status: 'revoked',
                        created_at: '2025-06-26T14:36:14.695Z',
                        updated_at: '2025-06-27T11:26:10.253Z',
                        revoked_at: '2025-06-27T11:26:10.253Z',
                      },
                    ],
                    meta: {
                      request_id: '913dee78-d496-4d13-a93e-09d834c208dd',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/client-tokens?after=ctkn_01ghbkd0frb9k95cnhwd1bxpvk',
                        has_more: false,
                        estimated_total: 2,
                      },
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
      tags: ['Client tokens'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/client-tokens/list-client-tokens',
        description: 'List client-side tokens',
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
          status: Type.Optional(Type.Array(ClientTokensStatusQuerySchema, { default: ['active'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client-tokens',
    describeRoute({
      operationId: 'create-client-token',
      summary: 'Create a client-side token',
      description:
        'Creates a new client-side token.\n\nIf successful, your response includes a copy of the new client-side token entity.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: ClientTokenSchema, meta: MetaSchema })),
              ),
              examples: {
                'Create a client-side token (201)': {
                  summary: 'Create a client-side token (201)',
                  value: {
                    data: {
                      id: 'ctkn_01ghbkd0frb9k95cnhwd1bxpvk',
                      token: 'live_7d279f61a3499fed520f7cd8c08',
                      name: 'Pricing page integration',
                      description:
                        'Used to display prices and open checkout within our pricing page on our marketing domain.',
                      status: 'active',
                      created_at: '2025-06-26T14:36:14.695Z',
                      updated_at: '2025-06-26T14:36:14.695Z',
                      revoked_at: null,
                    },
                    meta: { request_id: '1681f87f-9c36-4557-a1da-bbb622afa0cc' },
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
      tags: ['Client tokens'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/client-tokens/create-client-token',
        description: 'Create a client-side token',
      },
    }),
    validator('json', toStandardSchemaV1(ClientTokenCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/client-tokens/:client_token_id',
    describeRoute({
      operationId: 'get-client-token',
      summary: 'Get a client-side token',
      description: 'Returns a client-side token using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: ClientTokenSchema, meta: MetaSchema })),
              ),
              examples: {
                'Get a client-side token (200)': {
                  summary: 'Get a client-side token (200)',
                  value: {
                    data: {
                      id: 'ctkn_01ghbkd0frb9k95cnhwd1bxpvk',
                      token: 'live_7d279f61a3499fed520f7cd8c08',
                      name: 'Pricing page integration',
                      description:
                        'Used to display prices and open checkout within our pricing page on our marketing domain.',
                      status: 'active',
                      created_at: '2025-06-26T14:36:14.695Z',
                      updated_at: '2025-06-26T14:36:14.695Z',
                      revoked_at: null,
                    },
                    meta: { request_id: '1681f87f-9c36-4557-a1da-bbb622afa0cc' },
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
      tags: ['Client tokens'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/client-tokens/get-client-token',
        description: 'Get a client-side token',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_token_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/client-tokens/:client_token_id',
    describeRoute({
      operationId: 'update-client-token',
      summary: 'Update a client-side token',
      description:
        "Updates a client-side token using its ID.\n\nYou can revoke a client-side token by changing its `status` to `revoked`. Client-side tokens that are revoked can't be updated to `active`.\n\nIf successful, your response includes a copy of the updated client-side token entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: ClientTokenSchema, meta: MetaSchema })),
              ),
              examples: {
                'Update a client-side token (200)': {
                  summary: 'Update a client-side token (200)',
                  value: {
                    data: {
                      id: 'ctkn_01ghbkd0frb9k95cnhwd1bxpvk',
                      token: 'live_7d279f61a3499fed520f7cd8c08',
                      name: 'Pricing page integration',
                      description:
                        'Used to display prices and open checkout within our pricing page on our marketing domain.',
                      status: 'revoked',
                      created_at: '2025-06-26T14:36:14.695Z',
                      updated_at: '2025-07-03T15:14:12.435Z',
                      revoked_at: '2025-07-03T15:14:12.435Z',
                    },
                    meta: { request_id: '1681f87f-9c36-4557-a1da-bbb622afa0cc' },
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
      tags: ['Client tokens'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/client-tokens/update-client-token',
        description: 'Update a client-side token',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_token_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ClientTokenUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
