import { Elysia } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  NetworkSchema,
  RemoteSchema,
  ResponseErrorSchema,
} from '../../components/schemas'
import { NetworkModel } from './model'

export const network = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    Network: NetworkSchema,
    Remote: RemoteSchema,
    ResponseError: ResponseErrorSchema,
  })
  .get('/network', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Network', 401: 'ResponseError' },
    detail: {
      tags: ['Network'],
      summary: 'Get network topology',
      description: 'Get a list of all Meilisearch instances currently known to this instance.',
      operationId: 'get_network',
      security: [{ Bearer: ['network.get', 'network.*', '*'] }],
    },
  })
  .patch('/network', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Network',
    response: { 200: 'Network', 401: 'ResponseError' },
    detail: {
      tags: ['Network'],
      summary: 'Configure Network',
      description: 'Add or remove nodes from network.',
      operationId: 'patch_network',
      security: [{ Bearer: ['network.update', 'network.*', '*'] }],
    },
  })
