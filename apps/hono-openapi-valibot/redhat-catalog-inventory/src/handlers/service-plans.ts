import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
