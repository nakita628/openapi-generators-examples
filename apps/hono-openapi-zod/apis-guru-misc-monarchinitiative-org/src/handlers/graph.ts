import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BioObjectSchema, GraphSchema } from '../components'

export const graphHandler = new Hono()
  .get(
    '/graph/edges/from/:id',
    describeRoute({
      operationId: 'get_edge_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GraphSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns edges emanating from a given node',
      tags: ['graph'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        direction: z.enum(['INCOMING', 'OUTGOING', 'BOTH']).default('BOTH').exactOptional(),
        relationship_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        entail: z.stringbool().default(false).exactOptional(),
        graph: z.enum(['data', 'ontology']).default('data').exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(BioObjectSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns a graph node',
      tags: ['graph'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
