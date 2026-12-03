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
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Completes the startup wizard.',
      operationId: 'CompleteWizard',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .get('/Startup/Configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StartupConfigurationDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Gets the initial startup wizard configuration.',
      operationId: 'GetStartupConfiguration',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Startup/Configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: StartupModel.UpdateInitialConfigurationBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Sets the initial startup wizard configuration.',
      operationId: 'UpdateInitialConfiguration',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .get('/Startup/FirstUser', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StartupUserDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Gets the first user.',
      operationId: 'GetFirstUser_2',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Startup/RemoteAccess', ({ body }) => { throw new Error('Not implemented') }, {
    body: StartupModel.SetRemoteAccessBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Sets remote access and UPnP.',
      operationId: 'SetRemoteAccess',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .get('/Startup/User', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StartupUserDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Gets the first user.',
      operationId: 'GetFirstUser',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Startup/User', ({ body }) => { throw new Error('Not implemented') }, {
    body: StartupModel.UpdateStartupUserBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Startup'],
      summary: 'Sets the user name and password.',
      operationId: 'UpdateStartupUser',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
