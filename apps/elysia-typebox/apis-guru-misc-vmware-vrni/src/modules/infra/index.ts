import { Elysia, t } from 'elysia'
import {
  NodeSchema,
  NodeIdSchema,
  NodeListResultSchema,
  NodeTypeSchema,
} from '../../components/schemas'
import { InfraModel } from './model'

export const infra = new Elysia()
  .model({
    Node: NodeSchema,
    NodeId: NodeIdSchema,
    NodeListResult: NodeListResultSchema,
    NodeType: NodeTypeSchema,
  })
  .get('/infra/nodes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NodeListResult', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Infrastructure'],
      summary: 'List nodes',
      description:
        'Get list of infrastructure nodes. Only admin users can retrieve this information.',
      operationId: 'listNodes',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/infra/nodes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InfraModel.getNodeParams,
    response: { 200: 'Node', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Infrastructure'],
      summary: 'Show node details',
      description:
        'Get details of infrastructure nodes. Only admin users can get this information. The proxy id is\nrequired for adding a data source for selecting appropriate proxy node to add the data source.',
      operationId: 'getNode',
      security: [{ ApiKeyAuth: [] }],
    },
  })
