import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'ABCxyz Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PortfolioRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioAbcModelSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioAbcModelSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioAbcModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'ABC Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PortfolioRequestSchema)),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RewindResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(RewindResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(RewindResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      tags: ['Portfolio Performance Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ForecastPerformanceRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioXyzModelSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioXyzModelSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioXyzModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'xyz Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PortfolioRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
