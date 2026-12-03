import { Hono } from 'hono'
import {
  getHighlightsHandler,
  postHighlightsHandler,
  getHighlightsHighlightIdHandler,
  deleteHighlightsHighlightIdHandler,
  patchHighlightsHighlightIdHandler,
} from '../routes'

export const highlightsHandler = new Hono()
  .get(
    '/highlights',
    getHighlightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/highlights',
    postHighlightsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/highlights/:highlightId',
    getHighlightsHighlightIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/highlights/:highlightId',
    deleteHighlightsHighlightIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/highlights/:highlightId',
    patchHighlightsHighlightIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
