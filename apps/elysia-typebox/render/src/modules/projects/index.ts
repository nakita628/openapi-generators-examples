import { Elysia, t } from 'elysia'
import {
  CidrBlockAndDescriptionSchema,
  CursorSchema,
  ErrorSchema,
  NetworkIsolationEnabledSchema,
  OwnerSchema,
  ProjectSchema,
  ProjectPATCHInputSchema,
  ProjectPOSTEnvironmentInputSchema,
  ProjectPOSTInputSchema,
  ProjectWithCursorSchema,
  ProtectedStatusSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    CidrBlockAndDescription: CidrBlockAndDescriptionSchema,
    Cursor: CursorSchema,
    Error: ErrorSchema,
    NetworkIsolationEnabled: NetworkIsolationEnabledSchema,
    Owner: OwnerSchema,
    Project: ProjectSchema,
    ProjectPATCHInput: ProjectPATCHInputSchema,
    ProjectPOSTEnvironmentInput: ProjectPOSTEnvironmentInputSchema,
    ProjectPOSTInput: ProjectPOSTInputSchema,
    ProjectWithCursor: ProjectWithCursorSchema,
    ProtectedStatus: ProtectedStatusSchema,
  })
  .get('/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.listProjectsQuery,
    response: {
      200: ProjectsModel.listProjectsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'List projects',
      description:
        'List projects matching the provided filters. If no filters are provided, all projects are returned.\n',
      operationId: 'list-projects',
    },
  })
  .post('/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectPOSTInput',
    response: {
      201: 'Project',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Create project',
      description: 'Create a new project.\n',
      operationId: 'create-project',
    },
  })
  .get('/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.retrieveProjectParams,
    response: {
      200: 'Project',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Retrieve Project',
      description: 'Retrieve the project with the provided ID.\n',
      operationId: 'retrieve-project',
    },
  })
  .delete('/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectParams,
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
      summary: 'Delete project',
      description:
        "Delete the project with the provided ID.\n\nRequires _all_ of the project's environments to be empty (i.e., they must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty project, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the project in the [Render Dashboard](https://dashboard.render.com).\n",
      operationId: 'delete-project',
    },
  })
  .patch('/projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectParams,
    body: 'ProjectPATCHInput',
    response: {
      200: 'Project',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Projects & Environments'],
      summary: 'Update project',
      description:
        'Update the details of a project.\n\nTo update the details of a particular _environment_ in the project, instead use the [Update environment](https://api-docs.render.com/reference/update-environment) endpoint.\n',
      operationId: 'update-project',
    },
  })
