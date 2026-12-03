import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        categories: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        ),
        type: FindPlansTypeParameterSchema,
        slug: v.pipe(v.string(), v.metadata({ examples: ['c3.small.x86'] })),
        include: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        exclude: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
