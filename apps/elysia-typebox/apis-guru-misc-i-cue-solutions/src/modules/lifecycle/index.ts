import { Elysia } from 'elysia'
import {
  LifecycleManyToOneRequestSchema,
  LifecycleOneToOneRequestSchema,
  PlanningLevelDataDtoSchema,
} from '../../components/schemas'
import { LifecycleModel } from './model'

export const lifecycle = new Elysia()
  .model({
    LifecycleManyToOneRequest: LifecycleManyToOneRequestSchema,
    LifecycleOneToOneRequest: LifecycleOneToOneRequestSchema,
    PlanningLevelDataDto: PlanningLevelDataDtoSchema,
  })
  .post('/lifecycle/many-to-one', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LifecycleModel.postLifecycleManyToOneHeaders,
    body: 'LifecycleManyToOneRequest',
    response: { 200: 'PlanningLevelDataDto' },
    detail: {
      tags: ['Product Lifecycle Management'],
      summary: 'Map from old product to new product to create artifical history',
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      operationId: 'postLifecycleManyToOne',
    },
  })
  .post('/lifecycle/one-to-one', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LifecycleModel.postLifecycleOneToOneHeaders,
    body: 'LifecycleOneToOneRequest',
    response: { 200: 'PlanningLevelDataDto' },
    detail: {
      tags: ['Product Lifecycle Management'],
      summary: 'Map from old product to new product to create artifical history',
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      operationId: 'postLifecycleOneToOne',
    },
  })
