import { Elysia, t } from 'elysia'
import { NamespaceSchema, NamespaceCapabilitiesSchema } from '../../components/schemas'
import { NamespacesModel } from './model'

export const namespaces = new Elysia()
  .model({ Namespace: NamespaceSchema, NamespaceCapabilities: NamespaceCapabilitiesSchema })
  .get('/namespaces', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NamespacesModel.GetNamespacesQuery,
    headers: NamespacesModel.GetNamespacesHeaders,
    response: {
      200: NamespacesModel.GetNamespacesResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Namespaces'],
      operationId: 'GetNamespaces',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
