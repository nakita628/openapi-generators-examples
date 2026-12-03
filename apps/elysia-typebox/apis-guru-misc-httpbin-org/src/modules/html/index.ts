import { Elysia, t } from 'elysia'
import { HtmlModel } from './model'

export const html = new Elysia().get('/html', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns a simple HTML document.',
    operationId: 'getHtml',
  },
})
