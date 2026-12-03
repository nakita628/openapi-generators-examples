import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../components'

export const startupHandler = new Hono()
  .post(
    '/Startup/Complete',
    describeRoute({
      tags: ['Startup'],
      summary: 'Completes the startup wizard.',
      operationId: 'CompleteWizard',
      responses: {
        '204': { description: 'Startup wizard completed.' },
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
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Startup/Configuration',
    describeRoute({
      tags: ['Startup'],
      summary: 'Gets the initial startup wizard configuration.',
      operationId: 'GetStartupConfiguration',
      responses: {
        '200': {
          description: 'Initial startup wizard configuration retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartupConfigurationDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(StartupConfigurationDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(StartupConfigurationDtoSchema)),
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
      deprecated: true,
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Startup/Configuration',
    describeRoute({
      tags: ['Startup'],
      summary: 'Sets the initial startup wizard configuration.',
      operationId: 'UpdateInitialConfiguration',
      responses: {
        '204': { description: 'Configuration saved.' },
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
      deprecated: true,
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        StartupConfigurationDtoSchema.annotate({ description: 'The startup configuration DTO.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Startup/FirstUser',
    describeRoute({
      tags: ['Startup'],
      summary: 'Gets the first user.',
      operationId: 'GetFirstUser_2',
      responses: {
        '200': {
          description: 'Initial user retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartupUserDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(StartupUserDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(StartupUserDtoSchema)),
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
      deprecated: true,
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Startup/RemoteAccess',
    describeRoute({
      tags: ['Startup'],
      summary: 'Sets remote access and UPnP.',
      operationId: 'SetRemoteAccess',
      responses: {
        '204': { description: 'Configuration saved.' },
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
      deprecated: true,
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        StartupRemoteAccessDtoSchema.annotate({ description: 'Startup remote access dto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Startup/User',
    describeRoute({
      tags: ['Startup'],
      summary: 'Gets the first user.',
      operationId: 'GetFirstUser',
      responses: {
        '200': {
          description: 'Initial user retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartupUserDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(StartupUserDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(StartupUserDtoSchema)),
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
      deprecated: true,
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Startup/User',
    describeRoute({
      tags: ['Startup'],
      summary: 'Sets the user name and password.',
      operationId: 'UpdateStartupUser',
      responses: {
        '204': { description: 'Updated user name and password.' },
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
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        StartupUserDtoSchema.annotate({ description: 'The startup user DTO.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
