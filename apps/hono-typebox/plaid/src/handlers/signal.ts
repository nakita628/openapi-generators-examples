import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  SignalEvaluateRequestSchema,
  SignalScheduleRequestSchema,
  SignalDecisionReportRequestSchema,
  SignalReturnReportRequestSchema,
  SignalPrepareRequestSchema,
} from '../components'

export const signalHandler = new Hono()
  .post('/signal/evaluate', tbValidator('json', SignalEvaluateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/signal/schedule', tbValidator('json', SignalScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/signal/decision/report',
    tbValidator('json', SignalDecisionReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/signal/return/report', tbValidator('json', SignalReturnReportRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/signal/prepare', tbValidator('json', SignalPrepareRequestSchema), (c) => { throw new Error('Not implemented') })
