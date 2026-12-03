import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BasePluginConfigurationSchema,
  PluginInfoSchema,
  ProblemDetailsSchema,
} from '../components'

export const pluginsHandler = new Hono()
  .get(
    '/Plugins',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Gets a list of currently installed plugins.',
      operationId: 'GetPlugins',
      responses: {
        '200': {
          description: 'Installed plugins returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PluginInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PluginInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PluginInfoSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Plugins/:pluginId',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin.',
      operationId: 'UninstallPlugin',
      responses: {
        '204': { description: 'Plugin uninstalled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Plugin not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Plugins/:pluginId/:version',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin by version.',
      operationId: 'UninstallPluginByVersion',
      responses: {
        '204': { description: 'Plugin uninstalled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Plugin not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Disable',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Disable a plugin.',
      operationId: 'DisablePlugin',
      responses: {
        '204': { description: 'Plugin disabled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Plugin not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Enable',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Enables a disabled plugin.',
      operationId: 'EnablePlugin',
      responses: {
        '204': { description: 'Plugin enabled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Plugin not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/:version/Image',
    describeRoute({
      tags: ['Plugin'],
      summary: "Gets a plugin's image.",
      operationId: 'GetPluginImage',
      responses: {
        '200': {
          description: 'Plugin image returned.',
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/Configuration',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Gets plugin configuration.',
      operationId: 'GetPluginConfiguration',
      responses: {
        '200': {
          description: 'Plugin configuration returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BasePluginConfigurationSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BasePluginConfigurationSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BasePluginConfigurationSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Plugin not found or plugin configuration not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Configuration',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Updates plugin configuration.',
      description: 'Accepts plugin configuration as JSON body.',
      operationId: 'UpdatePluginConfiguration',
      responses: {
        '204': { description: 'Plugin configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Plugin not found or plugin does not have configuration.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Manifest',
    describeRoute({
      tags: ['Plugin'],
      summary: "Gets a plugin's manifest.",
      operationId: 'GetPluginManifest',
      responses: {
        '204': { description: 'Plugin manifest returned.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Plugin not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
