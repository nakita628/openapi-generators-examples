import { Elysia, t } from 'elysia'
import { HostFactoriesModel } from './model'

export const hostFactories = new Elysia().post('/host_factories/hosts', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: HostFactoriesModel.createHostHeaders,
  body: HostFactoriesModel.createHostBody,
  response: {
    201: HostFactoriesModel.createHostResponse201,
    400: t.Void(),
    401: t.Void(),
    422: t.Void(),
  },
  detail: {
    tags: ['host factory'],
    summary: 'Creates a Host using the Host Factory.',
    description:
      'Creates a Host using the Host Factory and returns a JSON description of it.\n\nRequires a host factory token, which can be created using the create tokens API.\nIn practice, this token is usually provided automatically as part of Conjur integration with your\nhost provisioning infrastructure.\n\nNote: If the token was created with a CIDR restriction, you must make this API request from a whitelisted address.\n',
    operationId: 'createHost',
    security: [{ conjurAuth: [] }],
  },
})
