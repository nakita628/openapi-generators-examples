import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorNotFoundSchema, ServicePlanSchema, ServicePlansCollectionSchema } from '../components'

export const servicePlansHandler = new Hono()
  .get(
    '/service_plans',
    describeRoute({
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listServicePlans',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServicePlansCollectionSchema) } },
          description: 'ServicePlans collection',
        },
      },
      summary: 'List ServicePlans',
      tags: ['ServicePlan'],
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
    '/service_plans/:id',
    describeRoute({
      description: 'Returns a ServicePlan object',
      operationId: 'showServicePlan',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServicePlanSchema) } },
          description: 'ServicePlan info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServicePlan',
      tags: ['ServicePlan'],
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
