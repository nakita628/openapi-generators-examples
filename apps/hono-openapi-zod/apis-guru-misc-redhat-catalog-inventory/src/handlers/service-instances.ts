import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorNotFoundSchema,
  ServiceInstanceSchema,
  ServiceInstancesCollectionSchema,
} from '../components'

export const serviceInstancesHandler = new Hono()
  .get(
    '/service_instances',
    describeRoute({
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listServiceInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInstancesCollectionSchema) } },
          description: 'ServiceInstances collection',
        },
      },
      summary: 'List ServiceInstances',
      tags: ['ServiceInstance'],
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
    '/service_instances/:id',
    describeRoute({
      description: 'Returns a ServiceInstance object',
      operationId: 'showServiceInstance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInstanceSchema) } },
          description: 'ServiceInstance info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceInstance',
      tags: ['ServiceInstance'],
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
