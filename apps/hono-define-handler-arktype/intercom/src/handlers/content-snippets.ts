import { Hono } from 'hono'
import {
  getContentSnippetsHandler,
  postContentSnippetsHandler,
  getContentSnippetsIdHandler,
  putContentSnippetsIdHandler,
  deleteContentSnippetsIdHandler,
  postContentSnippetsContentSnippetIdTagsHandler,
  deleteContentSnippetsContentSnippetIdTagsIdHandler,
} from '../routes'

export const contentSnippetsHandler = new Hono()
  .get(
    '/content_snippets',
    getContentSnippetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/content_snippets',
    postContentSnippetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/content_snippets/:id',
    getContentSnippetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/content_snippets/:id',
    putContentSnippetsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/content_snippets/:id',
    deleteContentSnippetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/content_snippets/:content_snippet_id/tags',
    postContentSnippetsContentSnippetIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/content_snippets/:content_snippet_id/tags/:id',
    deleteContentSnippetsContentSnippetIdTagsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
