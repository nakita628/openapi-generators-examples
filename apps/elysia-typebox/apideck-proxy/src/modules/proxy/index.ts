import { Elysia } from 'elysia'
import { ProxyModel } from './model'

export const proxy = new Elysia()
  .get('/proxy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProxyModel.getProxyHeaders,
    response: {
      200: ProxyModel.getProxyResponse200,
      401: ProxyModel.getProxyResponse401,
      default: ProxyModel.getProxyResponsedefault,
    },
    detail: {
      tags: ['Execute'],
      summary: 'GET',
      description:
        'Proxies a downstream GET request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'getProxy',
      security: [{ apiKey: [] }],
    },
  })
  .put('/proxy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProxyModel.putProxyHeaders,
    response: {
      200: ProxyModel.putProxyResponse200,
      401: ProxyModel.putProxyResponse401,
      default: ProxyModel.putProxyResponsedefault,
    },
    detail: {
      tags: ['Execute'],
      summary: 'PUT',
      description:
        'Proxies a downstream PUT request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'putProxy',
      security: [{ apiKey: [] }],
    },
  })
  .post('/proxy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProxyModel.postProxyHeaders,
    response: {
      200: ProxyModel.postProxyResponse200,
      401: ProxyModel.postProxyResponse401,
      default: ProxyModel.postProxyResponsedefault,
    },
    detail: {
      tags: ['Execute'],
      summary: 'POST',
      description:
        'Proxies a downstream POST request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'postProxy',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/proxy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProxyModel.deleteProxyHeaders,
    response: {
      200: ProxyModel.deleteProxyResponse200,
      401: ProxyModel.deleteProxyResponse401,
      default: ProxyModel.deleteProxyResponsedefault,
    },
    detail: {
      tags: ['Execute'],
      summary: 'DELETE',
      description:
        'Proxies a downstream DELETE request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'deleteProxy',
      security: [{ apiKey: [] }],
    },
  })
  .options('/proxy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProxyModel.optionsProxyHeaders,
    response: {
      200: ProxyModel.optionsProxyResponse200,
      401: ProxyModel.optionsProxyResponse401,
      default: ProxyModel.optionsProxyResponsedefault,
    },
    detail: {
      tags: ['Execute'],
      summary: 'OPTIONS',
      description:
        'Proxies a downstream OPTION request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'optionsProxy',
      security: [{ apiKey: [] }],
    },
  })
  .patch('/proxy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProxyModel.patchProxyHeaders,
    response: {
      200: ProxyModel.patchProxyResponse200,
      401: ProxyModel.patchProxyResponse401,
      default: ProxyModel.patchProxyResponsedefault,
    },
    detail: {
      tags: ['Execute'],
      summary: 'PATCH',
      description:
        'Proxies a downstream PATCH request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'patchProxy',
      security: [{ apiKey: [] }],
    },
  })
