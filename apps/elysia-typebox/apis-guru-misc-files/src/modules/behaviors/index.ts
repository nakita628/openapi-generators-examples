import { Elysia, t } from 'elysia'
import {
  AutoEntitySchema,
  BehaviorEntitySchema,
  ErrorsEntitySchema,
  StatusEntitySchema,
} from '../../components/schemas'
import { BehaviorsModel } from './model'

export const behaviors = new Elysia()
  .model({
    AutoEntity: AutoEntitySchema,
    BehaviorEntity: BehaviorEntitySchema,
    ErrorsEntity: ErrorsEntitySchema,
    StatusEntity: StatusEntitySchema,
  })
  .get('/behaviors', ({ query }) => { throw new Error('Not implemented') }, {
    query: BehaviorsModel.GetBehaviorsQuery,
    response: {
      200: BehaviorsModel.GetBehaviorsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['behaviors'],
      summary: 'List Behaviors',
      description: 'List Behaviors',
      operationId: 'GetBehaviors',
    },
  })
  .post('/behaviors', ({ body }) => { throw new Error('Not implemented') }, {
    body: BehaviorsModel.PostBehaviorsBody,
    response: {
      201: 'BehaviorEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['behaviors'],
      summary: 'Create Behavior',
      description: 'Create Behavior',
      operationId: 'PostBehaviors',
    },
  })
  .get('/behaviors/folders/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BehaviorsModel.BehaviorListForPathParams,
    query: BehaviorsModel.BehaviorListForPathQuery,
    response: {
      200: BehaviorsModel.BehaviorListForPathResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['behaviors'],
      summary: 'List Behaviors by path',
      description: 'List Behaviors by path',
      operationId: 'BehaviorListForPath',
    },
  })
  .post('/behaviors/webhook/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: BehaviorsModel.PostBehaviorsWebhookTestBody,
    response: {
      200: 'StatusEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['behaviors'],
      summary: 'Test webhook.',
      description: 'Test webhook.',
      operationId: 'PostBehaviorsWebhookTest',
    },
  })
  .get('/behaviors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BehaviorsModel.GetBehaviorsIdParams,
    response: {
      200: 'BehaviorEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['behaviors'],
      summary: 'Show Behavior',
      description: 'Show Behavior',
      operationId: 'GetBehaviorsId',
    },
  })
  .delete('/behaviors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BehaviorsModel.DeleteBehaviorsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['behaviors'],
      summary: 'Delete Behavior',
      description: 'Delete Behavior',
      operationId: 'DeleteBehaviorsId',
    },
  })
  .patch('/behaviors/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BehaviorsModel.PatchBehaviorsIdParams,
    body: BehaviorsModel.PatchBehaviorsIdBody,
    response: {
      200: 'BehaviorEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['behaviors'],
      summary: 'Update Behavior',
      description: 'Update Behavior',
      operationId: 'PatchBehaviorsId',
    },
  })
