import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PathwaySchema } from '../components'

export const pathwaysHandler = new Hono()
  .get(
    '/pathways/diagrams/search/:searchString',
    describeRoute({
      operationId: 'searchPathwaysUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PathwaySchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of pathways based on search term',
      tags: ['Pathway'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ searchString: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pathways/diagramsForCategory/:category',
    describeRoute({
      operationId: 'getPathwaysWithDiagramsForCategoryUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PathwaySchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of pathways based on category provided',
      tags: ['Pathway'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
