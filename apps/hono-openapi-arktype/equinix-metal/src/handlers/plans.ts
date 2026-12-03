import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
      ),
      'type?': FindPlansTypeParameterSchema,
      'slug?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
