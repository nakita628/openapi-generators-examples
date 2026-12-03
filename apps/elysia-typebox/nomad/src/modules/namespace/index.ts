import { Elysia, t } from 'elysia'
import { NamespaceSchema, NamespaceCapabilitiesSchema } from '../../components/schemas'
import { NamespaceModel } from './model'

export const namespace = new Elysia()
  .model({ Namespace: NamespaceSchema, NamespaceCapabilities: NamespaceCapabilitiesSchema })
  .post('/namespace', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NamespaceModel.CreateNamespaceQuery,
    headers: NamespaceModel.CreateNamespaceHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Namespaces'],
      operationId: 'CreateNamespace',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/namespace/:namespaceName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NamespaceModel.GetNamespaceParams,
    query: NamespaceModel.GetNamespaceQuery,
    headers: NamespaceModel.GetNamespaceHeaders,
    response: { 200: 'Namespace', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Namespaces'],
      operationId: 'GetNamespace',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/namespace/:namespaceName', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: NamespaceModel.PostNamespaceParams,
    query: NamespaceModel.PostNamespaceQuery,
    headers: NamespaceModel.PostNamespaceHeaders,
    body: 'Namespace',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Namespaces'],
      operationId: 'PostNamespace',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .delete('/namespace/:namespaceName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NamespaceModel.DeleteNamespaceParams,
    query: NamespaceModel.DeleteNamespaceQuery,
    headers: NamespaceModel.DeleteNamespaceHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Namespaces'],
      operationId: 'DeleteNamespace',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
