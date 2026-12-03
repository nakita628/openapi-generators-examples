import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AiPlanningLevelRequestSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
} from '../components'

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI/history-and-forecast',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/file-to-forecast',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator(
      'form',
      v.object({
        DiscardData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ErrorType: v.optional(
          v.picklist([
            'MeanAbsolutePercentageError',
            'MeanSquaredError',
            'MeanAbsoluteError',
            'MedianAbsoluteDeviation',
            'None',
          ]),
        ),
        File: v.file(),
        HoldOutPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        Method: v.pipe(
          v.picklist([
            'AutoBestPick',
            'BoxJenkins',
            'Croston',
            'DoubleExponentialSmoothing',
            'HoltWinters',
            'SingleExponentialSmoothing',
            'iCUE1',
            'SimpleMovingAverage',
          ]),
          v.metadata({ examples: ['iCUE1'] }),
        ),
        NoFcst: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        OutlierDetection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Periodicity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-bottom-up',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-top-down',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/full-detail',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/history-and-forecast',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/optimal-parameter',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PlanningLevelReRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/result/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/status/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
