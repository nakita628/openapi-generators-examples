import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      host: v.string(),
      'list-rating': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '3',
        ),
        v.metadata({ default: 3 }),
      ),
      zones: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
