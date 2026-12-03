import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TermSchema } from '../components'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/ont/:accId',
    describeRoute({
      operationId: 'getOntDagsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type({ '[string]': 'string[]' })) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns child and parent terms for Accession ID',
      tags: ['Ontology'],
    }),
    validator('param', type({ accId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId1/:accId2',
    describeRoute({
      operationId: 'isDescendantOfUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(type('boolean')) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns true or false for terms',
      tags: ['Ontology'],
    }),
    validator('param', type({ accId1: 'string', accId2: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId',
    describeRoute({
      operationId: 'getTermUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(TermSchema) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns term for Accession ID',
      tags: ['Ontology'],
    }),
    validator('param', type({ accId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
