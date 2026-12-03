import { Elysia, t } from 'elysia'
import { ACLActionSchema, PaginationSchema } from '../../components/schemas'
import { V9Model } from './model'

export const v9 = new Elysia()
  .model({ ACLAction: ACLActionSchema, Pagination: PaginationSchema })
  .get('/v9/domains/:domain/verification', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getDomainVerificationRecordParams,
    query: V9Model.getDomainVerificationRecordQuery,
    response: {
      200: V9Model.getDomainVerificationRecordResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'Get Domain Verification Record',
      description:
        'Get the TXT verification record needed to claim ownership of a domain for the authenticated team. The caller must add this TXT record to `_vercel.{domain}` in their DNS configuration, then call POST /domains/:domain/claim to complete the ownership transfer. Records expire at the returned expiresAt (at most 24 hours) or when ownership changes.',
      operationId: 'getDomainVerificationRecord',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v9/domains/:domain/claim', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.claimDomainOwnershipParams,
    query: V9Model.claimDomainOwnershipQuery,
    response: {
      200: V9Model.claimDomainOwnershipResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'Claim Domain Ownership',
      description:
        "Claim ownership of a domain for the authenticated team by verifying a TXT record. The caller must first add a TXT record to `_vercel.{domain}` (obtained from GET /domains/:domain/verification), then call this endpoint to complete the ownership transfer. Proof must be unexpired and issued for the domain's current ownership. If the TXT record is verified, the domain ownership will be transferred to the caller's team, even if the domain is currently owned by another user or team.",
      operationId: 'claimDomainOwnership',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v9/projects/:idOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getProjectParams,
    query: V9Model.getProjectQuery,
    response: {
      200: V9Model.getProjectResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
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
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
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
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      428: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Update an existing project',
      description: 'Update the fields of a project using either its `name` or `id`.',
      operationId: 'updateProject',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v9/projects/:idOrName/custom-environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getProjectsByIdOrNameCustomEnvironmentsParams,
    query: V9Model.getProjectsByIdOrNameCustomEnvironmentsQuery,
    response: {
      200: V9Model.getProjectsByIdOrNameCustomEnvironmentsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Retrieve custom environments',
      description:
        "Retrieve custom environments for the project. Must not be named 'Production' or 'Preview'.",
      operationId: 'getProjectsByIdOrNameCustomEnvironments',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v9/projects/:idOrName/custom-environments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V9Model.createCustomEnvironmentParams,
    query: V9Model.createCustomEnvironmentQuery,
    body: V9Model.createCustomEnvironmentBody,
    response: {
      201: V9Model.createCustomEnvironmentResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Create a custom environment for the current project.',
      description:
        "Creates a custom environment for the current project. Cannot be named 'Production' or 'Preview'.",
      operationId: 'createCustomEnvironment',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V9Model.getCustomEnvironmentParams,
      query: V9Model.getCustomEnvironmentQuery,
      response: {
        200: V9Model.getCustomEnvironmentResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['environment'],
        summary: 'Retrieve a custom environment',
        description:
          "Retrieve a custom environment for the project. Must not be named 'Production' or 'Preview'.",
        operationId: 'getCustomEnvironment',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .delete(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V9Model.removeCustomEnvironmentParams,
      query: V9Model.removeCustomEnvironmentQuery,
      body: V9Model.removeCustomEnvironmentBody,
      response: {
        200: V9Model.removeCustomEnvironmentResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['environment'],
        summary: 'Remove a custom environment',
        description:
          "Remove a custom environment for the project. Must not be named 'Production' or 'Preview'.",
        operationId: 'removeCustomEnvironment',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V9Model.updateCustomEnvironmentParams,
      query: V9Model.updateCustomEnvironmentQuery,
      body: V9Model.updateCustomEnvironmentBody,
      response: {
        200: V9Model.updateCustomEnvironmentResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['environment'],
        summary: 'Update a custom environment',
        description:
          "Update a custom environment for the project. Must not be named 'Production' or 'Preview'.",
        operationId: 'updateCustomEnvironment',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v9/projects/:idOrName/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getProjectDomainsParams,
    query: V9Model.getProjectDomainsQuery,
    response: {
      200: V9Model.getProjectDomainsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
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
  .get('/v9/projects/:idOrName/domains/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.getProjectDomainParams,
    query: V9Model.getProjectDomainQuery,
    response: {
      200: V9Model.getProjectDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Get a project domain',
      description: 'Get project domain by project id/name and domain name.',
      operationId: 'getProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v9/projects/:idOrName/domains/:domain', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V9Model.removeProjectDomainParams,
    query: V9Model.removeProjectDomainQuery,
    body: V9Model.removeProjectDomainBody,
    response: {
      200: V9Model.removeProjectDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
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
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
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
    response: {
      200: V9Model.verifyProjectDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Verify project domain',
      description:
        "Attempts to verify a project domain with `verified = false` by checking the correctness of the project domain's `verification` challenge.",
      operationId: 'verifyProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v9/projects/:idOrName/env/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V9Model.removeProjectEnvParams,
    query: V9Model.removeProjectEnvQuery,
    response: {
      200: V9Model.removeProjectEnvResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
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
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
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
