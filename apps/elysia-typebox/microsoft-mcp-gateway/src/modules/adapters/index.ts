import { Elysia, t } from 'elysia'
import { AdapterSchema, McpRequestSchema } from '../../components/schemas'
import { AdaptersModel } from './model'

export const adapters = new Elysia()
  .model({ Adapter: AdapterSchema, McpRequest: McpRequestSchema })
  .get('/adapters', () => { throw new Error('Not implemented') }, {
    response: { 200: AdaptersModel.getAdaptersResponse200 },
    detail: {
      tags: [],
      summary: 'List all MCP servers the user can access',
      operationId: 'getAdapters',
    },
  })
  .post('/adapters', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdaptersModel.postAdaptersBody,
    response: { 200: 'Adapter' },
    detail: {
      tags: [],
      summary: 'Deploy and register a new MCP server',
      operationId: 'postAdapters',
    },
  })
  .get('/adapters/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdaptersModel.getAdaptersByNameParams,
    response: { 200: 'Adapter' },
    detail: {
      tags: [],
      summary: 'Retrieve metadata for a specific adapter',
      operationId: 'getAdaptersByName',
    },
  })
  .put('/adapters/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdaptersModel.putAdaptersByNameParams,
    body: 'Adapter',
    response: { 200: 'Adapter' },
    detail: { tags: [], summary: 'Update the deployment', operationId: 'putAdaptersByName' },
  })
  .delete('/adapters/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdaptersModel.deleteAdaptersByNameParams,
    response: { 204: t.Void() },
    detail: { tags: [], summary: 'Remove the server', operationId: 'deleteAdaptersByName' },
  })
  .get('/adapters/:name/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdaptersModel.getAdaptersByNameStatusParams,
    response: { 200: AdaptersModel.getAdaptersByNameStatusResponse200 },
    detail: {
      tags: [],
      summary: 'Check the deployment status',
      operationId: 'getAdaptersByNameStatus',
    },
  })
  .get('/adapters/:name/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdaptersModel.getAdaptersByNameLogsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Access the server's running logs",
      operationId: 'getAdaptersByNameLogs',
    },
  })
  .post('/adapters/:name/mcp', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AdaptersModel.postAdaptersByNameMcpParams,
    headers: AdaptersModel.postAdaptersByNameMcpHeaders,
    body: 'McpRequest',
    response: {
      200: AdaptersModel.postAdaptersByNameMcpResponse200,
      400: AdaptersModel.postAdaptersByNameMcpResponse400,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Send a stateless MCP request to an adapter',
      description:
        'Requires a MCP 2026-07-28 adapter and client. Independently selects a ready adapter pod after authorizing access. Legacy session headers and session_id query values do not affect routing. Backend errors and request-scoped SSE are preserved; subscriptions/listen is forwarded when implemented by the adapter. GET and DELETE are not supported.',
      operationId: 'postAdaptersByNameMcp',
    },
  })
