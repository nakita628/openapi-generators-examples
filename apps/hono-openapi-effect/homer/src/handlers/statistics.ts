import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatisticResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(StatisticQuerySchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatisticDbResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatisticMeasurementsResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.String,
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatisticMetricsResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.String,
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatisticTagsResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.String,
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
