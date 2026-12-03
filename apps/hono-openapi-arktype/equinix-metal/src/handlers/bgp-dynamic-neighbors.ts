import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BgpDynamicNeighborSchema, ErrorSchema } from '../components'

export const bgpDynamicNeighborsHandler = new Hono()
  .get(
    '/bgp-dynamic-neighbors/:id',
    describeRoute({
      description: 'Return a single BGP Dynamic Neighbor resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BgpDynamicNeighborSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      summary: 'Retrieve a BGP Dynamic Neighbor',
      tags: ['VRFs'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bgp-dynamic-neighbors/:id',
    describeRoute({
      description: 'Trigger the removal of a BGP Neighbor range from a VRF',
      operationId: 'deleteBgpDynamicNeighborById',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(BgpDynamicNeighborSchema) } },
          description: 'Accepted',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      summary: 'Delete a VRF BGP Dynamic Neighbor',
      tags: ['VRFs'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
