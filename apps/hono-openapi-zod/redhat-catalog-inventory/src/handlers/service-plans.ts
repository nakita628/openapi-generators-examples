import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorNotFoundSchema, ServicePlanSchema, ServicePlansCollectionSchema } from '../components'

export const servicePlansHandler = new Hono()
  .get(
    '/service_plans',
    describeRoute({
      tags: ['ServicePlan'],
      summary: 'List ServicePlans',
      operationId: 'listServicePlans',
      description: 'Returns an array of ServicePlan objects',
      responses: {
        '200': {
          description: 'ServicePlans collection',
          content: { 'application/json': { schema: resolver(ServicePlansCollectionSchema) } },
        },
      },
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
      tags: ['ServicePlan'],
      summary: 'Show an existing ServicePlan',
      operationId: 'showServicePlan',
      description: 'Returns a ServicePlan object',
      responses: {
        '200': {
          description: 'ServicePlan info',
          content: { 'application/json': { schema: resolver(ServicePlanSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
