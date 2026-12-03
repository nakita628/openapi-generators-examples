import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  SignalEvaluateRequestSchema,
  SignalScheduleRequestSchema,
  SignalDecisionReportRequestSchema,
  SignalReturnReportRequestSchema,
  SignalPrepareRequestSchema,
} from '../components'

export const signalHandler = new Hono()
  .post(
    '/signal/evaluate',
    sValidator('json', Schema.toStandardSchemaV1(SignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/schedule',
    sValidator('json', Schema.toStandardSchemaV1(SignalScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/decision/report',
    sValidator('json', Schema.toStandardSchemaV1(SignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/return/report',
    sValidator('json', Schema.toStandardSchemaV1(SignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/prepare',
    sValidator('json', Schema.toStandardSchemaV1(SignalPrepareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
