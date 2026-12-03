import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema } from '../components'

export const ipBlocklistDownloadHandler = new Hono().get(
  '/ip-blocklist-download',
  describeRoute({
    deprecated: false,
    description: 'This API is a direct feed to our IP blocklist data',
    operationId: 'IPBlocklistDownload',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.file().default('')) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'IP Blocklist Download',
    tags: ['Security and Networking'],
  }),
  validator(
    'query',
    z.object({
      format: z.string().default('csv').exactOptional(),
      'include-vpn': z.stringbool().default(false).exactOptional(),
      cidr: z.stringbool().default(false).exactOptional(),
      ip6: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
