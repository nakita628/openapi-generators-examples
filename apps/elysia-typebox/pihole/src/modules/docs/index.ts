import { Elysia, t } from 'elysia'
import { DocsModel } from './model'

export const docs = new Elysia().get('/docs', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Documentation'],
    summary: 'Get the embedded API documentation rendered as HTML',
    description:
      'This API hook returns the embedded API documentation rendered as HTML. Note that this endpoint is supposed to be accessed from web browsers only. The automatically generated `curl` example will *not* create a *full* (as in: self-contained) clone of the documentation.\n',
    operationId: 'get_docs',
  },
})
