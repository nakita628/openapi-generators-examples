import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, UALookupResponseSchema } from '../components'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  describeRoute({
    deprecated: false,
    description:
      'Parse, validate and get detailed user-agent information from a user agent string or from client hints',
    operationId: 'UALookup',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UALookupResponseSchema) } },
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
    summary: 'UA Lookup',
    tags: ['Data Tools'],
  }),
  validator(
    'query',
    z.object({
      ua: z.string(),
      'ua-version': z.string().exactOptional(),
      'ua-platform': z.string().exactOptional(),
      'ua-platform-version': z.string().exactOptional(),
      'ua-mobile': z.string().exactOptional(),
      'device-model': z.string().exactOptional(),
      'device-brand': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
