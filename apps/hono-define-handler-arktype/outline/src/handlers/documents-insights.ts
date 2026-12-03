import { Hono } from 'hono'
import { postDocumentsInsightsHandler } from '../routes'

export const documentsInsightsHandler = new Hono().post(
  '/documents.insights',
  postDocumentsInsightsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
