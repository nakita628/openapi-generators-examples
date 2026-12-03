import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PurgeSchema } from '../components'

export const purgeHandler = new Hono().post(
  '/purge',
  describeRoute({
    operationId: 'purgeCache',
    summary: 'Purge cached content',
    description: "Purges cached content from Netlify's CDN. Supports purging by Cache-Tag.",
    tags: ['purge'],
    responses: {
      '202': {
        description:
          'Accepted. The purge is queued and propagates across the CDN asynchronously. The response has no body and there is no status resource to poll for completion.',
      },
      '400': { description: 'Invalid request parameters' },
      '404': { description: 'Site not found' },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(PurgeSchema)),
  (c) => { throw new Error('Not implemented') },
)
