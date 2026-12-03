import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ForecastPerformanceRequestSchema,
  PortfolioAbcModelSchema,
  PortfolioModelSchema,
  PortfolioRequestSchema,
  PortfolioXyzModelSchema,
  RewindResponseSchema,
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
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioModelSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(PortfolioModelSchema))) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'ABCxyz Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PortfolioRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioAbcModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioAbcModelSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioAbcModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'ABC Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PortfolioRequestSchema)),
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
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('form', toStandardSchemaV1(Type.Object({ File: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RewindResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(RewindResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(RewindResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ForecastPerformanceRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioXyzModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioXyzModelSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioXyzModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'xyz Analysis',
      tags: ['Portfolio Performance Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(PortfolioRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
