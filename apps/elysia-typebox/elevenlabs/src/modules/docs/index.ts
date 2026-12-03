import { Elysia } from 'elysia'
import { DocsModel } from './model'

export const docs = new Elysia().get('/docs', () => { throw new Error('Not implemented') }, {
  response: { 200: DocsModel.redirect_to_mintlifyResponse200 },
  detail: { tags: [], summary: 'Redirect To Mintlify', operationId: 'redirect_to_mintlify' },
})
