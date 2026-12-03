import { Hono } from 'hono'
import {
  getSavedSnippetsHandler,
  postSavedSnippetsHandler,
  deleteSavedSnippetsSavedSnippetIdHandler,
  patchSavedSnippetsSavedSnippetIdHandler,
} from '../routes'

export const savedSnippetsHandler = new Hono()
  .get(
    '/saved_snippets',
    getSavedSnippetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/saved_snippets',
    postSavedSnippetsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/saved_snippets/:saved_snippet_id',
    deleteSavedSnippetsSavedSnippetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/saved_snippets/:saved_snippet_id',
    patchSavedSnippetsSavedSnippetIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
