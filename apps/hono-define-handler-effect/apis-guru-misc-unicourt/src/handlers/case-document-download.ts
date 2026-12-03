import { Hono } from 'hono'
import { getCaseDocumentDownloadCaseDocumentIdHandler } from '../routes'

export const caseDocumentDownloadHandler = new Hono().get(
  '/caseDocumentDownload/:caseDocumentId',
  getCaseDocumentDownloadCaseDocumentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
