import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(PluginResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all plugins',
      tags: ['Plugins'],
    }),
    validator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        version: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.array(PluginMethodResponseDtoSchema)) },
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
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pluginName: z.string().exactOptional(),
        pluginVersion: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trigger: WorkflowTriggerSchema.exactOptional(),
        type: WorkflowTypeSchema.exactOptional(),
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
            'application/json': { schema: resolver(z.array(PluginTemplateResponseDtoSchema)) },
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
