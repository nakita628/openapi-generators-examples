import { Elysia } from 'elysia'
import {
  ContextSchema,
  ContextCreatedSchema,
  ContextListSchema,
  ContextProjectRestrictionsListSchema,
  DeleteContextResponseSchema,
  DeleteEnvVarSchema,
  EnvVarListSchema,
  RestrictionCreatedSchema,
  RestrictionDeletedSchema,
  UpdateEnvVarSchema,
} from '../../components/schemas'
import { ContextModel } from './model'

export const context = new Elysia()
  .model({
    Context: ContextSchema,
    ContextCreated: ContextCreatedSchema,
    ContextList: ContextListSchema,
    ContextProjectRestrictionsList: ContextProjectRestrictionsListSchema,
    DeleteContextResponse: DeleteContextResponseSchema,
    DeleteEnvVar: DeleteEnvVarSchema,
    EnvVarList: EnvVarListSchema,
    RestrictionCreated: RestrictionCreatedSchema,
    RestrictionDeleted: RestrictionDeletedSchema,
    UpdateEnvVar: UpdateEnvVarSchema,
  })
  .get('/context', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContextModel.listContextsQuery,
    response: {
      200: 'ContextList',
      401: ContextModel.listContextsResponse401,
      404: ContextModel.listContextsResponse404,
      429: ContextModel.listContextsResponse429,
      500: ContextModel.listContextsResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'List contexts',
      description: 'List all contexts for an owner.',
      operationId: 'listContexts',
    },
  })
  .post('/context', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContextCreated',
    response: {
      200: ContextModel.createContextResponse200,
      401: ContextModel.createContextResponse401,
      404: ContextModel.createContextResponse404,
      429: ContextModel.createContextResponse429,
      500: ContextModel.createContextResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Create a new context',
      description: 'Creates a new context in the specified organization.',
      operationId: 'createContext',
    },
  })
  .get('/context/:context_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContextModel.getContextParams,
    response: {
      200: 'Context',
      401: ContextModel.getContextResponse401,
      404: ContextModel.getContextResponse404,
      429: ContextModel.getContextResponse429,
      500: ContextModel.getContextResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Get a context',
      description: 'Returns basic information about a context.',
      operationId: 'getContext',
    },
  })
  .delete('/context/:context_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContextModel.deleteContextParams,
    response: {
      200: 'DeleteContextResponse',
      401: ContextModel.deleteContextResponse401,
      404: ContextModel.deleteContextResponse404,
      429: ContextModel.deleteContextResponse429,
      500: ContextModel.deleteContextResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Delete a context',
      description:
        'Delete a context by its ID. Will also delete all environment variables inside the context.',
      operationId: 'deleteContext',
    },
  })
  .get('/context/:context_id/environment-variable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContextModel.listEnvironmentVariablesFromContextParams,
    query: ContextModel.listEnvironmentVariablesFromContextQuery,
    response: {
      200: 'EnvVarList',
      401: ContextModel.listEnvironmentVariablesFromContextResponse401,
      404: ContextModel.listEnvironmentVariablesFromContextResponse404,
      429: ContextModel.listEnvironmentVariablesFromContextResponse429,
      500: ContextModel.listEnvironmentVariablesFromContextResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'List environment variables',
      description:
        'List information about environment variables in a context, not including their values.',
      operationId: 'listEnvironmentVariablesFromContext',
    },
  })
  .put('/context/:context_id/environment-variable/:env_var_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContextModel.addEnvironmentVariableToContextParams,
    body: ContextModel.addEnvironmentVariableToContextBody,
    response: {
      200: 'UpdateEnvVar',
      401: ContextModel.addEnvironmentVariableToContextResponse401,
      404: ContextModel.addEnvironmentVariableToContextResponse404,
      429: ContextModel.addEnvironmentVariableToContextResponse429,
      500: ContextModel.addEnvironmentVariableToContextResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Add or update an environment variable',
      description:
        'Create or update an environment variable within a context. Returns information about the environment variable, not including its value.',
      operationId: 'addEnvironmentVariableToContext',
    },
  })
  .delete('/context/:context_id/environment-variable/:env_var_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContextModel.deleteEnvironmentVariableFromContextParams,
    response: {
      200: 'DeleteEnvVar',
      401: ContextModel.deleteEnvironmentVariableFromContextResponse401,
      404: ContextModel.deleteEnvironmentVariableFromContextResponse404,
      429: ContextModel.deleteEnvironmentVariableFromContextResponse429,
      500: ContextModel.deleteEnvironmentVariableFromContextResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Remove an environment variable',
      description: 'Delete an environment variable from a context.',
      operationId: 'deleteEnvironmentVariableFromContext',
    },
  })
  .get('/context/:context_id/restrictions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContextModel.getContextRestrictionsParams,
    response: {
      200: 'ContextProjectRestrictionsList',
      400: ContextModel.getContextRestrictionsResponse400,
      401: ContextModel.getContextRestrictionsResponse401,
      404: ContextModel.getContextRestrictionsResponse404,
      429: ContextModel.getContextRestrictionsResponse429,
      500: ContextModel.getContextRestrictionsResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Get context restrictions',
      description: 'Gets a list of project and expression restrictions associated with a context.',
      operationId: 'getContextRestrictions',
    },
  })
  .post('/context/:context_id/restrictions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContextModel.createContextRestrictionParams,
    body: ContextModel.createContextRestrictionBody,
    response: {
      201: 'RestrictionCreated',
      400: ContextModel.createContextRestrictionResponse400,
      401: ContextModel.createContextRestrictionResponse401,
      404: ContextModel.createContextRestrictionResponse404,
      409: ContextModel.createContextRestrictionResponse409,
      429: ContextModel.createContextRestrictionResponse429,
      500: ContextModel.createContextRestrictionResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Create context restriction',
      description: 'Creates project or expression restriction on a context.',
      operationId: 'createContextRestriction',
    },
  })
  .delete('/context/:context_id/restrictions/:restriction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContextModel.deleteContextRestrictionParams,
    response: {
      200: 'RestrictionDeleted',
      400: ContextModel.deleteContextRestrictionResponse400,
      401: ContextModel.deleteContextRestrictionResponse401,
      404: ContextModel.deleteContextRestrictionResponse404,
      429: ContextModel.deleteContextRestrictionResponse429,
      500: ContextModel.deleteContextRestrictionResponse500,
    },
    detail: {
      tags: ['Context'],
      summary: 'Delete context restriction',
      description: 'Deletes a project, expression or group restriction from a context.',
      operationId: 'deleteContextRestriction',
    },
  })
