import { Elysia, t } from 'elysia'
import {
  EndpointgroupsEndpointGroupResponseSchema,
  EndpointgroupsEndpointGroupTypeInfoSchema,
  EndpointgroupsEndpointGroupCreatePayloadSchema,
  EndpointgroupsEndpointGroupUpdatePayloadSchema,
  PortainerAccessPolicySchema,
  PortainerEndpointGroupSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
} from '../../components/schemas'
import { EndpointGroupsModel } from './model'

export const endpointGroups = new Elysia()
  .model({
    EndpointgroupsEndpointGroupResponse: EndpointgroupsEndpointGroupResponseSchema,
    EndpointgroupsEndpointGroupTypeInfo: EndpointgroupsEndpointGroupTypeInfoSchema,
    EndpointgroupsEndpointGroupCreatePayload: EndpointgroupsEndpointGroupCreatePayloadSchema,
    EndpointgroupsEndpointGroupUpdatePayload: EndpointgroupsEndpointGroupUpdatePayloadSchema,
    PortainerAccessPolicy: PortainerAccessPolicySchema,
    PortainerEndpointGroup: PortainerEndpointGroupSchema,
    PortainerTeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    PortainerUserAccessPolicies: PortainerUserAccessPoliciesSchema,
  })
  .get('/endpoint_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointGroupsModel.EndpointGroupListQuery,
    response: { 200: EndpointGroupsModel.EndpointGroupListResponse200, 500: t.Void() },
    detail: {
      tags: ['endpoint_groups'],
      summary: 'List Environment(Endpoint) groups',
      description:
        'List all environment(endpoint) groups based on the current user authorizations. Will\nreturn all environment(endpoint) groups if using an administrator account otherwise it will\nonly return authorized environment(endpoint) groups.\n**Access policy**: restricted',
      operationId: 'EndpointGroupList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/endpoint_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndpointgroupsEndpointGroupCreatePayload',
    response: { 200: 'PortainerEndpointGroup', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoint_groups'],
      summary: 'Create an Environment(Endpoint) Group',
      description: 'Create a new environment(endpoint) group.\n**Access policy**: administrator',
      operationId: 'postEndpoint_groups',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/endpoint_groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointGroupsModel.getEndpoint_groupsByIdParams,
    query: EndpointGroupsModel.getEndpoint_groupsByIdQuery,
    response: {
      200: 'EndpointgroupsEndpointGroupResponse',
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['endpoint_groups'],
      summary: 'Inspect an Environment(Endpoint) group',
      description:
        'Retrieve details abont an environment(endpoint) group.\n**Access policy**: administrator',
      operationId: 'getEndpoint_groupsById',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/endpoint_groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointGroupsModel.EndpointGroupUpdateParams,
    body: 'EndpointgroupsEndpointGroupUpdatePayload',
    response: {
      200: 'PortainerEndpointGroup',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['endpoint_groups'],
      summary: 'Update an environment(endpoint) group',
      description: 'Update an environment(endpoint) group.\n**Access policy**: administrator',
      operationId: 'EndpointGroupUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/endpoint_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointGroupsModel.EndpointGroupDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoint_groups'],
      summary: 'Remove an environment(endpoint) group',
      description: 'Remove an environment(endpoint) group.\n**Access policy**: administrator',
      operationId: 'EndpointGroupDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/endpoint_groups/:id/endpoints/:endpointId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointGroupsModel.EndpointGroupAddEndpointParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoint_groups'],
      summary: 'Add an environment(endpoint) to an environment(endpoint) group',
      description:
        'Add an environment(endpoint) to an environment(endpoint) group\n**Access policy**: administrator',
      operationId: 'EndpointGroupAddEndpoint',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/endpoint_groups/:id/endpoints/:endpointId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointGroupsModel.EndpointGroupDeleteEndpointParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoint_groups'],
      summary: 'Removes environment(endpoint) from an environment(endpoint) group',
      description: '**Access policy**: administrator',
      operationId: 'EndpointGroupDeleteEndpoint',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
