import { Hono } from 'hono'
import {
  getActionDescribeAnalysisSchemesHandler,
  postActionDescribeAnalysisSchemesHandler,
} from '../routes'

export const actionDescribeAnalysisSchemesHandler = new Hono()
  .get(
    '/#Action=DescribeAnalysisSchemes',
    getActionDescribeAnalysisSchemesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAnalysisSchemes',
    postActionDescribeAnalysisSchemesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
