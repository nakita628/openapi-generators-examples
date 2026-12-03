import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorNotFoundSchema,
  ServiceOfferingNodeSchema,
  ServiceOfferingNodesCollectionSchema,
} from '../components'

export const serviceOfferingNodesHandler = new Hono()
  .get(
    '/service_offering_nodes',
    describeRoute({
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listServiceOfferingNodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceOfferingNodesCollectionSchema) },
          },
          description: 'ServiceOfferingNodes collection',
        },
      },
      summary: 'List ServiceOfferingNodes',
      tags: ['ServiceOfferingNode'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offering_nodes/:id',
    describeRoute({
      description: 'Returns a ServiceOfferingNode object',
      operationId: 'showServiceOfferingNode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceOfferingNodeSchema) } },
          description: 'ServiceOfferingNode info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceOfferingNode',
      tags: ['ServiceOfferingNode'],
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
