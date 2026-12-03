import { Hono } from 'hono'
import { putCaseUpdateHandler, getCaseUpdateCaseIdHandler } from '../routes'

export const caseUpdateHandler = new Hono()
  .put(
    '/caseUpdate',
    putCaseUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/caseUpdate/:caseId',
    getCaseUpdateCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
