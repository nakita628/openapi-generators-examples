import { Elysia } from 'elysia'
import { ErrorModelSchema, LinkSchema, LinkCollectionSchema } from '../../components/schemas'
import { SecretsModel } from './model'

export const secrets = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, Link: LinkSchema, LinkCollection: LinkCollectionSchema })
  .get('/Secrets', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SecretsModel.GetApplicationSecretsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Application'],
      summary: 'Get all Application secret links',
      description: 'Get all the Application secret links',
      operationId: 'GetApplicationSecrets',
    },
  })
  .post('/Secrets', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SecretsModel.PostApplicationSecretHeaders,
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Application'],
      summary: 'Create a new Application secret',
      description: 'Create new Application secret using auto generated resource location key',
      operationId: 'PostApplicationSecret',
    },
  })
