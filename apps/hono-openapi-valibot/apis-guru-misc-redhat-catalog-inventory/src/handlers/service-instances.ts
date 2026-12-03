import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
