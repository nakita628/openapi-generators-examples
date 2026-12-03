import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StatisticQuerySchema,
  StatisticResponseSchema,
  StatisticDbResponseSchema,
  StatisticMeasurementsResponseSchema,
  StatisticMetricsResponseSchema,
  StatisticTagsResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
} from '../components'

export const statisticsHandler = new Hono()
  .post(
    '/statistics/query',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Statistics query',
      description:
        'Executes a read-only SQL query for Grafana-style statistics panels.\nEach `rawquery` in the request body is validated before execution (same\nrules as `POST /api/v4/query`): allowed statement types include SELECT,\nWITH, SHOW, DESCRIBE, EXPLAIN, PRAGMA; semicolons and DML/DDL are rejected.\n',
      operationId: 'statisticsQuery',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(StatisticResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', StatisticQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/databases',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Statistics databases',
      operationId: 'statisticsDatabasesList',
      responses: {
        '200': {
          description: 'Databases',
          content: { 'application/json': { schema: resolver(StatisticDbResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/measurements',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Measurements by DB',
      operationId: 'statisticsMeasurementsList',
      responses: {
        '200': {
          description: 'Measurements',
          content: {
            'application/json': { schema: resolver(StatisticMeasurementsResponseSchema) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        db: 'string',
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/metrics',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Metrics by DB',
      operationId: 'statisticsMetricsList',
      responses: {
        '200': {
          description: 'Metrics',
          content: { 'application/json': { schema: resolver(StatisticMetricsResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        db: 'string',
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/tags',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Tags by DB',
      operationId: 'statisticsTagsList',
      responses: {
        '200': {
          description: 'Tags',
          content: { 'application/json': { schema: resolver(StatisticTagsResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        db: 'string',
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
