import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, IPInfoResponseSchema } from '../components'

export const ipInfoHandler = new Hono().get(
  '/ip-info',
  describeRoute({
    deprecated: false,
    description: 'Get location information about an IP address and do reverse DNS (PTR) lookups',
    operationId: 'IPInfo',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IPInfoResponseSchema) } },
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
    summary: 'IP Info',
    tags: ['Geolocation'],
  }),
  validator(
    'query',
    z.object({ ip: z.string(), 'reverse-lookup': z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
