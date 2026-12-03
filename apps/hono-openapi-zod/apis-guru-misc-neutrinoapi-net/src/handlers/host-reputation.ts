import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, HostReputationResponseSchema } from '../components'

export const hostReputationHandler = new Hono().get(
  '/host-reputation',
  describeRoute({
    deprecated: false,
    description:
      'Check the reputation of an IP address, domain name or URL against a comprehensive list of blacklists and blocklists',
    operationId: 'HostReputation',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(HostReputationResponseSchema) } },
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
    summary: 'Host Reputation',
    tags: ['Security and Networking'],
  }),
  validator(
    'query',
    z.object({
      host: z.string(),
      'list-rating': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .exactOptional(),
      zones: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
