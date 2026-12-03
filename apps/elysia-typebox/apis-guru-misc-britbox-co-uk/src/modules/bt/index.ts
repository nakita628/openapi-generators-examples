import { Elysia, t } from 'elysia'
import {
  BtPlanListItemSchema,
  BtPlansSchema,
  ItvAssignBtTokenRequestSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { BtModel } from './model'

export const bt = new Elysia()
  .model({
    BtPlanListItem: BtPlanListItemSchema,
    BtPlans: BtPlansSchema,
    ItvAssignBtTokenRequest: ItvAssignBtTokenRequestSchema,
    ServiceError: ServiceErrorSchema,
  })
  .get('/bt/plan/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BtModel.getPlanByTokenParams,
    query: BtModel.getPlanByTokenQuery,
    response: {
      200: 'BtPlanListItem',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['bt'],
      description:
        'Returns all the plans available for BT flow including additional description data.',
      operationId: 'getPlanByToken',
    },
  })
  .get('/bt/plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: BtModel.getPlansQuery,
    response: {
      200: 'BtPlans',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['bt'],
      description:
        'Returns all the plans available for BT flow including additional description data.',
      operationId: 'getPlans',
    },
  })
  .post('/bt/token/assign', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BtModel.assignTokenQuery,
    body: 'ItvAssignBtTokenRequest',
    response: { 201: t.Void(), 401: t.Void(), 500: 'ServiceError' },
    detail: {
      tags: ['bt'],
      description:
        'Assigns an UserToken to a profile on the ITV side. Currently throws an exception.',
      operationId: 'assignToken',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/bt/token/validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: BtModel.checkUserTokenQuery,
    response: {
      200: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['bt'],
      description: 'Checks a provided token for BT eligible user.\n',
      operationId: 'checkUserToken',
    },
  })
