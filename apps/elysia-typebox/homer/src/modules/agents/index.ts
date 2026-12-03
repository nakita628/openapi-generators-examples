import { Elysia, t } from 'elysia'
import {
  AgentSearchRequestSchema,
  AgentSubSchema,
  AgentSubListResponseSchema,
  AgentSubResponseSchema,
  AgentTypeListResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { AgentsModel } from './model'

export const agents = new Elysia()
  .model({
    AgentSearchRequest: AgentSearchRequestSchema,
    AgentSub: AgentSubSchema,
    AgentSubListResponse: AgentSubListResponseSchema,
    AgentSubResponse: AgentSubResponseSchema,
    AgentTypeListResponse: AgentTypeListResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/agents/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentsModel.agentSubscriptionsListQuery,
    response: {
      200: 'AgentSubListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Agent subscriptions',
      operationId: 'agentSubscriptionsList',
    },
  })
  .post('/agents/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentSub',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Create agent subscription (admin)',
      operationId: 'agentSubscriptionsCreate',
    },
  })
  .get('/agents/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agentSubscriptionsGetParams,
    response: {
      200: 'AgentSubResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Agent subscription by ID',
      operationId: 'agentSubscriptionsGet',
    },
  })
  .put('/agents/subscriptions/:subscriptionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agentSubscriptionsUpdateParams,
    body: 'AgentSub',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Update agent subscription (admin)',
      operationId: 'agentSubscriptionsUpdate',
    },
  })
  .delete('/agents/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agentSubscriptionsDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Delete agent subscription (admin)',
      operationId: 'agentSubscriptionsDelete',
    },
  })
  .get('/agents/types', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentsModel.agentTypesListQuery,
    response: {
      200: 'AgentTypeListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Agents'], summary: 'Agent types', operationId: 'agentTypesList' },
  })
  .get('/agents/types/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agentTypesSubscriptionsListParams,
    query: AgentsModel.agentTypesSubscriptionsListQuery,
    response: {
      200: 'AgentSubListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Agent subscriptions by type',
      operationId: 'agentTypesSubscriptionsList',
    },
  })
  .post('/agents/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentSearchRequest',
    response: {
      200: 'AgentSubListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Search subscriptions',
      operationId: 'agentSubscriptionsSearch',
    },
  })
