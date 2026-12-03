import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Map from old product to new product to create artifical history',
      tags: ['Product Lifecycle Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(LifecycleManyToOneRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(PlanningLevelDataDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Map from old product to new product to create artifical history',
      tags: ['Product Lifecycle Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(LifecycleOneToOneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
