import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociationResultsSchema, GraphSchema } from '../components'

export const evidenceHandler = new Hono()
  .get(
    '/evidence/graph/:id',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_object',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GraphSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns evidence graph object for a given association',
      tags: ['evidence/graph'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evidence/graph/:id/table',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_table',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns evidence as a association_results object given an association',
      tags: ['evidence/graph'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ is_publication: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
