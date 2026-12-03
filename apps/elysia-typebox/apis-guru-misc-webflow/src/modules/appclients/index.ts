import { Elysia } from 'elysia'
import {
  AppClientSchema,
  AppClientsSchema,
  EmptySchema,
  ErrorSchema,
  PatchAppClientIdSchema,
  PostAppClientsSchema,
} from '../../components/schemas'
import { AppclientsModel } from './model'

export const appclients = new Elysia()
  .model({
    AppClient: AppClientSchema,
    AppClients: AppClientsSchema,
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchAppClientId: PatchAppClientIdSchema,
    PostAppClients: PostAppClientsSchema,
  })
  .get('/appClients', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppclientsModel.getAppClientsQuery,
    response: {
      200: 'AppClients',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getAppClients',
      security: [{ OAuth2: ['api.lucidtech.ai/appclients:read'] }],
    },
  })
  .post('/appClients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppclientsModel.postAppClientsHeaders,
    body: 'PostAppClients',
    response: {
      200: 'AppClient',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postAppClients',
      security: [{ OAuth2: ['api.lucidtech.ai/appclients:write'] }],
    },
  })
  .options('/appClients', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsAppClients' },
  })
  .delete('/appClients/:appClientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppclientsModel.deleteAppClientsByAppClientIdParams,
    response: {
      200: 'AppClient',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: { tags: [], operationId: 'deleteAppClientsByAppClientId' },
  })
  .options('/appClients/:appClientId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppclientsModel.optionsAppClientsByAppClientIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsAppClientsByAppClientId' },
  })
  .patch('/appClients/:appClientId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AppclientsModel.patchAppClientsByAppClientIdParams,
    headers: AppclientsModel.patchAppClientsByAppClientIdHeaders,
    body: 'PatchAppClientId',
    response: {
      200: 'AppClient',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchAppClientsByAppClientId',
      security: [{ OAuth2: ['api.lucidtech.ai/appclients:write'] }],
    },
  })
