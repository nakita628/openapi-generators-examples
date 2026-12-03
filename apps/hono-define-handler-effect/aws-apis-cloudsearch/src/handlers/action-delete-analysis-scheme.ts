import { Hono } from 'hono'
import {
  getActionDeleteAnalysisSchemeHandler,
  postActionDeleteAnalysisSchemeHandler,
} from '../routes'

export const actionDeleteAnalysisSchemeHandler = new Hono()
  .get(
    '/#Action=DeleteAnalysisScheme',
    getActionDeleteAnalysisSchemeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAnalysisScheme',
    postActionDeleteAnalysisSchemeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
