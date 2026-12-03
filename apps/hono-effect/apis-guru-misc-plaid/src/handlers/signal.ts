import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  SignalDecisionReportRequestSchema,
  SignalEvaluateRequestSchema,
  SignalPrepareRequestSchema,
  SignalReturnReportRequestSchema,
} from '../components'

export const signalHandler = new Hono()
  .post(
    '/signal/decision/report',
    sValidator('json', Schema.toStandardSchemaV1(SignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/evaluate',
    sValidator('json', Schema.toStandardSchemaV1(SignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/prepare',
    sValidator('json', Schema.toStandardSchemaV1(SignalPrepareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/return/report',
    sValidator('json', Schema.toStandardSchemaV1(SignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
