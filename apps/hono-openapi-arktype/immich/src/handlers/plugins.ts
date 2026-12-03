import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PluginMethodResponseDtoSchema,
  PluginResponseDtoSchema,
  PluginTemplateResponseDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTypeSchema,
} from '../components'

export const pluginsHandler = new Hono()
  .get(
    '/plugins',
    describeRoute({
      description: 'Retrieve a list of plugins available to the authenticated user.',
      operationId: 'searchPlugins',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PluginResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all plugins',
      tags: ['Plugins'],
    }),
    validator(
      'query',
      type({
        'description?': 'string',
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'name?': 'string',
        'title?': 'string',
        'version?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/methods',
    describeRoute({
      description: 'Retrieve a list of plugin methods',
      operationId: 'searchPluginMethods',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PluginMethodResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve plugin methods',
      tags: ['Plugins'],
    }),
    validator(
      'query',
      type({
        'description?': 'string',
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'name?': 'string',
        'pluginName?': 'string',
        'pluginVersion?': 'string',
        'title?': 'string',
        'trigger?': WorkflowTriggerSchema,
        'type?': WorkflowTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/templates',
    describeRoute({
      description: 'Retrieve workflow templates provided by installed plugins',
      operationId: 'searchPluginTemplates',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PluginTemplateResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve workflow templates',
      tags: ['Plugins'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id',
    describeRoute({
      description: 'Retrieve information about a specific plugin by its ID.',
      operationId: 'getPlugin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PluginResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a plugin',
      tags: ['Plugins'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
