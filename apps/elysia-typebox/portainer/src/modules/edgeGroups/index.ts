import { Elysia, t } from 'elysia'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  EdgegroupsEdgeGroupUpdatePayloadSchema,
  PortainerEdgeGroupSchema,
  PortainerEndpointTypeSchema,
  RoarRoarPortainerEndpointIDSchema,
} from '../../components/schemas'
import { EdgeGroupsModel } from './model'

export const edgeGroups = new Elysia()
  .model({
    EdgegroupsDecoratedEdgeGroup: EdgegroupsDecoratedEdgeGroupSchema,
    EdgegroupsEdgeGroupCreatePayload: EdgegroupsEdgeGroupCreatePayloadSchema,
    EdgegroupsEdgeGroupUpdatePayload: EdgegroupsEdgeGroupUpdatePayloadSchema,
    PortainerEdgeGroup: PortainerEdgeGroupSchema,
    PortainerEndpointType: PortainerEndpointTypeSchema,
    RoarRoarPortainerEndpointID: RoarRoarPortainerEndpointIDSchema,
  })
  .get('/edge_groups', () => { throw new Error('Not implemented') }, {
    response: { 200: EdgeGroupsModel.EdgeGroupListResponse200, 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_groups'],
      summary: 'list EdgeGroups',
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/edge_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EdgegroupsEdgeGroupCreatePayload',
    response: { 200: 'PortainerEdgeGroup', 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_groups'],
      summary: 'Create an EdgeGroup',
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/edge_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeGroupsModel.EdgeGroupInspectParams,
    response: { 200: 'PortainerEdgeGroup', 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_groups'],
      summary: 'Inspects an EdgeGroup',
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/edge_groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EdgeGroupsModel.EdgeGroupUpdateParams,
    body: 'EdgegroupsEdgeGroupUpdatePayload',
    response: { 200: 'PortainerEdgeGroup', 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_groups'],
      summary: 'Updates an EdgeGroup',
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/edge_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeGroupsModel.EdgeGroupDeleteParams,
    response: { 204: t.Void(), 409: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_groups'],
      summary: 'Deletes an EdgeGroup',
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
