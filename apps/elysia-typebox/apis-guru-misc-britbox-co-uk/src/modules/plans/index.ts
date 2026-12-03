import { Elysia } from 'elysia'
import { PlanSchema, ServiceErrorSchema } from '../../components/schemas'
import { PlansModel } from './model'

export const plans = new Elysia()
  .model({ Plan: PlanSchema, ServiceError: ServiceErrorSchema })
  .get('/plans/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlansModel.getPlansByIdParams,
    query: PlansModel.getPlansByIdQuery,
    response: {
      200: 'Plan',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description: 'Returns the details of a Plan with the specified id.',
      operationId: 'getPlansById',
    },
  })
