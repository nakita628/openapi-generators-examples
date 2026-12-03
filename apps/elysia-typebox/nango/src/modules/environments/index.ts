import { Elysia, t } from 'elysia'
import { StdErrorSchema } from '../../components/schemas'
import { EnvironmentsModel } from './model'

export const environments = new Elysia()
  .model({ StdError: StdErrorSchema })
  .get('/environments', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnvironmentsModel.getEnvironmentsQuery,
    response: {
      200: EnvironmentsModel.getEnvironmentsResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'List environments',
      description:
        'List environments in the authenticated account. Optionally filter by an exact environment name.',
      operationId: 'getEnvironments',
    },
  })
  .post('/environments', ({ body }) => { throw new Error('Not implemented') }, {
    body: EnvironmentsModel.postEnvironmentsBody,
    response: {
      200: EnvironmentsModel.postEnvironmentsResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      409: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Create an environment',
      description: 'Create a new environment',
      operationId: 'postEnvironments',
    },
  })
  .get('/environments/:environmentUuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.getEnvironmentsByEnvironmentUuidParams,
    query: EnvironmentsModel.getEnvironmentsByEnvironmentUuidQuery,
    response: {
      200: EnvironmentsModel.getEnvironmentsByEnvironmentUuidResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get an environment',
      description: "Retrieve an environment's configuration.",
      operationId: 'getEnvironmentsByEnvironmentUuid',
    },
  })
  .delete('/environments/:environmentUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.deleteEnvironmentsByEnvironmentUuidParams,
    response: { 204: t.Void(), 400: 'StdError', 401: 'StdError', 403: 'StdError', 404: 'StdError' },
    detail: {
      tags: [],
      summary: 'Delete an environment',
      description: 'Delete an environment',
      operationId: 'deleteEnvironmentsByEnvironmentUuid',
    },
  })
  .patch('/environments/:environmentUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.updateEnvironmentParams,
    body: EnvironmentsModel.updateEnvironmentBody,
    response: {
      200: EnvironmentsModel.updateEnvironmentResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      409: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Update an environment',
      description: 'Update an environment',
      operationId: 'updateEnvironment',
    },
  })
  .get('/environments/:environmentUuid/api-keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.getEnvironmentsByEnvironmentUuidApiKeysParams,
    query: EnvironmentsModel.getEnvironmentsByEnvironmentUuidApiKeysQuery,
    response: {
      200: EnvironmentsModel.getEnvironmentsByEnvironmentUuidApiKeysResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'List environment API keys',
      description: 'Returns a list of Environment API keys in an environment.',
      operationId: 'getEnvironmentsByEnvironmentUuidApiKeys',
    },
  })
  .post('/environments/:environmentUuid/api-keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.postEnvironmentsByEnvironmentUuidApiKeysParams,
    body: EnvironmentsModel.postEnvironmentsByEnvironmentUuidApiKeysBody,
    response: {
      200: EnvironmentsModel.postEnvironmentsByEnvironmentUuidApiKeysResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      409: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Create an environment API key',
      description: 'Create a new environment API key',
      operationId: 'postEnvironmentsByEnvironmentUuidApiKeys',
    },
  })
  .get('/environments/:environmentUuid/api-keys/:keyUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.getEnvironmentsByEnvironmentUuidApiKeysByKeyUuidParams,
    response: {
      200: EnvironmentsModel.getEnvironmentsByEnvironmentUuidApiKeysByKeyUuidResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get an environment API key',
      description: 'Retrieve an Environment API key, including its secret.',
      operationId: 'getEnvironmentsByEnvironmentUuidApiKeysByKeyUuid',
    },
  })
  .delete('/environments/:environmentUuid/api-keys/:keyUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.deleteEnvironmentsByEnvironmentUuidApiKeysByKeyUuidParams,
    response: {
      200: EnvironmentsModel.deleteEnvironmentsByEnvironmentUuidApiKeysByKeyUuidResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Delete an environment API key',
      description: 'Delete an environment API key',
      operationId: 'deleteEnvironmentsByEnvironmentUuidApiKeysByKeyUuid',
    },
  })
  .patch('/environments/:environmentUuid/api-keys/:keyUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.patchEnvironmentsByEnvironmentUuidApiKeysByKeyUuidParams,
    body: EnvironmentsModel.patchEnvironmentsByEnvironmentUuidApiKeysByKeyUuidBody,
    response: {
      200: EnvironmentsModel.patchEnvironmentsByEnvironmentUuidApiKeysByKeyUuidResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      409: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Update an environment API key',
      description:
        'Change the display name and/or scopes of an Environment API key. Requires an Account API key with the `account:environments:api_keys:update` scope.',
      operationId: 'patchEnvironmentsByEnvironmentUuidApiKeysByKeyUuid',
    },
  })
