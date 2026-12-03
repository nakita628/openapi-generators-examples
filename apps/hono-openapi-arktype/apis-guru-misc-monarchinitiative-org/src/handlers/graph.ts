import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BioObjectSchema, GraphSchema } from '../components'

export const graphHandler = new Hono()
  .get(
    '/graph/edges/from/:id',
    describeRoute({
      operationId: 'get_edge_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GraphSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Returns edges emanating from a given node',
      tags: ['graph'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'direction?': "'INCOMING' | 'OUTGOING' | 'BOTH'",
        'relationship_type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'entail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'graph?': "'data' | 'ontology'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/graph/node/:id',
    describeRoute({
      description:
        'A node is an abstract representation of some kind of entity. The entity may be a physical thing such as a patient,\na molecular entity such as a gene or protein, or a conceptual entity such as a class from an ontology.',
      operationId: 'get_node_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BioObjectSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Returns a graph node',
      tags: ['graph'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
