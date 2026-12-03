import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RequestIdSchema, MetaSchema, ErrorResponseSchema, RootContextSchema } from '../components'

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
              toStandardSchemaV1(Type.Object({ data: RootContextSchema, meta: MetaSchema })),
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
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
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
