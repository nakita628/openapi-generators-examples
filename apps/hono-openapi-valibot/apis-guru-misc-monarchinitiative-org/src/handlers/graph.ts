import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BioObjectSchema, GraphSchema } from '../components'

export const graphHandler = new Hono()
  .get(
    '/graph/edges/from/:id',
    describeRoute({
      operationId: 'get_edge_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GraphSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns edges emanating from a given node',
      tags: ['graph'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        depth: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        direction: v.optional(v.picklist(['INCOMING', 'OUTGOING', 'BOTH']), 'BOTH'),
        relationship_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        entail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        graph: v.optional(v.picklist(['data', 'ontology']), 'data'),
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
          content: { 'application/json': { schema: resolver(v.array(BioObjectSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns a graph node',
      tags: ['graph'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
