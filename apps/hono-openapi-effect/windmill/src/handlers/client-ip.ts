import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const clientIpHandler = new Hono().get(
  '/client_ip',
  describeRoute({
    summary: "get the caller's IP address",
    description:
      "The address of the client making the request, as token IP allowlists see it: forwarding\nheaders are believed only from the proxies in TRUSTED_PROXIES, or, when it is unset, from\nloopback and the private ranges, never from Cloudflare. Behind a proxy that is not trusted,\nthis is the proxy's address. Empty when the server cannot tell.\n",
    operationId: 'getClientIp',
    tags: ['settings'],
    security: [],
    responses: {
      '200': {
        description: "the caller's IP address",
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
