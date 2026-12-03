import { Elysia, t } from 'elysia'
import {
  McpToolSchema,
  ToolDataSchema,
  ToolDefinitionSchema,
  ToolResourceSchema,
} from '../../components/schemas'
import { ToolsModel } from './model'

export const tools = new Elysia()
  .model({
    McpTool: McpToolSchema,
    ToolData: ToolDataSchema,
    ToolDefinition: ToolDefinitionSchema,
    ToolResource: ToolResourceSchema,
  })
  .get('/tools', () => { throw new Error('Not implemented') }, {
    response: { 200: ToolsModel.getToolsResponse200 },
    detail: {
      tags: [],
      summary: 'List all registered tools the user can access',
      operationId: 'getTools',
    },
  })
  .post('/tools', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ToolData',
    response: { 201: 'ToolResource', 400: t.Void() },
    detail: {
      tags: [],
      summary: 'Register and deploy a new tool with MCP tool definition',
      description:
        'Creates a tool deployment that includes tool definition metadata for routing by the tool gateway router',
      operationId: 'postTools',
    },
  })
  .get('/tools/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.getToolsByNameParams,
    response: { 200: 'ToolResource', 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Retrieve metadata for a specific tool',
      operationId: 'getToolsByName',
    },
  })
  .put('/tools/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.putToolsByNameParams,
    body: 'ToolData',
    response: { 200: 'ToolResource', 400: t.Void(), 404: t.Void() },
    detail: { tags: [], summary: 'Update a tool deployment', operationId: 'putToolsByName' },
  })
  .delete('/tools/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.deleteToolsByNameParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: [], summary: 'Remove a registered tool', operationId: 'deleteToolsByName' },
  })
  .get('/tools/:name/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.getToolsByNameStatusParams,
    response: { 200: ToolsModel.getToolsByNameStatusResponse200, 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Check the deployment status of a tool',
      operationId: 'getToolsByNameStatus',
    },
  })
  .get('/tools/:name/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.getToolsByNameLogsParams,
    query: ToolsModel.getToolsByNameLogsQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      summary: "Access the tool server's running logs",
      operationId: 'getToolsByNameLogs',
    },
  })
