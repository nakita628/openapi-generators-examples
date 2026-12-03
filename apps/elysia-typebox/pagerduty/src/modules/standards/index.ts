import { Elysia } from 'elysia'
import {
  StandardSchema,
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
} from '../../components/schemas'
import { StandardsModel } from './model'

export const standards = new Elysia()
  .model({
    Standard: StandardSchema,
    StandardApplied: StandardAppliedSchema,
    StandardInclusionExclusion: StandardInclusionExclusionSchema,
  })
  .get('/standards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StandardsModel.listStandardsQuery,
    headers: StandardsModel.listStandardsHeaders,
    response: {
      200: StandardsModel.listStandardsResponse200,
      401: StandardsModel.listStandardsResponse401,
      403: StandardsModel.listStandardsResponse403,
      429: StandardsModel.listStandardsResponse429,
    },
    detail: {
      tags: ['Standards'],
      summary: 'List Standards',
      description: 'Get all standards of an account.\n\nScoped OAuth requires: `standards.read`\n',
      operationId: 'listStandards',
    },
  })
  .put('/standards/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StandardsModel.updateStandardParams,
    headers: StandardsModel.updateStandardHeaders,
    body: StandardsModel.updateStandardBody,
    response: {
      200: 'Standard',
      400: StandardsModel.updateStandardResponse400,
      401: StandardsModel.updateStandardResponse401,
      403: StandardsModel.updateStandardResponse403,
      429: StandardsModel.updateStandardResponse429,
    },
    detail: {
      tags: ['Standards'],
      summary: 'Update a standard',
      description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
      operationId: 'updateStandard',
    },
  })
  .get('/standards/scores/:resource_type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StandardsModel.listResourceStandardsManyServicesParams,
    query: StandardsModel.listResourceStandardsManyServicesQuery,
    headers: StandardsModel.listResourceStandardsManyServicesHeaders,
    response: {
      200: StandardsModel.listResourceStandardsManyServicesResponse200,
      401: StandardsModel.listResourceStandardsManyServicesResponse401,
      403: StandardsModel.listResourceStandardsManyServicesResponse403,
      429: StandardsModel.listResourceStandardsManyServicesResponse429,
    },
    detail: {
      tags: ['Standards'],
      summary: "List resources' standards scores",
      description:
        'List standards applied to a set of resources\n\nScoped OAuth requires: `standards.read`\n',
      operationId: 'listResourceStandardsManyServices',
    },
  })
  .get('/standards/scores/:resource_type/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StandardsModel.listResourceStandardsParams,
    headers: StandardsModel.listResourceStandardsHeaders,
    response: {
      200: 'StandardApplied',
      401: StandardsModel.listResourceStandardsResponse401,
      403: StandardsModel.listResourceStandardsResponse403,
      429: StandardsModel.listResourceStandardsResponse429,
    },
    detail: {
      tags: ['Standards'],
      summary: "List a resource's standards scores",
      description:
        'List standards applied to a specific resource\n\nScoped OAuth requires: `standards.read`\n',
      operationId: 'listResourceStandards',
    },
  })
