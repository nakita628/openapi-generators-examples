import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
