import { Hono } from 'hono'
import {
  getActionListStackSetOperationResultsHandler,
  postActionListStackSetOperationResultsHandler,
} from '../routes'

export const actionListStackSetOperationResultsHandler = new Hono()
  .get(
    '/#Action=ListStackSetOperationResults',
    getActionListStackSetOperationResultsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListStackSetOperationResults',
    postActionListStackSetOperationResultsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
