import { Elysia, t } from 'elysia'
import {
  _403Schema,
  _449Schema,
  InlineResponse2011Schema,
  InlineResponse202Schema,
} from '../../components/schemas'
import { AuthkeyModel } from './model'

export const authkey = new Elysia()
  .model({
    _403: _403Schema,
    _449: _449Schema,
    InlineResponse2011: InlineResponse2011Schema,
    InlineResponse202: InlineResponse202Schema,
  })
  .get('/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthkeyModel.authkey_getQuery,
    response: { 200: 'InlineResponse2011', 401: t.Void(), 403: '_403', 449: '_449' },
    detail: {
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'authkey_get',
      security: [{ app_key: [] }],
    },
  })
  .put('/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthkeyModel.authkey_putQuery,
    response: { 202: 'InlineResponse202', 401: t.Void() },
    detail: {
      tags: ['authentication'],
      summary: 'Deactivate auth key (logout)',
      description: 'Deactivate auth key for user logging them out of your application',
      operationId: 'authkey_put',
      security: [{ app_key: [] }],
    },
  })
  .post('/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthkeyModel.authkey_postQuery,
    response: { 200: 'InlineResponse2011', 401: t.Void(), 403: '_403', 449: '_449' },
    detail: {
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'authkey_post',
      security: [{ app_key: [] }],
    },
  })
  .patch('/authkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthkeyModel.authkey_patchQuery,
    response: { 202: 'InlineResponse202', 401: t.Void() },
    detail: {
      tags: ['authentication'],
      summary: 'Compromise auth key',
      description: 'Mark user auth key as compromised',
      operationId: 'authkey_patch',
    },
  })
