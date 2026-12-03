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
      operationId: 'CompleteWizard',
      responses: {
        '204': { description: 'Startup wizard completed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Completes the startup wizard.',
      tags: ['Startup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Startup/Configuration',
    describeRoute({
      operationId: 'GetStartupConfiguration',
      responses: {
        '200': {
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
          description: 'Initial startup wizard configuration retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the initial startup wizard configuration.',
      tags: ['Startup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Startup/Configuration',
    describeRoute({
      operationId: 'UpdateInitialConfiguration',
      responses: {
        '204': { description: 'Configuration saved.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets the initial startup wizard configuration.',
      tags: ['Startup'],
    }),
    validator('json', Schema.toStandardSchemaV1(StartupConfigurationDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Startup/FirstUser',
    describeRoute({
      operationId: 'GetFirstUser_2',
      responses: {
        '200': {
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
          description: 'Initial user retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the first user.',
      tags: ['Startup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Startup/RemoteAccess',
    describeRoute({
      operationId: 'SetRemoteAccess',
      responses: {
        '204': { description: 'Configuration saved.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets remote access and UPnP.',
      tags: ['Startup'],
    }),
    validator('json', Schema.toStandardSchemaV1(StartupRemoteAccessDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Startup/User',
    describeRoute({
      operationId: 'GetFirstUser',
      responses: {
        '200': {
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
          description: 'Initial user retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the first user.',
      tags: ['Startup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Startup/User',
    describeRoute({
      operationId: 'UpdateStartupUser',
      responses: {
        '204': { description: 'Updated user name and password.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets the user name and password.',
      tags: ['Startup'],
    }),
    validator('json', Schema.toStandardSchemaV1(StartupUserDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
