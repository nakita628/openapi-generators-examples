import { Elysia, t } from 'elysia'
import { HostFactoryTokensModel } from './model'

export const hostFactoryTokens = new Elysia()
  .post('/host_factory_tokens', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HostFactoryTokensModel.createTokenHeaders,
    body: HostFactoryTokensModel.createTokenBody,
    response: {
      200: HostFactoryTokensModel.createTokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['host factory'],
      summary: 'Creates one or more host identity tokens.',
      description:
        'Creates one or more tokens which can be used to bootstrap host identity. Responds with a JSON document containing the tokens and their restrictions.\n\nIf the tokens are created with a CIDR restriction, Conjur will only accept them from the whitelisted IP ranges.\n\n##### Permissions required\n#\n`execute` privilege on the Host Factory."\n',
      operationId: 'createToken',
      security: [{ conjurAuth: [] }],
    },
  })
  .delete('/host_factory_tokens/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HostFactoryTokensModel.revokeTokenParams,
    headers: HostFactoryTokensModel.revokeTokenHeaders,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['host factory'],
      summary: 'Revokes a token, immediately disabling it.',
      description:
        'Revokes a token, immediately disabling it.\n\n##### Permissions required\n\n`update` privilege on the host factory."\n',
      operationId: 'revokeToken',
      security: [{ conjurAuth: [] }],
    },
  })
