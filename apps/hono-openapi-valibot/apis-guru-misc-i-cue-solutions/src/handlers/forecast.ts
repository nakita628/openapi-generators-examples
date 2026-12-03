import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AiPlanningLevelRequestSchema,
  ForecastBottomUpResponseSchema,
  ForecastResponseSchema,
  FullDetailsForecastResponseSchema,
  HistoryAndForecastResponseSchema,
  JobResponseSchema,
  OptimalParameterResponseSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
} from '../components'

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    describeRoute({
      description:
        'To support maximum operation and integration speed, this endpoint only returns the calculated forecast.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ForecastResponseSchema) },
            'text/json': { schema: resolver(ForecastResponseSchema) },
            'text/plain': { schema: resolver(ForecastResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecasts only, for faster results',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI',
    describeRoute({
      description:
        'Forecast AI is utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(JobResponseSchema) },
            'text/json': { schema: resolver(JobResponseSchema) },
            'text/plain': { schema: resolver(JobResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecast utilizing advanced machine learning models',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI/history-and-forecast',
    describeRoute({
      description:
        'History and forecast utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(JobResponseSchema) },
            'text/json': { schema: resolver(JobResponseSchema) },
            'text/plain': { schema: resolver(JobResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'History and forecast utilizing advanced machine learning models',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/file-to-forecast',
    describeRoute({
      description:
        'Forecast from file allows for quick analysis via Microsoft Excel and CSV file format. Please check documentation link for help.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(JobResponseSchema) },
            'text/json': { schema: resolver(JobResponseSchema) },
            'text/plain': { schema: resolver(JobResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecast from file',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator(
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
    describeRoute({
      description:
        'Calculate forecast by timeseries and sum results up to establish forecast for top level timeseries.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ForecastBottomUpResponseSchema) },
            'text/json': { schema: resolver(ForecastBottomUpResponseSchema) },
            'text/plain': { schema: resolver(ForecastBottomUpResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Bottom up forecasting',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-top-down',
    describeRoute({
      description:
        'Calculate forecast based on sum of of lower level timeseries and distribute forecast down based on ratios. Great feature for planning levels with dynamic timeseries.',
      responses: { '200': { description: 'Success' } },
      summary: 'Top down forecasting',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/full-detail',
    describeRoute({
      description:
        'Response provides full forecast result details, including error, trend seasonality and outlier. Great for advanced analysis.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FullDetailsForecastResponseSchema) },
            'text/json': { schema: resolver(FullDetailsForecastResponseSchema) },
            'text/plain': { schema: resolver(FullDetailsForecastResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Full forecast result details, including error, trend seasonality and outlier',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/history-and-forecast',
    describeRoute({
      description:
        'Reponse provides history and forecast per timeseries. Great for visualizing results.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(HistoryAndForecastResponseSchema) },
            'text/json': { schema: resolver(HistoryAndForecastResponseSchema) },
            'text/plain': { schema: resolver(HistoryAndForecastResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'History and forecast for fast timeseries view',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/optimal-parameter',
    describeRoute({
      description:
        'Use the optimal parameter sets created by iCUE to set the method parameters of your internal planning system.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OptimalParameterResponseSchema) },
            'text/json': { schema: resolver(OptimalParameterResponseSchema) },
            'text/plain': { schema: resolver(OptimalParameterResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get optimal parameter per method',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    describeRoute({
      description: 'Rerun previously uploaded planning level.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ForecastResponseSchema) },
            'text/json': { schema: resolver(ForecastResponseSchema) },
            'text/plain': { schema: resolver(ForecastResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Rerun previously uploaded planning level',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', v.partial(v.object({ token: v.string() }))),
    validator('json', PlanningLevelReRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/result/:jobId',
    describeRoute({
      description: 'Get result for forecast job',
      responses: { '200': { description: 'Success' } },
      summary: 'Forecast result',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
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
    validator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/status/:jobId',
    describeRoute({
      description: 'Get status for forecast job',
      responses: { '200': { description: 'Success' } },
      summary: 'Forecast status',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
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
    validator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
