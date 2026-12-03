import { Elysia, t } from 'elysia'
import {
  CidrBlockAndDescriptionSchema,
  CursorSchema,
  EnvironmentSchema,
  EnvironmentPATCHInputSchema,
  EnvironmentPOSTInputSchema,
  EnvironmentResourcesPOSTInputSchema,
  EnvironmentWithCursorSchema,
  ErrorSchema,
  NetworkIsolationEnabledSchema,
  ProtectedStatusSchema,
} from '../../components/schemas'
import { EnvironmentsModel } from './model'

export const environments = new Elysia()
  .model({
    CidrBlockAndDescription: CidrBlockAndDescriptionSchema,
    Cursor: CursorSchema,
    Environment: EnvironmentSchema,
    EnvironmentPATCHInput: EnvironmentPATCHInputSchema,
    EnvironmentPOSTInput: EnvironmentPOSTInputSchema,
    EnvironmentResourcesPOSTInput: EnvironmentResourcesPOSTInputSchema,
    EnvironmentWithCursor: EnvironmentWithCursorSchema,
    Error: ErrorSchema,
    NetworkIsolationEnabled: NetworkIsolationEnabledSchema,
    ProtectedStatus: ProtectedStatusSchema,
  })
  .get('/environments', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnvironmentsModel.listEnvironmentsQuery,
    response: {
      200: EnvironmentsModel.listEnvironmentsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'List environments',
      description:
        "List a particular project's environments matching the provided filters. If no filters are provided, all environments are returned.\n",
      operationId: 'list-environments',
    },
  })
  .post('/environments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnvironmentPOSTInput',
    response: {
      201: 'Environment',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Create environment',
      description: 'Create a new environment belonging to the project with the provided ID.\n',
      operationId: 'create-environment',
    },
  })
  .get('/environments/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.retrieveEnvironmentParams,
    response: {
      200: 'Environment',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Retrieve environment',
      description: 'Retrieve the environment with the provided ID.',
      operationId: 'retrieve-environment',
    },
  })
  .delete('/environments/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.deleteEnvironmentParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Delete environment',
      description:
        'Delete the environment with the provided ID.\n\nRequires the environment to be empty (i.e., it must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty environment, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the environment in the [Render Dashboard](https://dashboard.render.com).\n',
      operationId: 'delete-environment',
    },
  })
  .patch('/environments/:environmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.updateEnvironmentParams,
    body: 'EnvironmentPATCHInput',
    response: {
      200: 'Environment',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Update environment',
      description: 'Update the details of the environment with the provided ID.',
      operationId: 'update-environment',
    },
  })
  .post('/environments/:environmentId/resources', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.addResourcesToEnvironmentParams,
    body: 'EnvironmentResourcesPOSTInput',
    response: {
      201: 'Environment',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Add resources to environment',
      description: 'Add resources to the environment with the provided ID.\n',
      operationId: 'add-resources-to-environment',
    },
  })
  .delete('/environments/:environmentId/resources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnvironmentsModel.removeResourcesFromEnvironmentParams,
    query: EnvironmentsModel.removeResourcesFromEnvironmentQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Remove resources from environment',
      description: 'Remove resources from the environment with the provided ID.\n',
      operationId: 'remove-resources-from-environment',
    },
  })
