import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIErrorSchema, IPBlocklistResponseSchema } from '../components'

export const ipBlocklistHandler = new Hono().get(
  '/ip-blocklist',
  describeRoute({
    deprecated: false,
    description: 'The IP Blocklist API will detect potentially malicious or dangerous IP addresses',
    operationId: 'IPBlocklist',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IPBlocklistResponseSchema) } },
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
    summary: 'IP Blocklist',
    tags: ['Security and Networking'],
  }),
  validator(
    'query',
    type({
      ip: 'string',
      'vpn-lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
