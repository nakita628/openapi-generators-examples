import { Elysia, t } from 'elysia'
import { ACLActionSchema, PaginationSchema } from '../../components/schemas'
import { V10Model } from './model'

export const v10 = new Elysia()
  .model({ ACLAction: ACLActionSchema, Pagination: PaginationSchema })
  .get('/v10/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V10Model.getProjectsQuery,
    response: {
      200: V10Model.getProjectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Retrieve a list of projects',
      description:
        'Allows to retrieve the list of projects of the authenticated user or team. The list will be paginated and the provided query parameters allow filtering the returned projects.',
      operationId: 'getProjects',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v10/projects/:projectId/domains', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V10Model.addProjectDomainParams,
    query: V10Model.addProjectDomainQuery,
    body: V10Model.addProjectDomainBody,
    response: {
      200: V10Model.addProjectDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Add a domain to a project',
      description:
        'Add a domain to the project by passing its domain name and by specifying the project by either passing the project `id` or `name` in the URL. If the domain is not yet verified to be used on this project, the request will return `verified = false`, and the domain will need to be verified according to the `verification` challenge via `POST /projects/:idOrName/domains/:domain/verify`. If the domain already exists on the project, the request will fail with a `400` status code.',
      operationId: 'addProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v10/projects/:projectId/env', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V10Model.filterProjectEnvsParams,
    query: V10Model.filterProjectEnvsQuery,
    response: {
      200: V10Model.filterProjectEnvsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Retrieve the environment variables of a project by id or name',
      description:
        'Retrieve the environment variables for a given project by passing either the project `id` or `name` in the URL.',
      operationId: 'filterProjectEnvs',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v10/projects/:projectId/env', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V10Model.createProjectEnvParams,
    query: V10Model.createProjectEnvQuery,
    body: V10Model.createProjectEnvBody,
    response: {
      201: V10Model.createProjectEnvResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create one or more environment variables',
      description:
        "Create one or more environment variables for a project by passing its `key`, `value`, `type` and `target` and by specifying the project by either passing the project `id` or `name` in the URL. If you include `upsert=true` as a query parameter, a new environment variable will not be created if it already exists but, the existing variable's value will be updated.",
      operationId: 'createProjectEnv',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v10/projects/:projectId/promote/:deploymentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V10Model.requestPromoteParams,
    query: V10Model.requestPromoteQuery,
    response: {
      201: t.Void(),
      202: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Point production traffic to a given deployment',
      description:
        'Promotes a deployment to production without a rebuild. This endpoint promotes only deployments with `target: "production"`. If the deployment has a different `target` (such as a preview deployment where `target` is `null`), the API returns `422` (`unprocessable_entity`). To deploy a preview to production, send `POST /v13/deployments` with `name`, `target: "production"`, and the preview ID as `deploymentId`. That request builds the deployment again with your production environment.',
      operationId: 'requestPromote',
      security: [{ bearerToken: [] }],
    },
  })
