import { Hono } from 'hono'
import { getActionGetTemplateSummaryHandler, postActionGetTemplateSummaryHandler } from '../routes'

export const actionGetTemplateSummaryHandler = new Hono()
  .get(
    '/#Action=GetTemplateSummary',
    getActionGetTemplateSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTemplateSummary',
    postActionGetTemplateSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
