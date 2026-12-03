import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RequestIdSchema, ErrorResponseSchema, IpAddressResponseSchema } from '../components'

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

export const ipsHandler = new Hono().get(
  '/ips',
  describeRoute({
    operationId: 'get-ip-addresses',
    summary: 'Get Paddle IP addresses',
    description:
      "Returns Paddle IP addresses. You can add these IP addresses to your allowlist.\n\nIP addresses returned are for the environment that you're making the request in. For example, making the request to the production base URL returns all production IP addresses.",
    responses: {
      '200': {
        description: 'The request has succeeded.',
        headers: {
          Etag: {
            required: true,
            description: 'Identifier for this version of the resource.',
            schema: { type: 'string' },
          },
          'Request-Id': { required: true, schema: RequestIdSchema },
        },
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IpAddressResponseSchema)),
            examples: {
              'Get Paddle IP addresses (200)': {
                summary: 'Get Paddle IP addresses (200)',
                value: {
                  data: {
                    ipv4_cidrs: ['34.194.127.46/32', '54.234.237.108/32', '3.208.120.145/32'],
                  },
                  meta: { request_id: 'ceca4b2f-db0d-4b00-9228-35e0dec592b4' },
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
    tags: ['IP addresses'],
    security: [],
  }),
  (c) => { throw new Error('Not implemented') },
)
