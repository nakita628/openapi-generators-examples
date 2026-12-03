import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    describeRoute({
      description:
        'To support maximum operation and integration speed, this endpoint only returns the calculated forecast.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForecastResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ForecastResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ForecastResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecasts only, for faster results',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PlanningLevelRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecast utilizing advanced machine learning models',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(AiPlanningLevelRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'History and forecast utilizing advanced machine learning models',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(AiPlanningLevelRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Forecast from file',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          DiscardData: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ErrorType: Type.Optional(
            Type.Union([
              Type.Literal('MeanAbsolutePercentageError'),
              Type.Literal('MeanSquaredError'),
              Type.Literal('MeanAbsoluteError'),
              Type.Literal('MedianAbsoluteDeviation'),
              Type.Literal('None'),
            ]),
          ),
          File: Type.String(),
          HoldOutPeriod: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Method: Type.Union(
            [
              Type.Literal('AutoBestPick'),
              Type.Literal('BoxJenkins'),
              Type.Literal('Croston'),
              Type.Literal('DoubleExponentialSmoothing'),
              Type.Literal('HoltWinters'),
              Type.Literal('SingleExponentialSmoothing'),
              Type.Literal('iCUE1'),
              Type.Literal('SimpleMovingAverage'),
            ],
            { examples: ['iCUE1'] },
          ),
          NoFcst: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          OutlierDetection: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Periodicity: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(ForecastBottomUpResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ForecastBottomUpResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ForecastBottomUpResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Bottom up forecasting',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PlanningLevelRequestSchema)),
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
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PlanningLevelRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(FullDetailsForecastResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(FullDetailsForecastResponseSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(FullDetailsForecastResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Full forecast result details, including error, trend seasonality and outlier',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PlanningLevelRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(HistoryAndForecastResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(HistoryAndForecastResponseSchema)) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(HistoryAndForecastResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'History and forecast for fast timeseries view',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PlanningLevelRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(OptimalParameterResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(OptimalParameterResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(OptimalParameterResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get optimal parameter per method',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    describeRoute({
      description: 'Rerun previously uploaded planning level.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForecastResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ForecastResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ForecastResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Rerun previously uploaded planning level',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PlanningLevelReRunRequestSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          jobId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          jobId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
