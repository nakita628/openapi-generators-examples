import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ForecastPerformanceRequestSchema,
  PortfolioAbcModelSchema,
  PortfolioModelSchema,
  PortfolioRequestSchema,
  PortfolioXyzModelSchema,
  RewindResponseSchema,
} from '../components'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio',
    describeRoute({
      description:
        'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PortfolioModelSchema).array()) },
            'text/json': { schema: resolver(type(PortfolioModelSchema).array()) },
            'text/plain': { schema: resolver(type(PortfolioModelSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'ABCxyz Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', type({ 'token?': 'string' })),
    validator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/abc',
    describeRoute({
      description:
        'Calculate and retrieve results of ABC (pareto analysis) per timeseries and planning level.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PortfolioAbcModelSchema).array()) },
            'text/json': { schema: resolver(type(PortfolioAbcModelSchema).array()) },
            'text/plain': { schema: resolver(type(PortfolioAbcModelSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'ABC Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', type({ 'token?': 'string' })),
    validator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/file-to-portfolio',
    describeRoute({
      description:
        'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
      responses: { '200': { description: 'Success' } },
      summary: 'ABCxyz Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', type({ 'token?': 'string' })),
    validator('form', type({ File: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/forecast-performance-rewind',
    describeRoute({
      description:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RewindResponseSchema) },
            'text/json': { schema: resolver(RewindResponseSchema) },
            'text/plain': { schema: resolver(RewindResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', type({ 'token?': 'string' })),
    validator('json', ForecastPerformanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/xyz',
    describeRoute({
      description:
        'Calculate and retrieve results of xyz (Coefficient of variation) per timeseries and planning level.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PortfolioXyzModelSchema).array()) },
            'text/json': { schema: resolver(type(PortfolioXyzModelSchema).array()) },
            'text/plain': { schema: resolver(type(PortfolioXyzModelSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'xyz Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', type({ 'token?': 'string' })),
    validator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
