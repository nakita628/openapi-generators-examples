import { Elysia } from 'elysia'
import { AppPostSchema, AppResponseSchema, ErrorSchema } from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({ AppPost: AppPostSchema, AppResponse: AppResponseSchema, Error: ErrorSchema })
  .get('/accounts/:account_id/apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccount_idAppsParams,
    response: {
      200: AccountsModel.getAccountsByAccount_idAppsResponse200,
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['apps'],
      summary: 'Lists apps',
      description: 'List all applications for the specified account ID.',
      operationId: 'getAccountsByAccount_idApps',
      security: [{ bearer_auth: [] }],
    },
  })
  .post('/accounts/:account_id/apps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.postAccountsByAccount_idAppsParams,
    body: 'AppPost',
    response: {
      201: 'AppResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['apps'],
      summary: 'Creates an app',
      description: 'Creates an application with the specified properties.',
      operationId: 'postAccountsByAccount_idApps',
      security: [{ bearer_auth: [] }],
    },
  })
