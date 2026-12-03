import { Elysia } from 'elysia'
import {
  EmptySchema,
  ErrorSchema,
  PatchTransistionExecutionIdSchema,
  PatchTransitionIdSchema,
  PostHeartbeatsSchema,
  PostTransitionExecutionSchema,
  PostTransitionsSchema,
  TransitionSchema,
  TransitionExecutionSchema,
  TransitionExecutionsSchema,
  TransitionsSchema,
} from '../../components/schemas'
import { TransitionsModel } from './model'

export const transitions = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchTransistionExecutionId: PatchTransistionExecutionIdSchema,
    PatchTransitionId: PatchTransitionIdSchema,
    PostHeartbeats: PostHeartbeatsSchema,
    PostTransitionExecution: PostTransitionExecutionSchema,
    PostTransitions: PostTransitionsSchema,
    Transition: TransitionSchema,
    TransitionExecution: TransitionExecutionSchema,
    TransitionExecutions: TransitionExecutionsSchema,
    Transitions: TransitionsSchema,
  })
  .get('/transitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransitionsModel.getTransitionsQuery,
    response: {
      200: 'Transitions',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getTransitions',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions:read'] }],
    },
  })
  .post('/transitions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TransitionsModel.postTransitionsHeaders,
    body: 'PostTransitions',
    response: {
      200: 'Transition',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postTransitions',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions:write'] }],
    },
  })
  .options('/transitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsTransitions' },
  })
  .get('/transitions/:transitionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.getTransitionsByTransitionIdParams,
    response: {
      200: 'Transition',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getTransitionsByTransitionId',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions:read'] }],
    },
  })
  .delete('/transitions/:transitionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.deleteTransitionsByTransitionIdParams,
    response: {
      200: 'Transition',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteTransitionsByTransitionId',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions:read'] }],
    },
  })
  .options('/transitions/:transitionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.optionsTransitionsByTransitionIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsTransitionsByTransitionId' },
  })
  .patch('/transitions/:transitionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.patchTransitionsByTransitionIdParams,
    headers: TransitionsModel.patchTransitionsByTransitionIdHeaders,
    body: 'PatchTransitionId',
    response: {
      200: 'Transition',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchTransitionsByTransitionId',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions:write'] }],
    },
  })
  .get('/transitions/:transitionId/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.getTransitionsByTransitionIdExecutionsParams,
    query: TransitionsModel.getTransitionsByTransitionIdExecutionsQuery,
    response: {
      200: 'TransitionExecutions',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getTransitionsByTransitionIdExecutions',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions.executions:read'] }],
    },
  })
  .post('/transitions/:transitionId/executions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.postTransitionsByTransitionIdExecutionsParams,
    headers: TransitionsModel.postTransitionsByTransitionIdExecutionsHeaders,
    body: 'PostTransitionExecution',
    response: {
      200: 'TransitionExecution',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postTransitionsByTransitionIdExecutions',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions.executions:write'] }],
    },
  })
  .options('/transitions/:transitionId/executions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.optionsTransitionsByTransitionIdExecutionsParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsTransitionsByTransitionIdExecutions' },
  })
  .get('/transitions/:transitionId/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.getTransitionsByTransitionIdExecutionsByExecutionIdParams,
    response: {
      200: 'TransitionExecution',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getTransitionsByTransitionIdExecutionsByExecutionId',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions.executions:read'] }],
    },
  })
  .options('/transitions/:transitionId/executions/:executionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.optionsTransitionsByTransitionIdExecutionsByExecutionIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsTransitionsByTransitionIdExecutionsByExecutionId' },
  })
  .patch('/transitions/:transitionId/executions/:executionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.patchTransitionsByTransitionIdExecutionsByExecutionIdParams,
    headers: TransitionsModel.patchTransitionsByTransitionIdExecutionsByExecutionIdHeaders,
    body: 'PatchTransistionExecutionId',
    response: {
      200: 'TransitionExecution',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchTransitionsByTransitionIdExecutionsByExecutionId',
      security: [{ OAuth2: ['api.lucidtech.ai/transitions.executions:write'] }],
    },
  })
  .post(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: TransitionsModel.postTransitionsByTransitionIdExecutionsByExecutionIdHeartbeatsParams,
      headers:
        TransitionsModel.postTransitionsByTransitionIdExecutionsByExecutionIdHeartbeatsHeaders,
      body: 'PostHeartbeats',
      response: {
        204: 'Empty',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        415: 'Error',
        500: 'Error',
      },
      detail: {
        tags: [],
        operationId: 'postTransitionsByTransitionIdExecutionsByExecutionIdHeartbeats',
        security: [{ OAuth2: ['api.lucidtech.ai/transitions.executions.heartbeats:write'] }],
      },
    },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        TransitionsModel.optionsTransitionsByTransitionIdExecutionsByExecutionIdHeartbeatsParams,
      body: 'Empty',
      response: { 200: 'Empty' },
      detail: {
        tags: [],
        operationId: 'optionsTransitionsByTransitionIdExecutionsByExecutionIdHeartbeats',
      },
    },
  )
