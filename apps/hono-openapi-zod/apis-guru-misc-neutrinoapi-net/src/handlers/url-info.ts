import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, URLInfoResponseSchema } from '../components'

export const urlInfoHandler = new Hono().get(
  '/url-info',
  describeRoute({
    deprecated: false,
    description: 'Parse, analyze and retrieve content from the supplied URL',
    operationId: 'URLInfo',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(URLInfoResponseSchema) } },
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
    summary: 'URL Info',
    tags: ['WWW'],
  }),
  validator(
    'query',
    z.object({
      url: z.string(),
      'fetch-content': z.stringbool().default(false).exactOptional(),
      'ignore-certificate-errors': z.stringbool().default(false).exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(60)
        .exactOptional(),
      retry: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
