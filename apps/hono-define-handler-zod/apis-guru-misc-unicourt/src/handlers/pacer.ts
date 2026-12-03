import { Hono } from 'hono'
import { getPacerImportCaseByCourtUsingCaseNumberHandler } from '../routes'

export const pacerHandler = new Hono().get(
  '/pacer/importCaseByCourtUsingCaseNumber',
  getPacerImportCaseByCourtUsingCaseNumberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
