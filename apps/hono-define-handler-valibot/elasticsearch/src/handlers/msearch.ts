import { Hono } from 'hono'
import {
  getMsearchHandler,
  postMsearchHandler,
  getMsearchTemplateHandler,
  postMsearchTemplateHandler,
} from '../routes'

export const msearchHandler = new Hono()
  .get(
    '/_msearch',
    getMsearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_msearch',
    postMsearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_msearch/template',
    getMsearchTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_msearch/template',
    postMsearchTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
