import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const owlHandler = new Hono()
  .get(
    '/owl/ontology/dlquery/:query',
    describeRoute({
      operationId: 'get_dl_query',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Placeholder - use OWLery for now',
      tags: ['owl/ontology'],
    }),
    validator('param', z.object({ query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owl/ontology/sparql/:query',
    describeRoute({
      operationId: 'get_sparql_query',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Placeholder - use direct SPARQL endpoint for now',
      tags: ['owl/ontology'],
    }),
    validator('param', z.object({ query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
