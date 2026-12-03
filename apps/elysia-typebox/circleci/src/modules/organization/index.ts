import { Elysia } from 'elysia'
import { OrganizationModel } from './model'

export const organization = new Elysia()
  .post('/organization', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrganizationModel.createOrganizationBody,
    response: {
      201: OrganizationModel.createOrganizationResponse201,
      default: OrganizationModel.createOrganizationResponsedefault,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Create a new organization',
      description:
        'Create a new organization. For VCS providers (GitHub/Bitbucket), this validates access and syncs org data. For standalone orgs, this creates a new CircleCI organization.',
      operationId: 'createOrganization',
    },
  })
  .get('/organization/:org-slug-or-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.getOrganizationParams,
    response: {
      200: OrganizationModel.getOrganizationResponse200,
      default: OrganizationModel.getOrganizationResponsedefault,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get an organization',
      description: 'Retrieve an organization by slug or ID',
      operationId: 'getOrganization',
    },
  })
  .delete('/organization/:org-slug-or-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.deleteOrganizationParams,
    response: {
      202: OrganizationModel.deleteOrganizationResponse202,
      default: OrganizationModel.deleteOrganizationResponsedefault,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Delete an organization',
      description:
        'Delete an organization. This action will delete all projects including all build data for the organization.',
      operationId: 'deleteOrganization',
    },
  })
  .post('/organization/:org-slug-or-id/project', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.createProjectParams,
    body: OrganizationModel.createProjectBody,
    response: {
      200: OrganizationModel.createProjectResponse200,
      default: OrganizationModel.createProjectResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Create a new project',
      description: 'Create a new project. Works for all organization types.',
      operationId: 'createProject',
    },
  })
  .get('/organization/:org-slug-or-id/url-orb-allow-list', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.listURLOrbAllowListEntriesParams,
    response: {
      200: OrganizationModel.listURLOrbAllowListEntriesResponse200,
      default: OrganizationModel.listURLOrbAllowListEntriesResponsedefault,
    },
    detail: {
      tags: ['Organization'],
      summary: "List the entries in the org's URL Orb allow-list",
      description: "List the entries in the org's URL Orb allow-list",
      operationId: 'listURLOrbAllowListEntries',
    },
  })
  .post('/organization/:org-slug-or-id/url-orb-allow-list', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.createURLOrbAllowListEntryParams,
    body: OrganizationModel.createURLOrbAllowListEntryBody,
    response: {
      200: OrganizationModel.createURLOrbAllowListEntryResponse200,
      default: OrganizationModel.createURLOrbAllowListEntryResponsedefault,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Create a new URL Orb allow-list entry',
      description: 'Create a new URL Orb allow-list entry',
      operationId: 'createURLOrbAllowListEntry',
    },
  })
  .delete(
    '/organization/:org-slug-or-id/url-orb-allow-list/:allow-list-entry-id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.removeURLOrbAllowListEntryParams,
      response: {
        200: OrganizationModel.removeURLOrbAllowListEntryResponse200,
        default: OrganizationModel.removeURLOrbAllowListEntryResponsedefault,
      },
      detail: {
        tags: ['Organization'],
        summary: "Remove an entry from the org's URL orb allow-list",
        description: "Remove an entry from the org's URL orb allow-list",
        operationId: 'removeURLOrbAllowListEntry',
      },
    },
  )
