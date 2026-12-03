import { Elysia } from 'elysia'
import {
  PluginMethodResponseDtoSchema,
  PluginResponseDtoSchema,
  PluginTemplateResponseDtoSchema,
  PluginTemplateStepResponseDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTypeSchema,
} from '../../components/schemas'
import { PluginsModel } from './model'

export const plugins = new Elysia()
  .model({
    PluginMethodResponseDto: PluginMethodResponseDtoSchema,
    PluginResponseDto: PluginResponseDtoSchema,
    PluginTemplateResponseDto: PluginTemplateResponseDtoSchema,
    PluginTemplateStepResponseDto: PluginTemplateStepResponseDtoSchema,
    WorkflowTrigger: WorkflowTriggerSchema,
    WorkflowType: WorkflowTypeSchema,
  })
  .get('/plugins', ({ query }) => { throw new Error('Not implemented') }, {
    query: PluginsModel.searchPluginsQuery,
    response: { 200: PluginsModel.searchPluginsResponse200 },
    detail: {
      tags: ['Plugins'],
      summary: 'List all plugins',
      description: 'Retrieve a list of plugins available to the authenticated user.',
      operationId: 'searchPlugins',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/plugins/methods', ({ query }) => { throw new Error('Not implemented') }, {
    query: PluginsModel.searchPluginMethodsQuery,
    response: { 200: PluginsModel.searchPluginMethodsResponse200 },
    detail: {
      tags: ['Plugins'],
      summary: 'Retrieve plugin methods',
      description: 'Retrieve a list of plugin methods',
      operationId: 'searchPluginMethods',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/plugins/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: PluginsModel.searchPluginTemplatesResponse200 },
    detail: {
      tags: ['Plugins'],
      summary: 'Retrieve workflow templates',
      description: 'Retrieve workflow templates provided by installed plugins',
      operationId: 'searchPluginTemplates',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/plugins/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.getPluginParams,
    response: { 200: 'PluginResponseDto' },
    detail: {
      tags: ['Plugins'],
      summary: 'Retrieve a plugin',
      description: 'Retrieve information about a specific plugin by its ID.',
      operationId: 'getPlugin',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
