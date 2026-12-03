import { Elysia } from 'elysia'
import {
  ErrorGenericSchema,
  GenericErrorSchema,
  NamespaceSchema,
  RelationshipNamespacesSchema,
} from '../../components/schemas'
import { NamespacesModel } from './model'

export const namespaces = new Elysia()
  .model({
    ErrorGeneric: ErrorGenericSchema,
    GenericError: GenericErrorSchema,
    Namespace: NamespaceSchema,
    RelationshipNamespaces: RelationshipNamespacesSchema,
  })
  .get('/namespaces', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RelationshipNamespaces', default: 'ErrorGeneric' },
    detail: {
      tags: ['relationship'],
      summary: 'Query namespaces',
      description: 'Get all namespaces',
      operationId: 'listRelationshipNamespaces',
    },
  })
