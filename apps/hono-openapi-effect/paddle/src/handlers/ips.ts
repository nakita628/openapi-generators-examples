import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { RequestIdSchema, ErrorResponseSchema, IpAddressResponseSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(IpAddressResponseSchema)),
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
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
    tags: ['IP addresses'],
    security: [],
  }),
  (c) => { throw new Error('Not implemented') },
)
