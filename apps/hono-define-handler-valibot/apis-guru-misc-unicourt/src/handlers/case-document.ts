import { Hono } from 'hono'
import { getCaseDocumentCaseDocumentIdHandler } from '../routes'

export const caseDocumentHandler = new Hono().get(
  '/caseDocument/:caseDocumentId',
  getCaseDocumentCaseDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
