import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      ua: v.string(),
      'ua-version': v.optional(v.string()),
      'ua-platform': v.optional(v.string()),
      'ua-platform-version': v.optional(v.string()),
      'ua-mobile': v.optional(v.string()),
      'device-model': v.optional(v.string()),
      'device-brand': v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
