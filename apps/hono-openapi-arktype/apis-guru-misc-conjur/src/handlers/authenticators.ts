import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const authenticatorsHandler = new Hono().get(
  '/authenticators',
  describeRoute({
    description:
      'Response contains three members: installed, configured, and enabled.\n\ninstalled: The authenticator is implemented in Conjur and is available for configuration\nconfigured: The authenticator has a webservice in the DB that was loaded by policy\nenabled: The authenticator is enabled (in the DB or in the ENV) and is ready for authentication\n',
    operationId: 'getAuthenticators',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'configured?': type('string[]').describe(
                  'The authenticators configured on the Conjur server',
                ),
                'enabled?': type('string[]').describe(
                  'The authenticators enabled on the Conjur server',
                ),
                'installed?': type('string[]').describe(
                  'The authenticators installed on the Conjur server',
                ),
              }),
            ),
          },
        },
        description: 'Details about authenticators for this Conjur server',
      },
    },
    summary: 'Details about which authenticators are on the Conjur Server',
    tags: ['status'],
  }),
  validator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
  (c) => { throw new Error('Not implemented') },
)
