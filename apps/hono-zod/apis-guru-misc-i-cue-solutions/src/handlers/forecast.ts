import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AiPlanningLevelRequestSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
} from '../components'

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI/history-and-forecast',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/file-to-forecast',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        DiscardData: z.stringbool().exactOptional(),
        ErrorType: z
          .enum([
            'MeanAbsolutePercentageError',
            'MeanSquaredError',
            'MeanAbsoluteError',
            'MedianAbsoluteDeviation',
            'None',
          ])
          .exactOptional(),
        File: z.file(),
        HoldOutPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Method: z
          .enum([
            'AutoBestPick',
            'BoxJenkins',
            'Croston',
            'DoubleExponentialSmoothing',
            'HoltWinters',
            'SingleExponentialSmoothing',
            'iCUE1',
            'SimpleMovingAverage',
          ])
          .meta({ examples: ['iCUE1'] }),
        NoFcst: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        OutlierDetection: z.stringbool().exactOptional(),
        Periodicity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-bottom-up',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-top-down',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/full-detail',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/history-and-forecast',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/optimal-parameter',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', PlanningLevelReRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/result/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/status/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
