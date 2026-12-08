import { Elysia, t } from 'elysia'
import { AuthenticatorsModel } from './model'

export const authenticators = new Elysia().get('/authenticators', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: AuthenticatorsModel.getAuthenticatorsHeaders,
  response: { 200: AuthenticatorsModel.getAuthenticatorsResponse200, 400: t.Void() },
  detail: {
    tags: ['status'],
    summary: 'Details about which authenticators are on the Conjur Server',
    description:
      'Response contains three members: installed, configured, and enabled.\n\ninstalled: The authenticator is implemented in Conjur and is available for configuration\nconfigured: The authenticator has a webservice in the DB that was loaded by policy\nenabled: The authenticator is enabled (in the DB or in the ENV) and is ready for authentication\n',
    operationId: 'getAuthenticators',
  },
})
