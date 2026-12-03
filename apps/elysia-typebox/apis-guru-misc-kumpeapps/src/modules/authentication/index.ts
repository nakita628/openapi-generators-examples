import { Elysia, t } from 'elysia'
import {
  _403Schema,
  _449Schema,
  InlineResponse201Schema,
  InlineResponse2011Schema,
  InlineResponse202Schema,
} from '../../components/schemas'
import { AuthenticationModel } from './model'

export const authentication = new Elysia()
  .model({
    _403: _403Schema,
    _449: _449Schema,
    InlineResponse201: InlineResponse201Schema,
    InlineResponse2011: InlineResponse2011Schema,
    InlineResponse202: InlineResponse202Schema,
  })
  .put('/authentication/appkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_appkey_putQuery,
    response: { 202: 'InlineResponse202' },
    detail: {
      tags: ['authentication'],
      summary: 'Deactivate app key',
      description: 'Pass your app key to deactivate the key',
      operationId: 'auth_appkey_put',
      security: [{ app_key: [] }],
    },
  })
  .post('/authentication/appkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_appkey_postQuery,
    response: { 201: 'InlineResponse201' },
    detail: {
      tags: ['authentication'],
      summary: 'Request app key',
      description: 'Request a new app key by passing username and password for app account',
      operationId: 'auth_appkey_post',
    },
  })
  .patch('/authentication/appkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_appkey_patchQuery,
    response: { 202: 'InlineResponse202' },
    detail: {
      tags: ['authentication'],
      summary: 'Compromise app key',
      description:
        'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
      operationId: 'auth_appkey_patch',
    },
  })
  .get('/authentication/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_authkey_getQuery,
    response: { 200: 'InlineResponse2011', 401: t.Void(), 403: '_403', 449: '_449' },
    detail: {
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'auth_authkey_get',
      security: [{ app_key: [] }],
    },
  })
  .put('/authentication/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_authkey_putQuery,
    response: { 202: 'InlineResponse202', 401: t.Void() },
    detail: {
      tags: ['authentication'],
      summary: 'Deactivate auth key (logout)',
      description: 'Deactivate auth key for user logging them out of your application',
      operationId: 'auth_authkey_put',
      security: [{ app_key: [] }],
    },
  })
  .post('/authentication/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_authkey_postQuery,
    response: { 200: 'InlineResponse2011', 401: t.Void(), 403: '_403', 449: '_449' },
    detail: {
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'auth_authkey_post',
      security: [{ app_key: [] }],
    },
  })
  .patch('/authentication/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_authkey_patchQuery,
    response: { 202: 'InlineResponse202', 401: t.Void() },
    detail: {
      tags: ['authentication'],
      summary: 'Compromise auth key',
      description: 'Mark user auth key as compromised',
      operationId: 'auth_authkey_patch',
    },
  })
  .get('/authentication/verifyotp', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationModel.auth_verifyotp_getQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: '_403' },
    detail: {
      tags: ['authentication'],
      summary: 'Verifies YubiKey OTP for authenticated user',
      description: 'Verifies YubiKey OTP for authenticated user',
      operationId: 'auth_verifyotp_get',
      security: [{ auth_key: [] }],
    },
  })
