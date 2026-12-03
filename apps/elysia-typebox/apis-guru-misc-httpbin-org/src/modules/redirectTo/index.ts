import { Elysia, t } from 'elysia'
import { RedirectToModel } from './model'

export const redirectTo = new Elysia()
  .get('/redirect-to', ({ query }) => { throw new Error('Not implemented') }, {
    query: RedirectToModel.getRedirectToQuery,
    response: { 302: t.Void() },
    detail: {
      tags: ['Redirects'],
      summary: '302/3XX Redirects to the given URL.',
      operationId: 'getRedirectTo',
    },
  })
  .put('/redirect-to', ({ body }) => { throw new Error('Not implemented') }, {
    body: RedirectToModel.putRedirectToBody,
    response: { 302: t.Void() },
    detail: {
      tags: ['Redirects'],
      summary: '302/3XX Redirects to the given URL.',
      operationId: 'putRedirectTo',
    },
  })
  .post('/redirect-to', ({ body }) => { throw new Error('Not implemented') }, {
    body: RedirectToModel.postRedirectToBody,
    response: { 302: t.Void() },
    detail: {
      tags: ['Redirects'],
      summary: '302/3XX Redirects to the given URL.',
      operationId: 'postRedirectTo',
    },
  })
  .delete('/redirect-to', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void() },
    detail: {
      tags: ['Redirects'],
      summary: '302/3XX Redirects to the given URL.',
      operationId: 'deleteRedirectTo',
    },
  })
  .patch('/redirect-to', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void() },
    detail: {
      tags: ['Redirects'],
      summary: '302/3XX Redirects to the given URL.',
      operationId: 'patchRedirectTo',
    },
  })
