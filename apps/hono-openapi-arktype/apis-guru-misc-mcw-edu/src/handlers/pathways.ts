import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PathwaySchema } from '../components'

export const pathwaysHandler = new Hono()
  .get(
    '/pathways/diagrams/search/:searchString',
    describeRoute({
      operationId: 'searchPathwaysUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(PathwaySchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of pathways based on search term',
      tags: ['Pathway'],
    }),
    validator('param', type({ searchString: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pathways/diagramsForCategory/:category',
    describeRoute({
      operationId: 'getPathwaysWithDiagramsForCategoryUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(PathwaySchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of pathways based on category provided',
      tags: ['Pathway'],
    }),
    validator('param', type({ category: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
