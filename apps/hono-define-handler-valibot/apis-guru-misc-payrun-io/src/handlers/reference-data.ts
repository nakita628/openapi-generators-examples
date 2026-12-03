import { Hono } from 'hono'
import { getReferenceDataJournalExpressionDataTableHandler } from '../routes'

export const referenceDataHandler = new Hono().get(
  '/ReferenceData/JournalExpressionDataTable',
  getReferenceDataJournalExpressionDataTableHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
