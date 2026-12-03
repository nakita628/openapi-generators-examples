import { Hono } from 'hono'
import {
  getActionDefineAnalysisSchemeHandler,
  postActionDefineAnalysisSchemeHandler,
} from '../routes'

export const actionDefineAnalysisSchemeHandler = new Hono()
  .get(
    '/#Action=DefineAnalysisScheme',
    getActionDefineAnalysisSchemeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DefineAnalysisScheme',
    postActionDefineAnalysisSchemeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
