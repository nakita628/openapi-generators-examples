import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { ScopeModel } from './model'

export const scope = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/scope', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScopeModel.sign_requestQuery,
    response: { 201: ScopeModel.sign_requestResponse201, 429: 'Error', default: t.Void() },
    detail: {
      tags: ['scope', 'post'],
      description:
        'scope verification request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'sign_request',
    },
  })
  .get('/scope/:job', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScopeModel.sign_retrieveParams,
    response: {
      200: ScopeModel.sign_retrieveResponse200,
      204: t.Void(),
      404: 'Error',
      default: t.Void(),
    },
    detail: {
      tags: ['scope', 'get'],
      description: 'get the status / current content of a verification job',
      operationId: 'sign_retrieve',
    },
  })
  .put('/scope/:job', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScopeModel.sign_updateParams,
    response: { 200: t.Void(), 404: t.Void(), 409: t.Void(), default: t.Void() },
    detail: {
      tags: ['scope', 'put'],
      description:
        'authority updates a JWT with its signature\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'sign_update',
    },
  })
  .post('/scope/:job', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScopeModel.sign_confirmParams,
    response: {
      202: ScopeModel.sign_confirmResponse202,
      401: 'Error',
      404: 'Error',
      405: 'Error',
      default: t.Void(),
    },
    detail: {
      tags: ['scope', 'post'],
      description: 'this is a scope confirmation',
      operationId: 'sign_confirm',
    },
  })
  .delete('/scope/:job', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScopeModel.sign_deleteParams,
    response: { 200: ScopeModel.sign_deleteResponse200, 404: 'Error', default: t.Void() },
    detail: {
      tags: ['scope', 'delete'],
      description: 'delete a verification job',
      operationId: 'sign_delete',
    },
  })
  .head('/scope/:job', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScopeModel.sign_retrieve_headParams,
    response: { 200: t.Void(), 204: t.Void(), 404: 'Error', default: t.Void() },
    detail: {
      tags: ['scope', 'head'],
      description: 'HEAD to get the status of a verification job',
      operationId: 'sign_retrieve_head',
    },
  })
