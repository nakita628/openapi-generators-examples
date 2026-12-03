import { Elysia, t } from 'elysia'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../../components/schemas'
import { StartupModel } from './model'

export const startup = new Elysia()
  .model({
    StartupConfigurationDto: StartupConfigurationDtoSchema,
    StartupRemoteAccessDto: StartupRemoteAccessDtoSchema,
    StartupUserDto: StartupUserDtoSchema,
  })
  .post('/Startup/Complete', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Completes the startup wizard.',
      operationId: 'CompleteWizard',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Startup/Configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StartupConfigurationDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Gets the initial startup wizard configuration.',
      operationId: 'GetStartupConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Startup/Configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StartupConfigurationDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Sets the initial startup wizard configuration.',
      operationId: 'UpdateInitialConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Startup/FirstUser', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StartupUserDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Gets the first user.',
      operationId: 'GetFirstUser_2',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Startup/RemoteAccess', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StartupRemoteAccessDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Sets remote access and UPnP.',
      operationId: 'SetRemoteAccess',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Startup/User', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StartupUserDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Gets the first user.',
      operationId: 'GetFirstUser',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Startup/User', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StartupUserDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Sets the user name and password.',
      operationId: 'UpdateStartupUser',
      security: [{ CustomAuthentication: [] }],
    },
  })
