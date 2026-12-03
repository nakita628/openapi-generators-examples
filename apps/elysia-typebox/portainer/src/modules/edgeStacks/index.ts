import { Elysia, t } from 'elysia'
import {
  EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
  EdgestacksEdgeStackFromStringPayloadSchema,
  EdgestacksStackFileResponseSchema,
  EdgestacksUpdateEdgeStackPayloadSchema,
  EdgestacksUpdateStatusPayloadSchema,
  PortainerEdgeStackSchema,
  PortainerEdgeStackDeploymentStatusSchema,
  PortainerEdgeStackDeploymentTypeSchema,
  PortainerEdgeStackStatusSchema,
  PortainerEdgeStackStatusDetailsSchema,
  PortainerEdgeStackStatusTypeSchema,
  PortainerStackDeploymentInfoSchema,
} from '../../components/schemas'
import { EdgeStacksModel } from './model'

export const edgeStacks = new Elysia()
  .model({
    EdgestacksEdgeStackFromGitRepositoryPayload: EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
    EdgestacksEdgeStackFromStringPayload: EdgestacksEdgeStackFromStringPayloadSchema,
    EdgestacksStackFileResponse: EdgestacksStackFileResponseSchema,
    EdgestacksUpdateEdgeStackPayload: EdgestacksUpdateEdgeStackPayloadSchema,
    EdgestacksUpdateStatusPayload: EdgestacksUpdateStatusPayloadSchema,
    PortainerEdgeStack: PortainerEdgeStackSchema,
    PortainerEdgeStackDeploymentStatus: PortainerEdgeStackDeploymentStatusSchema,
    PortainerEdgeStackDeploymentType: PortainerEdgeStackDeploymentTypeSchema,
    PortainerEdgeStackStatus: PortainerEdgeStackStatusSchema,
    PortainerEdgeStackStatusDetails: PortainerEdgeStackStatusDetailsSchema,
    PortainerEdgeStackStatusType: PortainerEdgeStackStatusTypeSchema,
    PortainerStackDeploymentInfo: PortainerStackDeploymentInfoSchema,
  })
  .get('/edge_stacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: EdgeStacksModel.EdgeStackListQuery,
    response: {
      200: EdgeStacksModel.EdgeStackListResponse200,
      400: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Fetches the list of EdgeStacks',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/edge_stacks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeStacksModel.EdgeStackInspectParams,
    response: { 200: 'PortainerEdgeStack', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Inspect an EdgeStack',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/edge_stacks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EdgeStacksModel.EdgeStackUpdateParams,
    body: 'EdgestacksUpdateEdgeStackPayload',
    response: { 200: 'PortainerEdgeStack', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Update an EdgeStack',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/edge_stacks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeStacksModel.EdgeStackDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Delete an EdgeStack',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/edge_stacks/:id/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeStacksModel.EdgeStackFileParams,
    response: { 200: 'EdgestacksStackFileResponse', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Fetches the stack file for an EdgeStack',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/edge_stacks/:id/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EdgeStacksModel.EdgeStackStatusUpdateParams,
    body: 'EdgestacksUpdateStatusPayload',
    response: {
      200: 'PortainerEdgeStack',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Update an EdgeStack status',
      description: 'Authorized only if the request is done by an Edge Environment(Endpoint)',
      operationId: 'EdgeStackStatusUpdate',
    },
  })
  .post('/edge_stacks/create/file', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EdgeStacksModel.EdgeStackCreateFileQuery,
    body: EdgeStacksModel.EdgeStackCreateFileBody,
    response: { 200: 'PortainerEdgeStack', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Create an EdgeStack from file',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackCreateFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/edge_stacks/create/repository', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EdgeStacksModel.EdgeStackCreateRepositoryQuery,
    body: 'EdgestacksEdgeStackFromGitRepositoryPayload',
    response: { 200: 'PortainerEdgeStack', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Create an EdgeStack from a git repository',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackCreateRepository',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/edge_stacks/create/string', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EdgeStacksModel.EdgeStackCreateStringQuery,
    body: 'EdgestacksEdgeStackFromStringPayload',
    response: { 200: 'PortainerEdgeStack', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_stacks'],
      summary: 'Create an EdgeStack from a text',
      description: '**Access policy**: administrator',
      operationId: 'EdgeStackCreateString',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
