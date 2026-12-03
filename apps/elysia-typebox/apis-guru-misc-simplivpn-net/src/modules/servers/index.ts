import { Elysia, t } from 'elysia'
import { ServersModel } from './model'

export const servers = new Elysia().get('/servers', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['SimpliVPNAPI'], operationId: 'GetServers' },
})
