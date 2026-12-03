import { Elysia, t } from 'elysia'
import {
  AiPlanningLevelRequestSchema,
  ForecastBottomUpResponseSchema,
  ForecastHyperparameterResponseSchema,
  ForecastOptimalParametersResponseSchema,
  ForecastResponseSchema,
  FullDetailsForecastResponseSchema,
  HistoryAndForecastResponseSchema,
  JobResponseSchema,
  OptimalParameterResponseSchema,
  OutlierResponseSchema,
  PlanningLevelDataDtoSchema,
  PlanningLevelForecastResultDataSchema,
  PlanningLevelInfoRequestSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
  TimeSeriesForecastResponseSchema,
  TimeSeriesFullDetailsResponseSchema,
  TimeSeriesHistoryAndForecastResponseSchema,
  TimeSeriesOptimalParametersResponseSchema,
} from '../../components/schemas'
import { ForecastModel } from './model'

export const forecast = new Elysia()
  .model({
    AiPlanningLevelRequest: AiPlanningLevelRequestSchema,
    ForecastBottomUpResponse: ForecastBottomUpResponseSchema,
    ForecastHyperparameterResponse: ForecastHyperparameterResponseSchema,
    ForecastOptimalParametersResponse: ForecastOptimalParametersResponseSchema,
    ForecastResponse: ForecastResponseSchema,
    FullDetailsForecastResponse: FullDetailsForecastResponseSchema,
    HistoryAndForecastResponse: HistoryAndForecastResponseSchema,
    JobResponse: JobResponseSchema,
    OptimalParameterResponse: OptimalParameterResponseSchema,
    OutlierResponse: OutlierResponseSchema,
    PlanningLevelDataDto: PlanningLevelDataDtoSchema,
    PlanningLevelForecastResultData: PlanningLevelForecastResultDataSchema,
    PlanningLevelInfoRequest: PlanningLevelInfoRequestSchema,
    PlanningLevelReRunRequest: PlanningLevelReRunRequestSchema,
    PlanningLevelRequest: PlanningLevelRequestSchema,
    TimeSeriesForecastResponse: TimeSeriesForecastResponseSchema,
    TimeSeriesFullDetailsResponse: TimeSeriesFullDetailsResponseSchema,
    TimeSeriesHistoryAndForecastResponse: TimeSeriesHistoryAndForecastResponseSchema,
    TimeSeriesOptimalParametersResponse: TimeSeriesOptimalParametersResponseSchema,
  })
  .post('/forecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastHeaders,
    body: 'PlanningLevelRequest',
    response: { 200: 'ForecastResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecasts only, for faster results',
      description:
        'To support maximum operation and integration speed, this endpoint only returns the calculated forecast.',
      operationId: 'postForecast',
    },
  })
  .post('/forecast/AI', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastAIHeaders,
    body: 'AiPlanningLevelRequest',
    response: { 200: 'JobResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast utilizing advanced machine learning models',
      description:
        'Forecast AI is utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
      operationId: 'postForecastAI',
    },
  })
  .post('/forecast/AI/history-and-forecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastAIHistoryAndForecastHeaders,
    body: 'AiPlanningLevelRequest',
    response: { 200: 'JobResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'History and forecast utilizing advanced machine learning models',
      description:
        'History and forecast utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
      operationId: 'postForecastAIHistoryAndForecast',
    },
  })
  .post('/forecast/file-to-forecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastFileToForecastHeaders,
    body: ForecastModel.postForecastFileToForecastBody,
    response: { 200: 'JobResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast from file',
      description:
        'Forecast from file allows for quick analysis via Microsoft Excel and CSV file format. Please check documentation link for help.',
      operationId: 'postForecastFileToForecast',
    },
  })
  .post('/forecast/forecast-bottom-up', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastForecastBottomUpHeaders,
    body: 'PlanningLevelRequest',
    response: { 200: 'ForecastBottomUpResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Bottom up forecasting',
      description:
        'Calculate forecast by timeseries and sum results up to establish forecast for top level timeseries.',
      operationId: 'postForecastForecastBottomUp',
    },
  })
  .post('/forecast/forecast-top-down', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastForecastTopDownHeaders,
    body: 'PlanningLevelRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Top down forecasting',
      description:
        'Calculate forecast based on sum of of lower level timeseries and distribute forecast down based on ratios. Great feature for planning levels with dynamic timeseries.',
      operationId: 'postForecastForecastTopDown',
    },
  })
  .post('/forecast/full-detail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastFullDetailHeaders,
    body: 'PlanningLevelRequest',
    response: { 200: 'FullDetailsForecastResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Full forecast result details, including error, trend seasonality and outlier',
      description:
        'Response provides full forecast result details, including error, trend seasonality and outlier. Great for advanced analysis.',
      operationId: 'postForecastFullDetail',
    },
  })
  .post('/forecast/history-and-forecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastHistoryAndForecastHeaders,
    body: 'PlanningLevelRequest',
    response: { 200: 'HistoryAndForecastResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'History and forecast for fast timeseries view',
      description:
        'Reponse provides history and forecast per timeseries. Great for visualizing results.',
      operationId: 'postForecastHistoryAndForecast',
    },
  })
  .post('/forecast/optimal-parameter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastOptimalParameterHeaders,
    body: 'PlanningLevelRequest',
    response: { 200: 'OptimalParameterResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Get optimal parameter per method',
      description:
        'Use the optimal parameter sets created by iCUE to set the method parameters of your internal planning system.',
      operationId: 'postForecastOptimalParameter',
    },
  })
  .post('/forecast/rerun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForecastModel.postForecastRerunHeaders,
    body: 'PlanningLevelReRunRequest',
    response: { 200: 'ForecastResponse' },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Rerun previously uploaded planning level',
      description: 'Rerun previously uploaded planning level.',
      operationId: 'postForecastRerun',
    },
  })
  .get('/forecast/result/:jobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ForecastModel.getForecastResultByJobIdParams,
    headers: ForecastModel.getForecastResultByJobIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast result',
      description: 'Get result for forecast job',
      operationId: 'getForecastResultByJobId',
    },
  })
  .get('/forecast/status/:jobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ForecastModel.getForecastStatusByJobIdParams,
    headers: ForecastModel.getForecastStatusByJobIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast status',
      description: 'Get status for forecast job',
      operationId: 'getForecastStatusByJobId',
    },
  })
