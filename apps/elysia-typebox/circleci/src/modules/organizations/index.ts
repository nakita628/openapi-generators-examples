import { Elysia } from 'elysia'
import {
  GetUsageExportJobStatusSchema,
  GroupSchema,
  GroupsSchema,
  UsageExportJobSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    GetUsageExportJobStatus: GetUsageExportJobStatusSchema,
    Group: GroupSchema,
    Groups: GroupsSchema,
    UsageExportJob: UsageExportJobSchema,
  })
  .get('/organizations/:org_id/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationGroupsParams,
    query: OrganizationsModel.getOrganizationGroupsQuery,
    response: {
      200: 'Groups',
      403: OrganizationsModel.getOrganizationGroupsResponse403,
      404: OrganizationsModel.getOrganizationGroupsResponse404,
      500: OrganizationsModel.getOrganizationGroupsResponse500,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Groups in an organization',
      description:
        '**CircleCI Server:** Use this endpoint to get the ID of a security group (a GitHub Enterprise team) for a context restriction. Pass the returned `id` as `restriction_value`, with `restriction_type` set to `group`, to [Create context restriction](https://circleci.com/docs/api/v2/index.html#tag/Context/operation/createContextRestriction).\n\nGet all the groups in an organization.',
      operationId: 'getOrganizationGroups',
    },
  })
  .post('/organizations/:org_id/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationGroupParams,
    body: OrganizationsModel.createOrganizationGroupBody,
    response: {
      201: 'Group',
      400: OrganizationsModel.createOrganizationGroupResponse400,
      401: OrganizationsModel.createOrganizationGroupResponse401,
      403: OrganizationsModel.createOrganizationGroupResponse403,
      404: OrganizationsModel.createOrganizationGroupResponse404,
      409: OrganizationsModel.createOrganizationGroupResponse409,
      500: OrganizationsModel.createOrganizationGroupResponse500,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create Groups',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a new group under the organization. Currently only supported for standalone organizations.',
      operationId: 'createOrganizationGroup',
    },
  })
  .get('/organizations/:org_id/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getGroupParams,
    response: {
      200: 'Group',
      403: OrganizationsModel.getGroupResponse403,
      404: OrganizationsModel.getGroupResponse404,
      500: OrganizationsModel.getGroupResponse500,
    },
    detail: {
      tags: ['Groups'],
      summary: 'A group in an organization',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a group in an organization. Currently only supported for standalone organizations.',
      operationId: 'getGroup',
    },
  })
  .delete('/organizations/:org_id/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteGroupParams,
    response: {
      200: OrganizationsModel.deleteGroupResponse200,
      401: OrganizationsModel.deleteGroupResponse401,
      403: OrganizationsModel.deleteGroupResponse403,
      404: OrganizationsModel.deleteGroupResponse404,
      500: OrganizationsModel.deleteGroupResponse500,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a group',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a group in an organization. This will remove all members from the group as well, and the subsequent role grants tied to the group. Currently only supported for standalone organizations.',
      operationId: 'deleteGroup',
    },
  })
  .post('/organizations/:org_id/usage_export_job', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createUsageExportParams,
    body: OrganizationsModel.createUsageExportBody,
    response: {
      201: 'UsageExportJob',
      400: OrganizationsModel.createUsageExportResponse400,
      401: OrganizationsModel.createUsageExportResponse401,
      404: OrganizationsModel.createUsageExportResponse404,
      429: OrganizationsModel.createUsageExportResponse429,
      500: OrganizationsModel.createUsageExportResponse500,
    },
    detail: {
      tags: ['Usage'],
      summary: 'Create a usage export',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nSubmits a request to create a usage export for an organization.',
      operationId: 'createUsageExport',
    },
  })
  .get('/organizations/:org_id/usage_export_job/:usage_export_job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getUsageExportParams,
    response: {
      200: 'GetUsageExportJobStatus',
      400: OrganizationsModel.getUsageExportResponse400,
      401: OrganizationsModel.getUsageExportResponse401,
      404: OrganizationsModel.getUsageExportResponse404,
      429: OrganizationsModel.getUsageExportResponse429,
      500: OrganizationsModel.getUsageExportResponse500,
    },
    detail: {
      tags: ['Usage'],
      summary: 'Get a usage export',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nGets a usage export for an organization.',
      operationId: 'getUsageExport',
    },
  })
