import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GlossaryPageSchema } from '../components'

export const glossaryHandler = new Hono().get(
  '/glossary/:pageName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': {
        content: { 'application/html': { schema: resolver(GlossaryPageSchema) } },
        description: 'OK',
      },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator('param', type({ mediaTypeExtension: "'.json'", pageName: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
