import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AssociationResultsSchema, GraphSchema } from '../components'

export const evidenceHandler = new Hono()
  .get(
    '/evidence/graph/:id',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_object',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GraphSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns evidence graph object for a given association',
      tags: ['evidence/graph'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evidence/graph/:id/table',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_table',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns evidence as a association_results object given an association',
      tags: ['evidence/graph'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        is_publication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
