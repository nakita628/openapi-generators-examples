import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  PlanListSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
} from '../components'

export const plansHandler = new Hono().get(
  '/plans',
  describeRoute({
    description: 'Provides a listing of available plans to provision your device on.',
    operationId: 'findPlans',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PlanListSchema) } },
        description: 'ok',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve all plans',
    tags: ['Plans'],
  }),
  validator(
    'query',
    z.object({
      categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        )
        .exactOptional(),
      type: FindPlansTypeParameterSchema.exactOptional(),
      slug: z
        .string()
        .meta({ examples: ['c3.small.x86'] })
        .exactOptional(),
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
