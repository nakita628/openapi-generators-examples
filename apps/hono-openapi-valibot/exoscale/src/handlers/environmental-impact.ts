import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ImpactBreakdownSchema,
  ImpactValueWithUnitSchema,
  ImpactErrorResponseSchema,
} from '../components'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    describeRoute({
      tags: [],
      responses: {
        '200': {
          description: 'Impact estimate',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ impact: v.record(v.string(), ImpactValueWithUnitSchema) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request (e.g. product does not exist)',
          content: { 'application/json': { schema: resolver(ImpactErrorResponseSchema) } },
        },
        '500': {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(ImpactErrorResponseSchema) } },
        },
      },
      description: '',
      summary: 'Return an estimate of the impact of a given usage',
      operationId: 'get-impact-estimate',
    }),
    validator('json', v.object({ sku: v.string(), metadata: v.optional(v.object({})) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    describeRoute({
      tags: [],
      responses: {
        '200': {
          description: 'Environmental impact report',
          content: { 'application/json': { schema: resolver(ImpactBreakdownSchema) } },
        },
        '400': {
          description: 'Invalid request (e.g. to date before from date)',
          content: { 'application/json': { schema: resolver(ImpactErrorResponseSchema) } },
        },
        '500': {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(ImpactErrorResponseSchema) } },
        },
      },
      description: '',
      summary: 'Return an environmental impact report for the given period',
      operationId: 'get-impact-report',
    }),
    validator('query', v.partial(v.object({ from: v.string(), to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
