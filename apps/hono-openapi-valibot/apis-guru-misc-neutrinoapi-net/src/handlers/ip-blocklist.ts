import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      ip: v.string(),
      'vpn-lookup': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
