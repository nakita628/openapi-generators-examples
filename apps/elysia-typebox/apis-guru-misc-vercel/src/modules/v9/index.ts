import { Elysia, t } from 'elysia'
import { ACLActionSchema, PaginationSchema } from '../../components/schemas'
import { V9Model } from './model'

export const v9 = new Elysia()
  .model({ ACLAction: ACLActionSchema, Pagination: PaginationSchema })
  .get('/v9/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V9Model.getProjectsQuery,
    response: { 200: V9Model.getProjectsResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Retrieve a list of projects',
      description:
        'Allows to retrieve the list of projects of the authenticated user. The list will be paginated and the provided query parameters allow filtering the returned projects.',
      operationId: 'getProjects',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v9/projects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V9Model.createProjectQuery,
    body: V9Model.createProjectBody,
    response: {
      200: V9Model.createProjectResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create a new project',
      description:
        'Allows to create a new project with the provided configuration. It only requires the project `name` but more configuration can be provided to override the defaults.',
      operationId: 'createProject',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v9/projects/:idOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getProjectParams,
    query: V9Model.getProjectQuery,
    response: { 200: V9Model.getProjectResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Find a project by id or name',
      description:
        'Get the information for a specific project by passing either the project `id` or `name` in the URL.',
      operationId: 'getProject',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v9/projects/:idOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.deleteProjectParams,
    query: V9Model.deleteProjectQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Delete a Project',
      description:
        'Delete a specific project by passing either the project `id` or `name` in the URL.',
      operationId: 'deleteProject',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v9/projects/:idOrName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V9Model.updateProjectParams,
    query: V9Model.updateProjectQuery,
    body: V9Model.updateProjectBody,
    response: {
      200: V9Model.updateProjectResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Update an existing project',
      description: 'Update the fields of a project using either its `name` or `id`.',
      operationId: 'updateProject',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v9/projects/:idOrName/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getProjectDomainsParams,
    query: V9Model.getProjectDomainsQuery,
    response: {
      200: V9Model.getProjectDomainsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Retrieve project domains by project by id or name',
      description:
        'Retrieve the domains associated with a given project by passing either the project `id` or `name` in the URL.',
      operationId: 'getProjectDomains',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v9/projects/:idOrName/domains', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V9Model.addProjectDomainParams,
    query: V9Model.addProjectDomainQuery,
    body: V9Model.addProjectDomainBody,
    response: {
      200: V9Model.addProjectDomainResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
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
  .get('/v9/projects/:idOrName/domains/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getProjectDomainParams,
    query: V9Model.getProjectDomainQuery,
    response: {
      200: V9Model.getProjectDomainResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Get a project domain',
      description: 'Get project domain by project id/name and domain name.',
      operationId: 'getProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v9/projects/:idOrName/domains/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.removeProjectDomainParams,
    query: V9Model.removeProjectDomainQuery,
    response: {
      200: V9Model.removeProjectDomainResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Remove a domain from a project',
      description:
        'Remove a domain from a project by passing the domain name and by specifying the project by either passing the project `id` or `name` in the URL.',
      operationId: 'removeProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v9/projects/:idOrName/domains/:domain', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V9Model.updateProjectDomainParams,
    query: V9Model.updateProjectDomainQuery,
    body: V9Model.updateProjectDomainBody,
    response: {
      200: V9Model.updateProjectDomainResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Update a project domain',
      description:
        "Update a project domain's configuration, including the name, git branch and redirect of the domain.",
      operationId: 'updateProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v9/projects/:idOrName/domains/:domain/verify', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.verifyProjectDomainParams,
    query: V9Model.verifyProjectDomainQuery,
    response: { 200: V9Model.verifyProjectDomainResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Verify project domain',
      description:
        "Attempts to verify a project domain with `verified = false` by checking the correctness of the project domain's `verification` challenge.",
      operationId: 'verifyProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v9/projects/:idOrName/env', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.filterProjectEnvsParams,
    query: V9Model.filterProjectEnvsQuery,
    response: {
      200: V9Model.filterProjectEnvsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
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
  .delete('/v9/projects/:idOrName/env/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.removeProjectEnvParams,
    query: V9Model.removeProjectEnvQuery,
    response: {
      200: V9Model.removeProjectEnvResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Remove an environment variable',
      description:
        'Delete a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
      operationId: 'removeProjectEnv',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v9/projects/:idOrName/env/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V9Model.editProjectEnvParams,
    query: V9Model.editProjectEnvQuery,
    body: V9Model.editProjectEnvBody,
    response: {
      200: V9Model.editProjectEnvResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Edit an environment variable',
      description:
        'Edit a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
      operationId: 'editProjectEnv',
      security: [{ bearerToken: [] }],
    },
  })
