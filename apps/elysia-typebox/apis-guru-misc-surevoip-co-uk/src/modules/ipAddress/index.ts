import { Elysia, t } from 'elysia'
import { IpAddressModel } from './model'

export const ipAddress = new Elysia().get('/ip-address', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['support'],
    summary: 'Return the IP address from where your API request originated',
    operationId: 'getIpAddress',
  },
})
