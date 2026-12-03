import { Hono } from 'hono'
import { getCaseSearchHandler, getCaseSearchCaseSearchIdHandler } from '../routes'

export const caseSearchHandler = new Hono()
  .get(
    '/caseSearch',
    getCaseSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/caseSearch/:caseSearchId',
    getCaseSearchCaseSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
