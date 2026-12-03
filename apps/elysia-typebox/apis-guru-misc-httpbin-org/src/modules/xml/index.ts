import { Elysia, t } from 'elysia'
import { XmlModel } from './model'

export const xml = new Elysia().get('/xml', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns a simple XML document.',
    operationId: 'getXml',
  },
})
