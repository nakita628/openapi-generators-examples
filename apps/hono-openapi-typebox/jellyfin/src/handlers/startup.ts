import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(StartupConfigurationDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(StartupConfigurationDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(StartupConfigurationDtoSchema)),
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
    validator('json', toStandardSchemaV1(StartupConfigurationDtoSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StartupUserDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(StartupUserDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(StartupUserDtoSchema)),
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
    validator('json', toStandardSchemaV1(StartupRemoteAccessDtoSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StartupUserDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(StartupUserDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(StartupUserDtoSchema)),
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
    validator('json', toStandardSchemaV1(StartupUserDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
