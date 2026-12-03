import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { RequestIdSchema, MetaSchema, ErrorResponseSchema, RootContextSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'get-api-root',
    summary: 'Get API root',
    description:
      "Returns information about the Paddle API and the caller making the request, including their account and permissions.\n\nAuthentication is optional. A request with no credentials still succeeds, with `caller.auth_type` and `caller.account` set to `null` and an empty `caller.permissions`. A request with an API key that isn't valid returns a `403` error, like any other operation. To check that an API key works, make sure `caller.account` isn't `null`.",
    responses: {
      '200': {
        description: 'The request has succeeded.',
        headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ data: RootContextSchema, meta: MetaSchema }),
              ),
            ),
            examples: {
              'Get API root (unauthenticated) (200)': {
                summary: 'Get API root (unauthenticated) (200)',
                value: {
                  data: {
                    api: {
                      name: 'Paddle API',
                      version: '1',
                      environment: 'production',
                      documentation_url: 'https://developer.paddle.com/api-reference/overview',
                    },
                    caller: { auth_type: null, account: null, permissions: [] },
                  },
                  meta: { request_id: '3f1e6c8a-2b4d-4a90-8c7e-1d2f3a4b5c6d' },
                },
              },
              'Get API root (authenticated) (200)': {
                summary: 'Get API root (authenticated) (200)',
                value: {
                  data: {
                    api: {
                      name: 'Paddle API',
                      version: '1',
                      environment: 'production',
                      documentation_url: 'https://developer.paddle.com/api-reference/overview',
                    },
                    caller: {
                      auth_type: 'api_key',
                      account: { id: 'slr_01k1e8w9df9pz73s399svdkxtg', name: 'AeroEdit' },
                      permissions: [
                        'transaction.read',
                        'transaction.write',
                        'subscription.read',
                        'customer.read',
                      ],
                    },
                  },
                  meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                },
              },
            },
          },
        },
      },
      default: {
        description: 'An unexpected error response.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
    tags: ['API root'],
    externalDocs: {
      url: 'https://developer.paddle.com/api-reference/api-root/get-api-root',
      description: 'Get API root',
    },
    security: [],
  }),
  (c) => { throw new Error('Not implemented') },
)
