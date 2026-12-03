import { Elysia } from 'elysia'
import { EmptySchema, ErrorSchema, PlanSchema, PlansSchema } from '../../components/schemas'
import { PlansModel } from './model'

export const plans = new Elysia()
  .model({ Empty: EmptySchema, Error: ErrorSchema, Plan: PlanSchema, Plans: PlansSchema })
  .get('/plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlansModel.getPlansQuery,
    response: {
      200: 'Plans',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getPlans',
      security: [{ OAuth2: ['api.lucidtech.ai/plans:read'] }],
    },
  })
  .options('/plans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsPlans' },
  })
  .get('/plans/:planId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.getPlansByPlanIdParams,
    response: { 200: 'Plan', 400: 'Error', 403: 'Error', 404: 'Error', 415: 'Error', 500: 'Error' },
    detail: {
      tags: [],
      operationId: 'getPlansByPlanId',
      security: [{ OAuth2: ['api.lucidtech.ai/plans:read'] }],
    },
  })
  .options('/plans/:planId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.optionsPlansByPlanIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsPlansByPlanId' },
  })
