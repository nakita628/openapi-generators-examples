import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PageSchema } from '../components'

export const pageNamemediaTypeExtensionHandler = new Hono().get(
  '/:pageName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': {
        content: { 'application/html': { schema: resolver(PageSchema) } },
        description: 'OK',
      },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
