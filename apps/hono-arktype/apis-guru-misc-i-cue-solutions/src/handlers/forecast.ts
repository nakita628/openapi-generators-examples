import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AiPlanningLevelRequestSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
} from '../components'

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI/history-and-forecast',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/file-to-forecast',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator(
      'form',
      type({
        'DiscardData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ErrorType?':
          "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
        File: 'File',
        'HoldOutPeriod?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        Method:
          "'AutoBestPick' | 'BoxJenkins' | 'Croston' | 'DoubleExponentialSmoothing' | 'HoltWinters' | 'SingleExponentialSmoothing' | 'iCUE1' | 'SimpleMovingAverage'",
        'NoFcst?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'OutlierDetection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Periodicity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-bottom-up',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-top-down',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/full-detail',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/history-and-forecast',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/optimal-parameter',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PlanningLevelReRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/result/:jobId',
    sValidator(
      'param',
      type({
        jobId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/status/:jobId',
    sValidator(
      'param',
      type({
        jobId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
