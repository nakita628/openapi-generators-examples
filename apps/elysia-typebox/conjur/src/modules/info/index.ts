import { Elysia } from 'elysia'
import { InfoModel } from './model'

export const info = new Elysia().get('/info', () => { throw new Error('Not implemented') }, {
  response: { 200: InfoModel.infoResponse200 },
  detail: {
    tags: ['status'],
    summary: 'Basic information about the Conjur Enterprise server',
    description:
      'Information about the Conjur Enterprise node which was queried against.\n\nIncludes authenticator info, release/version info, configuration details,\ninternal services, and role information.\n',
    operationId: 'info',
  },
})
