import { Hono } from 'hono'
import {
  postSignalDecisionReportHandler,
  postSignalEvaluateHandler,
  postSignalPrepareHandler,
  postSignalReturnReportHandler,
} from '../routes'

export const signalHandler = new Hono()
  .post(
    '/signal/decision/report',
    postSignalDecisionReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signal/evaluate',
    postSignalEvaluateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signal/prepare',
    postSignalPrepareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signal/return/report',
    postSignalReturnReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
