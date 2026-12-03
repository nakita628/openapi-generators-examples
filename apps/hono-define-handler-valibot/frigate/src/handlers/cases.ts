import { Hono } from 'hono'
import {
  getCasesHandler,
  postCasesHandler,
  getCasesCaseIdHandler,
  deleteCasesCaseIdHandler,
  patchCasesCaseIdHandler,
  getCasesCaseIdDownloadHandler,
} from '../routes'

export const casesHandler = new Hono()
  .get(
    '/cases',
    getCasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cases',
    postCasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cases/:case_id',
    getCasesCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cases/:case_id',
    deleteCasesCaseIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cases/:case_id',
    patchCasesCaseIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cases/:case_id/download',
    getCasesCaseIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
