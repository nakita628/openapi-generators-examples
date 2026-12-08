import { Elysia, t } from 'elysia'
import { RemoteHealthModel } from './model'

export const remoteHealth = new Elysia().get('/remote_health/:remote', ({ params }) => { throw new Error('Not implemented') }, {
  params: RemoteHealthModel.remoteHealthParams,
  response: { 200: RemoteHealthModel.remoteHealthResponse200, 502: t.Void() },
  detail: {
    tags: ['status'],
    summary: 'Health info about a given Conjur Enterprise server',
    description:
      'Use the remote_health route to check the health of any Conjur Enterprise Server from any other Conjur Enterprise Server.\nWith this route, you can check master health relative to a follower, or follower health relative\nto a standby, and so on.\n',
    operationId: 'remoteHealth',
  },
})
