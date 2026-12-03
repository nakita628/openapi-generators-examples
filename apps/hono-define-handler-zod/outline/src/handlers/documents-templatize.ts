import { Hono } from 'hono'
import { postDocumentsTemplatizeHandler } from '../routes'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  postDocumentsTemplatizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
