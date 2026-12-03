import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CachePostRequestSchema,
  BadrequestResponse,
  ForbiddenResponse,
  NotfoundResponse,
  SuccessResponseNoContentResponse,
  UnauthorizedResponse,
} from '../components'

export const cacheHandler = new Hono()
  .post(
    '/cache',
    describeRoute({
      description:
        'An endpoint for Presalytics Renderers to cache html subdocuments for subsequent retrieval by the browser.  Documents Are retrieved via token expire after 1 minute.',
      operationId: 'cache_post',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Cache: Store Subdocument',
      tags: ['Cache'],
    }),
    validator('json', CachePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cache/:nonce',
    describeRoute({
      description:
        'An endpoint for broswer retreive html documents that were cached durin the rendering process via a nonce (token)',
      operationId: 'cache_nonce_get',
      responses: {
        '200': {
          content: {
            'text/html': {
              schema: resolver(
                z.string().meta({ description: 'html document with a link to the login page' }),
              ),
            },
          },
          description: 'A cached html subdocument (typically loaded via iframe)',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Cache: Get Subdocument',
      tags: ['Cache'],
    }),
    validator('param', z.object({ nonce: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
