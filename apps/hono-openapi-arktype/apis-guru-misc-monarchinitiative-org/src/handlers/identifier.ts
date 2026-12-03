import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    describeRoute({
      operationId: 'get_identifier_mapper',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AssociationSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'TODO maps a list of identifiers from a source to a target',
      tags: ['identifier/mapper'],
    }),
    validator('param', type({ source: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/',
    describeRoute({
      operationId: 'get_prefix_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of prefixes',
      tags: ['identifier/prefixes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/contract/:uri',
    describeRoute({
      operationId: 'get_prefix_contract',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns contracted URI',
      tags: ['identifier/prefixes'],
    }),
    validator('param', type({ uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/expand/:id',
    describeRoute({
      operationId: 'get_prefix_expand',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns expanded URI',
      tags: ['identifier/prefixes'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
