import { Elysia, t } from 'elysia'
import {
  ForecastPerformanceDataRequestSchema,
  ForecastPerformanceRequestSchema,
  PlanningLevelDataDtoSchema,
  PlanningLevelInfoRequestSchema,
  PortfolioAbcModelSchema,
  PortfolioModelSchema,
  PortfolioRequestSchema,
  PortfolioXyzModelSchema,
  RewindHyperparameterResponseSchema,
  RewindResponseSchema,
  RewindTimeSeriesResponseSchema,
} from '../../components/schemas'
import { PortfolioModel } from './model'

export const portfolio = new Elysia()
  .model({
    ForecastPerformanceDataRequest: ForecastPerformanceDataRequestSchema,
    ForecastPerformanceRequest: ForecastPerformanceRequestSchema,
    PlanningLevelDataDto: PlanningLevelDataDtoSchema,
    PlanningLevelInfoRequest: PlanningLevelInfoRequestSchema,
    PortfolioAbcModel: PortfolioAbcModelSchema,
    PortfolioModel: PortfolioModelSchema,
    PortfolioRequest: PortfolioRequestSchema,
    PortfolioXyzModel: PortfolioXyzModelSchema,
    RewindHyperparameterResponse: RewindHyperparameterResponseSchema,
    RewindResponse: RewindResponseSchema,
    RewindTimeSeriesResponse: RewindTimeSeriesResponseSchema,
  })
  .post('/portfolio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PortfolioModel.postPortfolioHeaders,
    body: 'PortfolioRequest',
    response: { 200: PortfolioModel.postPortfolioResponse200 },
    detail: {
      tags: ['Portfolio Performance Management'],
      summary: 'ABCxyz Analysis',
      description:
        'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
      operationId: 'postPortfolio',
    },
  })
  .post('/portfolio/abc', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PortfolioModel.postPortfolioAbcHeaders,
    body: 'PortfolioRequest',
    response: { 200: PortfolioModel.postPortfolioAbcResponse200 },
    detail: {
      tags: ['Portfolio Performance Management'],
      summary: 'ABC Analysis',
      description:
        'Calculate and retrieve results of ABC (pareto analysis) per timeseries and planning level.',
      operationId: 'postPortfolioAbc',
    },
  })
  .post('/portfolio/file-to-portfolio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PortfolioModel.postPortfolioFileToPortfolioHeaders,
    body: PortfolioModel.postPortfolioFileToPortfolioBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Portfolio Performance Management'],
      summary: 'ABCxyz Analysis',
      description:
        'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
      operationId: 'postPortfolioFileToPortfolio',
    },
  })
  .post('/portfolio/forecast-performance-rewind', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PortfolioModel.postPortfolioForecastPerformanceRewindHeaders,
    body: 'ForecastPerformanceRequest',
    response: { 200: 'RewindResponse' },
    detail: {
      tags: ['Portfolio Performance Management'],
      summary:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      description:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      operationId: 'postPortfolioForecastPerformanceRewind',
    },
  })
  .post('/portfolio/xyz', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PortfolioModel.postPortfolioXyzHeaders,
    body: 'PortfolioRequest',
    response: { 200: PortfolioModel.postPortfolioXyzResponse200 },
    detail: {
      tags: ['Portfolio Performance Management'],
      summary: 'xyz Analysis',
      description:
        'Calculate and retrieve results of xyz (Coefficient of variation) per timeseries and planning level.',
      operationId: 'postPortfolioXyz',
    },
  })
