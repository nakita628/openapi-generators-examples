import { Elysia, t } from 'elysia'
import { ApplicationSecretSchema, ErrorModelSchema } from '../../components/schemas'
import { SecretModel } from './model'

export const secret = new Elysia()
  .model({ ApplicationSecret: ApplicationSecretSchema, ErrorModel: ErrorModelSchema })
  .get('/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SecretModel.GetApplicationSecretParams,
    headers: SecretModel.GetApplicationSecretHeaders,
    response: {
      200: 'ApplicationSecret',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Application'],
      summary: 'Get Application secret',
      description: 'Get the public visible Application secret object',
      operationId: 'GetApplicationSecret',
    },
  })
  .put('/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SecretModel.PutApplicationSecretParams,
    headers: SecretModel.PutApplicationSecretHeaders,
    response: {
      201: 'ApplicationSecret',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Application'],
      summary: 'Create a new Application secret',
      description: 'Create / update an Application secret at the given resource location',
      operationId: 'PutApplicationSecret',
    },
  })
  .delete('/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SecretModel.DeleteApplicationSecretParams,
    headers: SecretModel.DeleteApplicationSecretHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Application'],
      summary: 'Deletes Application secret',
      description: 'Deletes an Application secret from the given resource location',
      operationId: 'DeleteApplicationSecret',
    },
  })
