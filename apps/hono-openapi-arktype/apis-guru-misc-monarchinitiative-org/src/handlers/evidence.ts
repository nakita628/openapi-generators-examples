import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationResultsSchema, GraphSchema } from '../components'

export const evidenceHandler = new Hono()
  .get(
    '/evidence/graph/:id',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_object',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GraphSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Returns evidence graph object for a given association',
      tags: ['evidence/graph'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evidence/graph/:id/table',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_table',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns evidence as a association_results object given an association',
      tags: ['evidence/graph'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'is_publication?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
