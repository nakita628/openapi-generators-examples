import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LifecycleManyToOneRequestSchema,
  LifecycleOneToOneRequestSchema,
  PlanningLevelDataDtoSchema,
} from '../components'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    describeRoute({
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PlanningLevelDataDtoSchema) },
            'text/json': { schema: resolver(PlanningLevelDataDtoSchema) },
            'text/plain': { schema: resolver(PlanningLevelDataDtoSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Map from old product to new product to create artifical history',
      tags: ['Product Lifecycle Management'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', LifecycleManyToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/one-to-one',
    describeRoute({
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PlanningLevelDataDtoSchema) },
            'text/json': { schema: resolver(PlanningLevelDataDtoSchema) },
            'text/plain': { schema: resolver(PlanningLevelDataDtoSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Map from old product to new product to create artifical history',
      tags: ['Product Lifecycle Management'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', LifecycleOneToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
