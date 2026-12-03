import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  SignalDecisionReportRequestSchema,
  SignalEvaluateRequestSchema,
  SignalPrepareRequestSchema,
  SignalReturnReportRequestSchema,
} from '../components'

export const signalHandler = new Hono()
  .post('/signal/decision/report', sValidator('json', SignalDecisionReportRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/signal/evaluate', sValidator('json', SignalEvaluateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/signal/prepare', sValidator('json', SignalPrepareRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/signal/return/report', sValidator('json', SignalReturnReportRequestSchema), (c) => { throw new Error('Not implemented') })
