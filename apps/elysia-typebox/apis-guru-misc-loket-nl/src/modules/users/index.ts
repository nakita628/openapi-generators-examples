import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .put('/users/applicationsets/:applicationSetId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PutUserApplicationSetByApplicationSetIdParams,
    headers: UsersModel.PutUserApplicationSetByApplicationSetIdHeaders,
    response: {
      200: t.Void(),
      400: UsersModel.PutUserApplicationSetByApplicationSetIdResponse400,
      401: UsersModel.PutUserApplicationSetByApplicationSetIdResponse401,
      403: UsersModel.PutUserApplicationSetByApplicationSetIdResponse403,
      404: t.Void(),
      409: UsersModel.PutUserApplicationSetByApplicationSetIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'Edit the details of an applicationset for a user',
      description:
        '__Activity name:__ PutUserApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
      operationId: 'PutUserApplicationSetByApplicationSetId',
    },
  })
  .delete('/users/applicationsets/:applicationSetId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserApplicationSetByApplicationSetIdParams,
    headers: UsersModel.DeleteUserApplicationSetByApplicationSetIdHeaders,
    response: {
      200: UsersModel.DeleteUserApplicationSetByApplicationSetIdResponse200,
      400: UsersModel.DeleteUserApplicationSetByApplicationSetIdResponse400,
      401: UsersModel.DeleteUserApplicationSetByApplicationSetIdResponse401,
      403: UsersModel.DeleteUserApplicationSetByApplicationSetIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'Delete a specific applicationset for a user',
      description:
        '__Activity name:__ DeleteUserApplicationSetByApplicationSetId\n\nDelete an applicationset for the user\n',
      operationId: 'DeleteUserApplicationSetByApplicationSetId',
    },
  })
  .get('/users/initiatedworkflows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.GetInitiatedWorkflowsByBearerTokenQuery,
    headers: UsersModel.GetInitiatedWorkflowsByBearerTokenHeaders,
    response: {
      200: t.Void(),
      400: UsersModel.GetInitiatedWorkflowsByBearerTokenResponse400,
      401: UsersModel.GetInitiatedWorkflowsByBearerTokenResponse401,
      403: UsersModel.GetInitiatedWorkflowsByBearerTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Workflows initiated by the user',
      description:
        '__Activity name:__ GetInitiatedWorkflowsByBearerToken\n    \n\nGet the workflows that are initiated by the user.\n',
      operationId: 'GetInitiatedWorkflowsByBearerToken',
    },
  })
  .get('/users/integrations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.GetIntegrationsByBearerTokenHeaders,
    response: {
      200: t.Void(),
      400: UsersModel.GetIntegrationsByBearerTokenResponse400,
      401: UsersModel.GetIntegrationsByBearerTokenResponse401,
      403: UsersModel.GetIntegrationsByBearerTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'List of all the integrations for the logon user',
      description:
        '__Activity name:__ GetIntegrationsByBearerToken\n    \n\nList of all the integrations for the logon user\n',
      operationId: 'GetIntegrationsByBearerToken',
    },
  })
  .get('/users/:userId/applicationsets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetApplicationsetsByUserIdParams,
    query: UsersModel.GetApplicationsetsByUserIdQuery,
    headers: UsersModel.GetApplicationsetsByUserIdHeaders,
    response: {
      200: t.Void(),
      400: UsersModel.GetApplicationsetsByUserIdResponse400,
      401: UsersModel.GetApplicationsetsByUserIdResponse401,
      403: UsersModel.GetApplicationsetsByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'List of applicationsets for a user',
      description:
        '__Activity name:__ GetApplicationsetsByUserId\n    \n\nGet the list of Applicationsets for a user. \n',
      operationId: 'GetApplicationsetsByUserId',
    },
  })
  .post('/users/:userId/applicationsets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PostApplicationSetByUserIdParams,
    headers: UsersModel.PostApplicationSetByUserIdHeaders,
    response: {
      201: t.Void(),
      400: UsersModel.PostApplicationSetByUserIdResponse400,
      401: UsersModel.PostApplicationSetByUserIdResponse401,
      403: UsersModel.PostApplicationSetByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'Create an applicationset for a user',
      description:
        '__Activity name:__ PostApplicationSetByUserId\n    \n\nCreate an applicationset for a user.\n',
      operationId: 'PostApplicationSetByUserId',
    },
  })
  .get('/users/:userId/yourcampusurl', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetYourcampusUrlByUserIdParams,
    headers: UsersModel.GetYourcampusUrlByUserIdHeaders,
    response: {
      200: t.Void(),
      400: UsersModel.GetYourcampusUrlByUserIdResponse400,
      401: UsersModel.GetYourcampusUrlByUserIdResponse401,
      403: UsersModel.GetYourcampusUrlByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee benefits'],
      summary: 'Get Yourcampus URL for a user',
      description:
        '__Activity name :__ GetYourcampusUrlByUserId\n\nGet a URL to access the Yourcampus portal for a user\n',
      operationId: 'GetYourcampusUrlByUserId',
    },
  })
