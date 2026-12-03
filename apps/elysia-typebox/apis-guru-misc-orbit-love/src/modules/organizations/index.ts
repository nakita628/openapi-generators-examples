import { Elysia, t } from 'elysia'
import { OrganizationSchema } from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({ Organization: OrganizationSchema })
  .get('/:workspace_slug/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getByWorkspace_slugOrganizationsParams,
    query: OrganizationsModel.getByWorkspace_slugOrganizationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'List organizations in a workspace',
      operationId: 'getByWorkspace_slugOrganizations',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/organizations/:organization_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getByWorkspace_slugOrganizationsByOrganization_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Get an organization',
      operationId: 'getByWorkspace_slugOrganizationsByOrganization_id',
      security: [{ bearer: [] }],
    },
  })
  .put('/:workspace_slug/organizations/:organization_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.putByWorkspace_slugOrganizationsByOrganization_idParams,
    body: 'Organization',
    response: { 204: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Update an organization',
      operationId: 'putByWorkspace_slugOrganizationsByOrganization_id',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/organizations/:organization_id/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getByWorkspace_slugOrganizationsByOrganization_idActivitiesParams,
    query: OrganizationsModel.getByWorkspace_slugOrganizationsByOrganization_idActivitiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'List member activities in an organization',
      operationId: 'getByWorkspace_slugOrganizationsByOrganization_idActivities',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/organizations/:organization_id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getByWorkspace_slugOrganizationsByOrganization_idMembersParams,
    query: OrganizationsModel.getByWorkspace_slugOrganizationsByOrganization_idMembersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'List members in an organization',
      operationId: 'getByWorkspace_slugOrganizationsByOrganization_idMembers',
      security: [{ bearer: [] }],
    },
  })
