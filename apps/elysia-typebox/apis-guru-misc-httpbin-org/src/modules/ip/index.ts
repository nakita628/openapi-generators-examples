import { Elysia, t } from 'elysia'
import { IpModel } from './model'

export const ip = new Elysia().get('/ip', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Request inspection'],
    summary: "Returns the requester's IP Address.",
    operationId: 'getIp',
  },
})
