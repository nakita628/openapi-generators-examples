import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ForecastResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ForecastResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecasts only, for faster results',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecast utilizing advanced machine learning models',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AiPlanningLevelRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'History and forecast utilizing advanced machine learning models',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AiPlanningLevelRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(JobResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecast from file',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DiscardData: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          ErrorType: Schema.optionalKey(
            Schema.Literals([
              'MeanAbsolutePercentageError',
              'MeanSquaredError',
              'MeanAbsoluteError',
              'MedianAbsoluteDeviation',
              'None',
            ]),
          ),
          File: Schema.instanceOf(File),
          HoldOutPeriod: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          Method: Schema.Literals([
            'AutoBestPick',
            'BoxJenkins',
            'Croston',
            'DoubleExponentialSmoothing',
            'HoltWinters',
            'SingleExponentialSmoothing',
            'iCUE1',
            'SimpleMovingAverage',
          ]).annotate({ jsonSchemaExamples: ['iCUE1'] }),
          NoFcst: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          OutlierDetection: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          Periodicity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastBottomUpResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastBottomUpResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastBottomUpResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Bottom up forecasting',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FullDetailsForecastResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(FullDetailsForecastResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(FullDetailsForecastResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Full forecast result details, including error, trend seasonality and outlier',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HistoryAndForecastResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(HistoryAndForecastResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(HistoryAndForecastResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'History and forecast for fast timeseries view',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptimalParameterResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptimalParameterResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(OptimalParameterResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get optimal parameter per method',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    describeRoute({
      description: 'Rerun previously uploaded planning level.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ForecastResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ForecastResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Rerun previously uploaded planning level',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanningLevelReRunRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
