import { Elysia, t } from 'elysia'
import { IpTxtModel } from './model'

export const ipTxt = new Elysia().get('/ip.txt', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), default: t.Void() },
  detail: {
    tags: [],
    summary:
      'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    operationId: 'getIp.txt',
  },
})
