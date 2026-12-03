import { Hono } from 'hono'
import { postDocumentsSearchTitlesHandler } from '../routes'

export const documentsSearchTitlesHandler = new Hono().post(
  '/documents.search_titles',
  postDocumentsSearchTitlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
